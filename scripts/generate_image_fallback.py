#!/usr/bin/env python3
"""
키아노스 이미지 스튜디오 자동 스와핑 생성기 (CLI)
1순위: 로컬 ComfyUI (127.0.0.1:8188)
2순위: Pollinations FLUX 클라우드 (즉시 폴백)
"""

import argparse
import io
import json
import os
import random
import sys
import time
import urllib.parse
import urllib.request

COMFY_BASE = "http://127.0.0.1:8188"


def save_as_jpg(raw_bytes: bytes, output_path: str, width: int, height: int) -> None:
    os.makedirs(os.path.dirname(os.path.abspath(output_path)), exist_ok=True)
    try:
        from PIL import Image
        img = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
        if img.size != (width, height):
            img = img.resize((width, height), Image.Resampling.LANCZOS)
        img.save(output_path, format="JPEG", quality=92, optimize=True)
    except ImportError:
        with open(output_path, "wb") as f:
            f.write(raw_bytes)


def try_local_comfyui(prompt: str, width: int, height: int, seed: int) -> bytes | None:
    try:
        req = urllib.request.Request(f"{COMFY_BASE}/system_stats", method="GET")
        with urllib.request.urlopen(req, timeout=1.5) as resp:
            if resp.status != 200:
                return None
    except Exception:
        return None

    workflow = {
        "1": {"class_type": "UnetLoaderGGUF", "inputs": {"unet_name": "z_image_turbo-Q4_K_M.gguf"}},
        "2": {"class_type": "CLIPLoaderGGUF", "inputs": {"clip_name": "Qwen3-4B-Q4_K_M.gguf", "type": "lumina2"}},
        "3": {"class_type": "VAELoader", "inputs": {"vae_name": "ae.safetensors"}},
        "10": {"class_type": "ModelSamplingAuraFlow", "inputs": {"model": ["1", 0], "shift": 3.0}},
        "4": {"class_type": "CLIPTextEncode", "inputs": {"text": prompt, "clip": ["2", 0]}},
        "5": {"class_type": "CLIPTextEncode", "inputs": {"text": "", "clip": ["2", 0]}},
        "6": {"class_type": "EmptySD3LatentImage", "inputs": {"width": width, "height": height, "batch_size": 1}},
        "7": {
            "class_type": "KSampler",
            "inputs": {
                "model": ["10", 0],
                "positive": ["4", 0],
                "negative": ["5", 0],
                "latent_image": ["6", 0],
                "seed": seed,
                "steps": 8,
                "cfg": 1.0,
                "sampler_name": "euler",
                "scheduler": "simple",
                "denoise": 1.0,
            },
        },
        "8": {"class_type": "VAEDecode", "inputs": {"samples": ["7", 0], "vae": ["3", 0]}},
        "9": {"class_type": "SaveImage", "inputs": {"images": ["8", 0], "filename_prefix": "kyanos_auto"}},
    }

    try:
        data = json.dumps({"prompt": workflow}).encode("utf-8")
        req = urllib.request.Request(
            f"{COMFY_BASE}/prompt",
            data=data,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=5) as resp:
            prompt_id = json.loads(resp.read().decode("utf-8"))["prompt_id"]

        for _ in range(90):
            time.sleep(1.0)
            with urllib.request.urlopen(f"{COMFY_BASE}/history/{prompt_id}", timeout=5) as hresp:
                hist = json.loads(hresp.read().decode("utf-8"))
            entry = hist.get(prompt_id)
            if not entry:
                continue
            if entry.get("status", {}).get("status_str") == "error":
                return None
            imgs = entry.get("outputs", {}).get("9", {}).get("images")
            if imgs:
                info = imgs[0]
                qs = urllib.parse.urlencode({
                    "filename": info["filename"],
                    "subfolder": info.get("subfolder", ""),
                    "type": info.get("type", "output"),
                })
                with urllib.request.urlopen(f"{COMFY_BASE}/view?{qs}", timeout=15) as vresp:
                    return vresp.read()
    except Exception:
        return None
    return None


def generate_hf_flux(prompt: str, width: int, height: int, seed: int) -> bytes:
    base = "https://black-forest-labs-flux-1-schnell.hf.space/gradio_api"
    payload = json.dumps({
        "data": [prompt, seed, False, width, height, 4]
    }).encode("utf-8")
    req = urllib.request.Request(
        f"{base}/call/infer",
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        event_id = json.loads(resp.read().decode("utf-8"))["event_id"]

    with urllib.request.urlopen(f"{base}/call/infer/{event_id}", timeout=45) as sresp:
        body = sresp.read().decode("utf-8", errors="ignore")

    img_url = None
    for line in body.splitlines():
        if line.startswith("data:"):
            try:
                parsed = json.loads(line[5:].strip())
                if isinstance(parsed, list) and parsed and isinstance(parsed[0], dict) and "url" in parsed[0]:
                    img_url = parsed[0]["url"]
                    break
            except Exception:
                continue
    if not img_url:
        raise RuntimeError(f"HF FLUX response missing image url: {body[:300]}")

    with urllib.request.urlopen(img_url, timeout=30) as iresp:
        raw = iresp.read()
        if len(raw) < 5000:
            raise RuntimeError("HF FLUX returned too small image")
        return raw


def generate_pollinations(prompt: str, width: int, height: int, seed: int) -> bytes:
    encoded = urllib.parse.quote(prompt, safe="")
    url = f"https://image.pollinations.ai/prompt/{encoded}?width={width}&height={height}&seed={seed}&model=flux&nologo=true"
    req = urllib.request.Request(url, headers={"User-Agent": "KyanosImageStudio/1.0"})
    with urllib.request.urlopen(req, timeout=45) as resp:
        ctype = resp.headers.get("Content-Type", "")
        raw = resp.read()
        if not ctype.startswith("image/") or len(raw) < 5000:
            raise RuntimeError(f"Invalid image response: {ctype}, {len(raw)} bytes")
        return raw


def main() -> int:
    parser = argparse.ArgumentParser(description="Kyanos auto-swapping image generator")
    parser.add_argument("--prompt", required=True, help="English image generation prompt")
    parser.add_argument("--output", required=True, help="Output JPG file path")
    parser.add_argument("--width", type=int, default=1024, help="Target width (default: 1024)")
    parser.add_argument("--height", type=int, default=576, help="Target height (default: 576)")
    parser.add_argument("--seed", type=int, default=0, help="Random seed (0 = random)")
    args = parser.parse_args()

    seed = args.seed if args.seed > 0 else random.randint(1, 2_147_483_647)

    raw = try_local_comfyui(args.prompt, args.width, args.height, seed)
    engine = "local_comfyui"
    if raw is None:
        try:
            raw = generate_hf_flux(args.prompt, args.width, args.height, seed)
            engine = "hf_flux_schnell"
        except Exception as hf_err:
            print(f"[fallback] hf_flux_schnell failed ({hf_err}), swapping to pollinations_flux...", file=sys.stderr)
            raw = generate_pollinations(args.prompt, args.width, args.height, seed)
            engine = "pollinations_flux"

    save_as_jpg(raw, args.output, args.width, args.height)
    print(json.dumps({"status": "ok", "engine": engine, "output": args.output, "width": args.width, "height": args.height, "seed": seed}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
