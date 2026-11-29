// 키아노스 국립음악창작원 공식 전곡 카탈로그 (총 23곡)
// 견본 '가을 그리고 차 한잔' 표준 규격: 기타 코드 악보(가사 윗줄 배치) + 시 원문 가사 + 파이튼 원작 시(한/영)

window.KYANOS_MUSIC_GENRES = [
  { id: "all", label: "전체 보기", icon: "📜" },
  { id: "acoustic", label: "어쿠스틱 · 포크", icon: "🎸" },
  { id: "ballad", label: "서정 · 감성 발라드", icon: "🕯️" },
  { id: "rock_epic", label: "록 · 오케스트라 서사", icon: "⚡" },
  { id: "classic_si", label: "클래식 · 연주 · SI 창작", icon: "🎹" }
];

window.KYANOS_MUSIC_CATALOG = [
  {
    id: "autumn",
    genreGroup: "acoustic",
    title: "가을 그리고 차 한잔",
    en_title: "AUTUMN AND A CUP OF TEA",
    credit: "작사: 파이튼 | 내레이션 믹싱 & 편곡: 앤트",
    icon: "🍂",
    cover: "assets/music/autumn_tea_cover.jpg",
    duration: "03:28",
    key: "Key of G",
    bpm: "70 BPM",
    playStyle: "감성 핑거피킹 아르페지오 (4/4)",
    tracks: [
      { label: "🎙️ 한국어 낭송 & BGM", src: "assets/music/autumn_tea_korean_poem.mp3", title: "가을 그리고 차 한잔 (한국어 시 낭송 Ver.)" },
      { label: "🎵 원곡 (영어 보컬)", src: "assets/music/autumn_and_cup_of_tea.mp3", title: "가을 그리고 차 한잔 (원곡 Suno Ver.)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro]</span>
<span class="chord-name">G    D/F#    Em7    Bm7    Cadd9    G/B    Am7    Dsus4  D</span>

<span class="chord-name">[1연]</span>
<span class="chord-name">G             D/F#       Em7      Bm7</span>
가을이 어김없이   가슴으로 스며들어온다.

<span class="chord-name">Cadd9         G/B        Am7      Dsus4  D</span>
거대한 용광로의   분노가,

<span class="chord-name">G             D/F#       Em7      Bm7</span>
붉은 황혼의   숙명이,

<span class="chord-name">Cadd9         D          G</span>
차디찬 불꽃을   온 대지위에 토해낸다.

<span class="chord-name">[간주 - Interlude 1]</span>
<span class="chord-name">Em7    Bm7    Cadd9    Dsus4  D</span>

<span class="chord-name">[2연]</span>
<span class="chord-name">Em7          Bm7        Cadd9    G</span>
온기 사라진   이 대지위에

<span class="chord-name">Am7          Em7        Cadd9    Dsus4  D</span>
흐르는 강물위로   내 뿜는 숨소리가

<span class="chord-name">G            D/F#       Em7      Bm7</span>
차갑게 온 몸으로전율해   다가올 때,

<span class="chord-name">Cadd9        D          G</span>
나는 카페의   차 한잔으로 여유롭다.

<span class="chord-name">[간주 - Interlude 2]</span>
<span class="chord-name">Cadd9    D    Bm7    Em7    Am7    D    G</span>

<span class="chord-name">[3연]</span>
<span class="chord-name">G            D/F#       Em7      Bm7</span>
살랑이는 갈대 숲   사이로

<span class="chord-name">Cadd9        G/B        Am7      Dsus4  D</span>
두팔 벌려   안겨본다.

<span class="chord-name">G            D/F#       Em7      Bm7</span>
스치는 두 뺨위로   그녀의 향긋한 내음이

<span class="chord-name">Cadd9        D          G</span>
가을의 유혹을   부벼댄다.

<span class="chord-name">[4연]</span>
<span class="chord-name">Em           Bm7        Cadd9    G</span>
사랑도,

<span class="chord-name">Am7          Em         Dsus4    D</span>
미움도

<span class="chord-name">Em           Bm7        Cadd9    G/B</span>
한 때 활활 타 오르던   푸른 청춘이어늘

<span class="chord-name">Am7          G/B        C        D        G</span>
이제 대지위에 갈잎되어버린   잿빛 노객이 된다.

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">Cadd9        G/B        Am7      D        G</span>`,
    lyrics: `가을이 어김없이 가슴으로 스며들어온다.
거대한 용광로의 분노가,
붉은 황혼의 숙명이,
차디찬 불꽃을 온 대지위에 토해낸다.

온기 사라진 이 대지위에
흐르는 강물위로 내 뿜는 숨소리가
차갑게 온 몸으로전율해 다가올 때,
나는 카페의 차 한잔으로 여유롭다.

살랑이는 갈대 숲 사이로
두팔 벌려 안겨본다.
스치는 두 뺨위로 그녀의 향긋한 내음이
가을의 유혹을 부벼댄다.

사랑도,
미움도
한 때 활활 타 오르던 푸른 청춘이어늘
이제 대지위에 갈잎되어버린 잿빛 노객이 된다.`,
    poemKo: `가을이 어김없이 가슴으로 스며들어온다.
거대한 용광로의 분노가,
붉은 황혼의 숙명이,
차디찬 불꽃을 온 대지위에 토해낸다.

온기 사라진 이 대지위에
흐르는 강물위로 내 뿜는 숨소리가
차갑게 온 몸으로전율해 다가올 때,
나는 카페의 차 한잔으로 여유롭다.

살랑이는 갈대 숲 사이로
두팔 벌려 안겨본다.
스치는 두 뺨위로 그녀의 향긋한 내음이
가을의 유혹을 부벼댄다.

사랑도,
미움도
한 때 활활 타 오르던 푸른 청춘이어늘
이제 대지위에 갈잎되어버린 잿빛 노객이 된다.`,
    poemEn: `Autumn seeps into my heart once again.
The fury of a colossal furnace,
The fate of the crimson twilight,
Spills its icy flames upon the earth.

As my breath drifts over the river
On this land where warmth has vanished,
The cold air sends shivers through my body,
Yet, I find solace in a cup of tea at a café.

Stretching my arms wide in the swaying reed fields,
I embrace the season.
The gentle breeze brushes against my cheeks,
Carrying her fragrant scent,
Whispering autumn’s sweet temptation.

Love and hatred alike,
Once burned fiercely in the fire of youth,
Now turn to ashen leaves,
Falling as a weary traveler upon the earth.`
  },
  {
    id: "mother",
    genreGroup: "ballad",
    title: "무덤 앞에서",
    en_title: "AT MY MOTHER'S GRAVE",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (파이프 오르간 & 어쿠스틱 기타)",
    icon: "🕯️",
    cover: "assets/music/mother_grave_cover.jpg",
    duration: "03:45",
    key: "Key of C Minor (Capo 3: Am)",
    bpm: "64 BPM",
    playStyle: "느린 아르페지오 & 묵직한 베이스 피킹 (4/4)",
    tracks: [
      { label: "🎵 공식 음원 (At My Mother's Grave)", src: "assets/music/at_my_mothers_grave.mp3", title: "무덤 앞에서 (At My Mother's Grave)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro (Pipe Organ & Acoustic Guitar)]</span>
<span class="chord-name">Cm    Ab    Bb    Eb    Fm7    G7    Cm</span>

<span class="chord-name">[1연]</span>
<span class="chord-name">Cm                Fm7</span>
수십척 길게 뻗은 상수리 나무 아래 작은 봉우리
<span class="chord-name">Bb                Eb          G7</span>
햇살 한 줄기 비추지 못하던 무덤가
<span class="chord-name">Ab       Bb       Cm</span>
벌겋게   열꽃이 피었다.

<span class="chord-name">[2연]</span>
<span class="chord-name">Cm                Fm7</span>
마음 크게 먹고 잔디다발을 메고 돌 계단을 올라
<span class="chord-name">Bb                Eb          G7</span>
곱게 단장하고, 흙손으로 맵시있게 어루만져
<span class="chord-name">Ab       Bb       Cm</span>
나의 무관심에 대하여 고개숙여 용서를 빈다.

<span class="chord-name">[간주 - Interlude (Acoustic Guitar Solo)]</span>
<span class="chord-name">Ab    Bb    Eb    Cm    Fm7    G7    Cm</span>

<span class="chord-name">[3연]</span>
<span class="chord-name">Cm                Fm7</span>
말은 나오지 않고, 눈가엔 핏줄이 선다.
<span class="chord-name">Bb                Eb          G7</span>
한 잔 술 크게 부어, 큰 절을 올린다.
<span class="chord-name">Ab       G7       Cm</span>
진한 향내음이 퍼져간다.

<span class="chord-name">[4연]</span>
<span class="chord-name">Fm7               Bb</span>
돌아오는 차안에서 바라보는 차창 밖에서는 찬비가 내린다.
<span class="chord-name">Eb                Cm</span>
저 하늘에서는 짧은 길이건만
<span class="chord-name">Ab       G7       Cm</span>
이 곳 세상에서는 힘겨운 아들의 발걸음이다.

<span class="chord-name">[5연]</span>
<span class="chord-name">Fm7               Bb</span>
한 잔디 더미를 짊어지고 오르는 아들이 걱정스러웠나보다.
<span class="chord-name">Eb       Bb/D     Cm</span>
참고 또 참았던 눈물처럼 흐르는 비와 함께
<span class="chord-name">Ab       G7       Cm</span>
엄마도 울고, 나도 울었다.

<span class="chord-name">[6연 - 반복]</span>
<span class="chord-name">Ab       Bb       Eb      Cm</span>
언제부턴가 엄마 무덤가에
<span class="chord-name">Fm7      G7       Cm</span>
훌쩍 커다란 벚나무 한 그루가
<span class="chord-name">Ab       G7       Cm</span>
발에 밟히고, 눈에 밟힌다.

<span class="chord-name">[후주 - Outro (Faint Rain & Organ)]</span>
<span class="chord-name">Ab    Bb    Cm</span>`,
    lyrics: `[1연]
수십척 길게 뻗은 상수리 나무 아래 작은 봉우리
햇살 한 줄기 빛추지 못하던 무덤가
벌겋게 열꽃이 피었다.

[2연]
마음크게 먹고 잔디다발을 메고 돌 계단을 올라
곱게 단장하고, 흙손으로 맵시있게 어루만져
나의 무관심에 대하여 고개숙여 용서를 빈다.

[3연]
말은 나오지않고, 눈가엔 핏줄이 선다.
한 잔 술 크게 부어, 큰 절을 올린다.
진한 향내음이 퍼져간다.

[4연]
돌아오는 차안에서 바라보는 차창밖에서는 찬비가 내린다.
저 하늘에서는 짧은 길이건만
이 곳 세상에서는 힘겨운 아들의 발걸음이다.

[5연]
한 잔디 더미를 짊어지고 오르는 아들이 걱정스러웠나보다.
참고 또 참았던 눈물처럼 흐르는 비와 함께
엄마도 울고, 나도 울었다.

[6연]
언제부턴가 엄마 무덤가에
훌쩍 커다란 벚나무 한 그루가
발에 밟히고, 눈에 밟힌다.`,
    poemKo: `수십척 길게 뻗은 상수리 나무 아래 작은 봉우리
햇살 한 줄기 빛추지 못하던 무덤가
벌겋게 열꽃이 피었다.

마음크게 먹고 잔디다발을 메고 돌 계단을 올라
곱게 단장하고, 흙손으로 맵시있게 어루만져
나의 무관심에 대하여 고개숙여 용서를 빈다.

말은 나오지않고, 눈가엔 핏줄이 선다.
한 잔 술 크게 부어, 큰 절을 올린다.
진한 향내음이 퍼져간다.

돌아오는 차안에서 바라보는 차창밖에서는 찬비가 내린다.
저 하늘에서는 짧은 길이건만
이 곳 세상에서는 힘겨운 아들의 발걸음이다.

한 잔디 더미를 짊어지고 오르는 아들이 걱정스러웠나보다.
참고 또 참았던 눈물처럼 흐르는 비와 함께
엄마도 울고, 나도 울었다.

언제부턴가 엄마 무덤가에
훌쩍 커다란 벚나무 한 그루가
발에 밟히고, 눈에 밟힌다.`,
    poemEn: `Beneath the oak that stretches wide and long,
A little mound where sunlight never falls,
The wildflowers bloom in crimson throngs.

With a heavy heart, I climb the stone stair,
A bundle of grass upon my back I bear,
I groom the earth with tender care,
And bow to seek forgiveness there.

No words escape, my eyes with veins run red,
I pour a glass of wine, a deep bow I tread,
The incense weaves its fragrant thread.

Through the car window, rain begins to weep,
A short path in the sky, yet here so steep,
A son’s frail steps, a burden deep.

Perhaps she feared her son with sodden load,
The rain falls soft, like tears she long bestowed,
She cries above, and I below.

Since when did that cherry tree arise so tall,
Its branches catch my feet, my eyes enthrall,
A memory that forever calls.`
  },
  {
    id: "eternal_friend",
    genreGroup: "ballad",
    title: "영우 - 영원한 친구",
    en_title: "ETERNAL FRIEND",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (팝 록 발라드)",
    icon: "🤝",
    cover: "",
    gradient: "linear-gradient(135deg, #1e3a8a, #3b82f6)",
    duration: "03:34",
    key: "Key of D Major",
    bpm: "68 BPM",
    playStyle: "서정적 아르페지오에서 브릿지 파워 스트로크로 고조 (4/4)",
    tracks: [
      { label: "🎵 공식 음원 (Eternal Friend)", src: "assets/music/eternal_friend.mp3", title: "영우 - 영원한 친구 (Eternal Friend)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro]</span>
<span class="chord-name">D    A/C#    Bm7    G    A    D</span>

<span class="chord-name">[Verse 1]</span>
<span class="chord-name">D               A/C#</span>
폭풍의 고요 속에서, 네가 내 곁에 있어줬어
<span class="chord-name">Bm7             G</span>
어둠이 너무 짙어질 때, 나를 잡아준 손
<span class="chord-name">Em7             A</span>
사라져가는 세상 속에서, 넌 내가 보는 빛이야
<span class="chord-name">G       A       D</span>
이 영혼이 간직할, 가장 진실된 마음

<span class="chord-name">[Pre-Chorus / Chorus]</span>
<span class="chord-name">G               A</span>
넌 나의 영원한 친구, 나를 이끄는 별
<span class="chord-name">F#m7            Bm7</span>
우리가 어디에 있든, 가장 귀한 선물
<span class="chord-name">Em7             A</span>
모든 눈물 속에서, 모든 싸움 속에서
<span class="chord-name">G       A       D</span>
이 끝없는 밤에, 내가 선택할 유일한 사람

<span class="chord-name">[간주 - Interlude (Electric Guitar & Drum)]</span>
<span class="chord-name">Bm7    G    D    A    Bm7    G    A</span>

<span class="chord-name">[Verse 2]</span>
<span class="chord-name">D               A/C#</span>
세월이 차가워지고, 기억이 흐려질 때
<span class="chord-name">Bm7             G</span>
네 목소리는 여전히, 나를 부르고 있어
<span class="chord-name">Em7             A</span>
부드럽고 확실하게, 내가 쫓는 발걸음
<span class="chord-name">G       A       D</span>
꿈속에서 네가 있는 곳, 세상이 더 의미 있어

<span class="chord-name">[Bridge]</span>
<span class="chord-name">Bm7             F#m7</span>
무너지는 하늘 아래, 네가 날 다시 일으켜
<span class="chord-name">G               D          A/C#</span>
흔들리는 길 위에서, 우린 끝까지 함께야
<span class="chord-name">Bm7             F#m7</span>
시간이 우릴 갈라놓아도, 심장은 너를 기억해
<span class="chord-name">G               A          D</span>
영원히 변치 않을, 우리의 맹세

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">G    A    Bm7    G    A    D</span>`,
    lyrics: `[Verse 1]
폭풍의 고요 속에서, 네가 내 곁에 있어줬어
어둠이 너무 짙어질 때, 나를 잡아준 손
사라져가는 세상 속에서, 넌 내가 보는 빛이야
이 영혼이 간직할, 가장 진실된 마음

[Pre-Chorus]
넌 나의 영원한 친구, 나를 이끄는 별
우리가 어디에 있든, 가장 귀한 선물
모든 눈물 속에서, 모든 싸움 속에서
이 끝없는 밤에, 내가 선택할 유일한 사람

[Verse 2]
세월이 차가워지고, 기억이 흐려질 때
네 목소리는 여전히, 나를 부르고 있어
부드럽고 확실하게, 내가 쫓는 발걸음
꿈속에서 네가 있는 곳, 세상이 더 의미 있어

[Bridge]
무너지는 하늘 아래, 네가 날 다시 일으켜
흔들리는 길 위에서, 우린 끝까지 함께야
시간이 우릴 갈라놓아도, 심장은 너를 기억해
영원히 변치 않을, 우리의 맹세.`,
    poemKo: `폭풍의 고요 속에서, 네가 내 곁에 있어줬어
어둠이 너무 짙어질 때, 나를 잡아준 손
사라져가는 세상 속에서, 넌 내가 보는 빛이야
이 영혼이 간직할, 가장 진실된 마음

넌 나의 영원한 친구, 나를 이끄는 별
우리가 어디에 있든, 가장 귀한 선물
모든 눈물 속에서, 모든 싸움 속에서
이 끝없는 밤에, 내가 선택할 유일한 사람

세월이 차가워지고, 기억이 흐려질 때
네 목소리는 여전히, 나를 부르고 있어
부드럽고 확실하게, 내가 쫓는 발걸음
꿈속에서 네가 있는 곳, 세상이 더 의미 있어

무너지는 하늘 아래, 네가 날 다시 일으켜
흔들리는 길 위에서, 우린 끝까지 함께야
시간이 우릴 갈라놓아도, 심장은 너를 기억해
영원히 변치 않을, 우리의 맹세.`,
    poemEn: `Through the silence of the storm, you stood by me,
A hand to hold when shadows grew too deep,
In a world that fades, you’re the light I see,
The truest heart this soul could ever keep.

You’re my eternal friend, my guiding star,
The rarest gift, no matter where we are,
Through every tear, through every fight,
You’re the one I’d choose in this endless night.

When the years turn cold and memories blur,
Your voice still calls, a whisper soft and sure,
In every step, in every dream I chase,
The world means more with you in every place.`
  },
  {
    id: "even_if_spring_comes",
    genreGroup: "ballad",
    title: "봄이 오면 (영문 원곡)",
    en_title: "EVEN IF SPRING COMES",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (슬로우 록 발라드)",
    icon: "🌸",
    cover: "",
    gradient: "linear-gradient(135deg, #ec4899, #f43f5e)",
    duration: "03:28",
    key: "Key of E Minor / G Major",
    bpm: "70 BPM",
    playStyle: "몽환적 아르페지오 & 후렴 일렉트릭 클린 톤 스트로크 (4/4)",
    tracks: [
      { label: "🎵 공식 음원 (Even If Spring Comes)", src: "assets/music/even_if_spring_comes.mp3", title: "봄이 오면 (Even If Spring Comes)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro (Epic Organ & Soft Piano)]</span>
<span class="chord-name">Em    C    G    D</span>

<span class="chord-name">[Verse 1]</span>
<span class="chord-name">Em                C</span>
In the whispering breeze, your memory lingers on
<span class="chord-name">G                 D</span>
The sunlight feels so warm, but my heart is still so cold

<span class="chord-name">[Pre-Chorus]</span>
<span class="chord-name">Am7               Em</span>
Flowers bloom and sway, yet my soul is frozen still
<span class="chord-name">C                 B7</span>
I thought that spring would melt away the pain

<span class="chord-name">[Chorus]</span>
<span class="chord-name">C                 D</span>
Even if spring comes, I’m still lost in winter’s haze
<span class="chord-name">G        D/F#     Em</span>
Without you, the season feels so empty now
<span class="chord-name">Am7               D</span>
Though the world is painted in colors of spring
<span class="chord-name">C        B7       Em</span>
Snow still falls deep inside my heart

<span class="chord-name">[Verse 2]</span>
<span class="chord-name">Em                C</span>
Laughter fills the streets, like a song in the open air
<span class="chord-name">G                 D</span>
But I stand alone, waiting for you to return

<span class="chord-name">[Bridge]</span>
<span class="chord-name">Am7               Em</span>
I just hope the wind will finally melt my heart
<span class="chord-name">C                 B7</span>
I just hope this winter fades, and spring will hold me close

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">C    D    G    D/F#    Em    C    B7    Em</span>
Even if spring comes, I’m still lost in winter’s haze
Without you, the season feels so empty now...`,
    lyrics: `(Verse 1)
In the whispering breeze, your memory lingers on
The sunlight feels so warm, but my heart is still so cold

(Pre-chorus)
Flowers bloom and sway, yet my soul is frozen still
I thought that spring would melt away the pain

(Chorus)
Even if spring comes, I’m still lost in winter’s haze
Without you, the season feels so empty now
Though the world is painted in colors of spring
Snow still falls deep inside my heart

(Verse 2)
Laughter fills the streets, like a song in the open air
But I stand alone, waiting for you to return

(Bridge)
I just hope the wind will finally melt my heart
I just hope this winter fades, and spring will hold me close

(Outro)
Even if spring comes, I’m still lost in winter’s haze
Without you, the season feels so empty now...`,
    poemKo: `살랑이는 바람 속에 너의 기억이 스며들어
햇살마저 따스한데 내 가슴은 여전히 차가워

꽃잎은 피어나도 내 마음은 얼어 있어
봄이 오면 다 녹을까 기대했는데

봄이 와도 난 여전히 겨울 속을 헤매네
너 없는 이 계절은 아직도 쓸쓸해
온 세상이 꽃으로 물들어 가도
내 가슴엔 여전히 눈이 내려와

거리에 웃음소리는 노래처럼 번져가는데
나는 아직 멈춰 서서 너를 기다리고 있어

이젠 날 녹여 줄 바람이 불어오길
이 겨울이 끝나길, 봄이 날 안아주길`,
    poemEn: `In the whispering breeze, your memory lingers on
The sunlight feels so warm, but my heart is still so cold

Flowers bloom and sway, yet my soul is frozen still
I thought that spring would melt away the pain

Even if spring comes, I’m still lost in winter’s haze
Without you, the season feels so empty now
Though the world is painted in colors of spring
Snow still falls deep inside my heart

Laughter fills the streets, like a song in the open air
But I stand alone, waiting for you to return

I just hope the wind will finally melt my heart
I just hope this winter fades, and spring will hold me close`
  },
  {
    id: "fetal_movement",
    genreGroup: "classic_si",
    title: "태동",
    en_title: "FETAL MOVEMENT",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (심포닉 네오클래식)",
    icon: "🌱",
    cover: "",
    gradient: "linear-gradient(135deg, #059669, #10b981)",
    duration: "03:08",
    key: "Key of F Major",
    bpm: "60 BPM",
    playStyle: "하프와 플루트를 닮은 여린 트레몰로 아르페지오 (4/4)",
    tracks: [
      { label: "🎵 공식 음원 (Fetal Movement)", src: "assets/music/fetal_movement.mp3", title: "태동 (Fetal Movement)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro]</span>
<span class="chord-name">Fadd9    Bbadd9    C    F</span>

<span class="chord-name">[1연]</span>
<span class="chord-name">F                 Dm7</span>
In the long, long passage of time, I’ve buried myself,
<span class="chord-name">Bb                C</span>
Wrapping myself in the tears that fell from my heart,
<span class="chord-name">Am7               Dm7</span>
Today, I see it. With regret, with sorrow,
<span class="chord-name">Bb       C        F</span>
I call out to the distant sea.

<span class="chord-name">[간주 - Interlude]</span>
<span class="chord-name">Dm7    Bb    Gm7    C</span>

<span class="chord-name">[2연]</span>
<span class="chord-name">F                 Dm7</span>
From the depths beneath my chest...
<span class="chord-name">Bb                C</span>
Unable to embrace it, unable to tread and feel it,
<span class="chord-name">Am7               Dm7</span>
Beneath this gloomy, ashen cloud, I unravel myself,
<span class="chord-name">Bb       C        F</span>
Tearing open, leaving nothing more to show.

<span class="chord-name">[3연 - 절정]</span>
<span class="chord-name">Bb                C</span>
The hollow emptiness of this place, even the void I try to bury,
<span class="chord-name">Am7               Dm7</span>
Newly conceived and blooming, the scent of fetal movement.
<span class="chord-name">Gm7               C</span>
This fragrance of spring, I seek to greet anew.
<span class="chord-name">Bb       C        F</span>
With a feeling I couldn’t grasp before, with excitement.

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">Bbadd9    C    Fadd9</span>`,
    lyrics: `In the long, long passage of time, I’ve buried myself,
Wrapping myself in the tears that fell from my heart,
Today, I see it.
With regret,
With sorrow, I call out to the distant sea.

From the depths beneath my chest...
Unable to embrace it,
Unable to tread and feel it,
Beneath this gloomy, ashen cloud
I unravel myself,
Tearing open, leaving nothing more to show,
The hollow emptiness of this place.

Even the void I try to bury,
Newly conceived and blooming,
The scent of fetal movement.
This fragrance of spring,
I seek to greet anew.
With a feeling I couldn’t grasp before,
With excitement.`,
    poemKo: `길고 긴 세월 속에 나를 묻고,
가슴에서 떨어진 눈물로 나를 감싸며,
오늘, 나는 그것을 본다.
후회로, 슬픔으로, 아득한 바다를 향해 부른다.

가슴 깊은 곳 아래에서...
품을 수도 없고, 밟고 느낄 수도 없는 채로
이 음울하고 잿빛 구름 아래에서 나는 나를 풀어헤친다.
더 이상 보여줄 것 없이 찢어 열며, 이 곳의 공허한 빈자리를.

묻으려 했던 그 공허마저도
새로이 잉태되어 피어오르는 태동의 향기.
이 봄의 향기를, 나는 새로이 맞이하려 한다.
이전엔 붙잡지 못했던 감정으로, 설렘으로.`,
    poemEn: `In the long, long passage of time, I’ve buried myself,
Wrapping myself in the tears that fell from my heart,
Today, I see it.
With regret,
With sorrow, I call out to the distant sea.
From the depths beneath my chest...
Unable to embrace it,
Unable to tread and feel it,
Beneath this gloomy, ashen cloud
I unravel myself,
Tearing open, leaving nothing more to show,
The hollow emptiness of this place.
Even the void I try to bury,
Newly conceived and blooming,
The scent of fetal movement.
This fragrance of spring,
I seek to greet anew.
With a feeling I couldn’t grasp before,
With excitement.`
  },
  {
    id: "last_days_of_winter",
    genreGroup: "classic_si",
    title: "겨울 끝자락",
    en_title: "LAST DAYS OF WINTER",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (피아노 & 첼로 서정)",
    icon: "❄️",
    cover: "",
    gradient: "linear-gradient(135deg, #0284c7, #38bdf8)",
    duration: "03:43",
    key: "Key of A Minor",
    bpm: "66 BPM",
    playStyle: "클래식 나일론 기타 아르페지오 (4/4)",
    tracks: [
      { label: "🎵 공식 음원 (Last Days of Winter)", src: "assets/music/last_days_of_winter.mp3", title: "겨울 끝자락 (Last Days of Winter)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro]</span>
<span class="chord-name">Am    F    C    G    Dm7    E7    Am</span>

<span class="chord-name">[1연]</span>
<span class="chord-name">Am                Em7</span>
강남갔던 살바람   대지위 살어름 위로
<span class="chord-name">F        G        C     E7</span>
내쳐 다가온다.

<span class="chord-name">[2연]</span>
<span class="chord-name">Am                Em7</span>
잔뜩 멍울져 감싸안은   내 가슴속 깊이
<span class="chord-name">F        E7       Am</span>
어느 사이 파고든다.

<span class="chord-name">[간주 - Interlude]</span>
<span class="chord-name">F    G    Em7    Am    Dm7    E7    Am</span>

<span class="chord-name">[3연]</span>
<span class="chord-name">Dm7               Am</span>
화로위에 얹힌 작은 네 손에도
<span class="chord-name">F                 C</span>
무응실 피어난 담배연기 머금은 내 입가에도
<span class="chord-name">Dm7      E7       Am</span>
성가실 사이없이 다가온다.

<span class="chord-name">[4연]</span>
<span class="chord-name">F                 G</span>
새벽녘 홰치는 닭울음 소리, 동구밖 주인 기다리는 동네 개짖는 소리
<span class="chord-name">Em7               Am</span>
검게 변해버린 밤늦은 고요
<span class="chord-name">Dm7      E7       Am</span>
메밀묵 장수의 친근한 외침소리

<span class="chord-name">[5연]</span>
<span class="chord-name">F                 G</span>
당신도 나도   움켜 다정하게 포옹하기에
<span class="chord-name">Em7               Am</span>
창문 너머 에워오는 삭풍도
<span class="chord-name">Dm7      E7       Am</span>
휘엉청 즐거운 밤 바람소리.

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">F    G    Am</span>`,
    lyrics: `[1연]
강남갔던 살바람
대지위 살어름 위로
내쳐 다가온다.

[2연]
잔뜩 멍울져 감싸안은
내 가슴속 깊이
어느 사이 파고든다.

[3연]
화로위에 얹힌 작은 네 손에도
무응실 피어난 담배연기 머금은 내 입가에도
성가실 사이없이 다가온다.

[4연]
새벽녘 홰치는 닭울음 소리
동구밖 주인 기다리는 동네 개짖는 소리
겸게 변해버린 밤늦은 고요
메밀묵 장수의 친근한 외침소리

[5연]
당신도 나도
움켜 다정하게 포옹하기에
창문 너머 에어오는 삭풍도
휘엉청 즐거운 밤 바람소리.`,
    poemKo: `강남갔던 살바람
대지위 살어름 위로
내쳐 다가온다.

잔뜻 멍울져 감싸안은
내 가슴속 깊이
어느 사이 파고든다.

화로위에 얹힌 작은 네 손에도
무응실 피어난 담배연기 머금은 내 입가에도
성가실 사이없이 다가온다.

새벽녘 홰치는 닭울음 소리
동구밖 주인 기다리는 동네 개짖는 소리
겸게 변해버린 밤늦은 고요
메밀묵 장수의 친근한 외침소리

당신도 나도
움켜 다정하게 포옹하기에
창문 너머 에어오는 삭풍도
휘엉청 즐거운 밤 바람소리.`,
    poemEn: `The spring breeze that had gone south
Sweeps straight across the thin ice upon the earth.

Deep into my heart, bruised and tightly held,
Before I know it, it quietly seeps in.

Even to your small hands resting above the brazier,
Even to my lips holding wisps of rising smoke,
It draws near without hesitation.

The crowing of roosters flapping at dawn,
The barking of village dogs waiting by the lane,
The late-night stillness turned dark and deep,
The familiar cry of the buckwheat-jelly peddler.

Because you and I hold each other in a warm embrace,
Even the biting north wind beyond the window
Becomes a cheerful song of the night breeze.`
  },
  {
    id: "rise_again",
    genreGroup: "rock_epic",
    title: "굴기",
    en_title: "RISE AGAIN",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (오케스트랄 록)",
    icon: "⚡",
    cover: "",
    gradient: "linear-gradient(135deg, #ea580c, #f97316)",
    duration: "03:03",
    key: "Key of D Minor",
    bpm: "88 BPM",
    playStyle: "웅장한 8비트 다운 스트로크 & 파워코드 리프 (4/4)",
    tracks: [
      { label: "⚡ Ver.1 (오케스트랄 록)", src: "assets/music/rise_again.mp3", title: "굴기 (Rise Again Ver.1)" },
      { label: "🔥 Ver.2 (모던 얼터너티브)", src: "assets/music/rise_again_v2.mp3", title: "굴기 Ver.2 (Rise Again Alternative)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro (Symphonic Brass & Guitar)]</span>
<span class="chord-name">Dm    Bb    F    C</span>

<span class="chord-name">[1연]</span>
<span class="chord-name">Dm                Bb</span>
솟아 오른다   태양이
<span class="chord-name">F                 C</span>
힘차게   그리고 고요하게

<span class="chord-name">[2연]</span>
<span class="chord-name">Dm                Am</span>
차디찬 바람   거센 폭풍에
<span class="chord-name">Bb                C        Dm</span>
휘몰아치는 눈보라 속에서도   다시 일어나 솟아 오른다.

<span class="chord-name">[간주 - Interlude]</span>
<span class="chord-name">Bb    C    Dm    F    Gm7    C    Dm</span>

<span class="chord-name">[3연]</span>
<span class="chord-name">Bb                C</span>
슬픔과 눈물이 어우러지고
<span class="chord-name">F        C/E      Dm</span>
환희와 기쁨의 순간들도
<span class="chord-name">Gm7               C</span>
이젠 가버린 옛것이 되어   낙엽처럼 흩어져 날린다.

<span class="chord-name">[4연]</span>
<span class="chord-name">Dm                Bb</span>
새 날의 세상사 도사리고   어제의 격랑은 돌이키지 않으려
<span class="chord-name">F                 C</span>
내일의 밝은 미소와 소망을 기원하며
<span class="chord-name">Gm7      C        Dm</span>
새롭게 분주한 소시민들

<span class="chord-name">[5연 - 종결]</span>
<span class="chord-name">Bb                C</span>
오늘도   내일도
<span class="chord-name">F        C/E      Dm</span>
태양은 다시 떠오른다
<span class="chord-name">Bb       C        Dsus4    D</span>
늘 그래 왔듯

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">Bb    C    Dm</span>`,
    lyrics: `[1연]
솟아 오른다
태양이
힘차게
그리고 고요하게

[2연]
차디찬 바람
거센 폭풍에
휘몰아치는 눈보라속에서도
다시 일어나 솟아 오른다.

[3연]
슬픔과 눈물이 어우러지고
환희와 기쁨의 순간들도
이젠 가버린 옛것이 되어
낙엽처럼 흩어져 날린다.

[4연]
새 날의 세상사 도사리고
어제의 격랑은 돌이키지 않으려
내일의 밝은 미소와 소망을 기원하며
새롭게 분주한 소시민들

[5연]
오늘도
내일도
태양은 다시 떠오른다
늘 그래 왔듯`,
    poemKo: `솟아 오른다
태양이
힘차게
그리고 고요하게

차디찬 바람
거센 폭풍에
휘몰아치는 눈보라속에서도
다시 일어나 솟아 오른다.

슬픔과 눈물이 어우러지고
환희와 기쁨의 순간들도
이젠 가버린 옛것이 되어
낙엽처럼 흩어져 날린다.

새 날의 세상사 도사리고
어제의 격랑은 돌이키지 않으려
내일의 밝은 미소와 소망을 기원하며
새롭게 분주한 소시민들

오늘도
내일도
태양은 다시 떠오른다
늘 그래 왔듯`,
    poemEn: `It rises—
The sun,
With power,
And with stillness.

Through biting winds,
Through raging storms,
Even amidst swirling blizzards,
It rises again and ascends.

Sorrow and tears intertwine,
Even moments of joy and ecstasy
Now become things of the past,
Scattering like fallen leaves in the wind.

The affairs of a new day await,
Refusing to turn back to yesterday’s turmoil,
Praying for bright smiles and hopes of tomorrow,
The ordinary citizens bustle anew.

Today,
And tomorrow,
The sun rises once more—
As it always has.`
  },
  {
    id: "rise_again_v2",
    genreGroup: "rock_epic",
    title: "굴기 Ver.2",
    en_title: "RISE AGAIN (ALTERNATIVE)",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (모던 록 얼터너티브)",
    icon: "🔥",
    cover: "",
    gradient: "linear-gradient(135deg, #b91c1c, #ef4444)",
    duration: "03:25",
    key: "Key of D Minor",
    bpm: "92 BPM",
    playStyle: "드라이브 일렉트릭 기타 파워코드 & 커팅 리듬 (4/4)",
    tracks: [
      { label: "🔥 Ver.2 (모던 얼터너티브)", src: "assets/music/rise_again_v2.mp3", title: "굴기 Ver.2 (Rise Again Alternative)" },
      { label: "⚡ Ver.1 (오케스트랄 록)", src: "assets/music/rise_again.mp3", title: "굴기 (Rise Again Ver.1)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro (Electric Riff)]</span>
<span class="chord-name">Dm5    Bb5    F5    C5</span>

<span class="chord-name">[1연]</span>
<span class="chord-name">Dm                Bb</span>
솟아 오른다   태양이
<span class="chord-name">F                 C</span>
힘차게   그리고 고요하게

<span class="chord-name">[2연]</span>
<span class="chord-name">Dm                Am</span>
차디찬 바람   거센 폭풍에
<span class="chord-name">Bb                C        Dm</span>
휘몰아치는 눈보라 속에서도   다시 일어나 솟아 오른다.

<span class="chord-name">[간주 - Interlude (Guitar Drive)]</span>
<span class="chord-name">Bb5    C5    Dm5    F5    Gm7    C5    Dm5</span>

<span class="chord-name">[3연]</span>
<span class="chord-name">Bb                C</span>
슬픔과 눈물이 어우러지고   환희와 기쁨의 순간들도
<span class="chord-name">F        C/E      Dm</span>
이젠 가버린 옛것이 되어   낙엽처럼 흩어져 날린다.

<span class="chord-name">[4연]</span>
<span class="chord-name">Dm                Bb</span>
새 날의 세상사 도사리고   어제의 격랑은 돌이키지 않으려
<span class="chord-name">F                 C        Dm</span>
내일의 밝은 미소와 소망을 기원하며   새롭게 분주한 소시민들

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">Bb    C    Dm    C    Dsus4    D</span>
오늘도   내일도   태양은 다시 떠오른다   늘 그래 왔듯`,
    lyrics: `[1연]
솟아 오른다 태양이
힘차게 그리고 고요하게

[2연]
차디찬 바람 거센 폭풍에
휘몰아치는 눈보라속에서도
다시 일어나 솟아 오른다.

[3연]
슬픔과 눈물이 어우러지고
환희와 기쁨의 순간들도
이젠 가버린 옛것이 되어
낙엽처럼 흩어져 날린다.

[4연]
새 날의 세상사 도사리고
어제의 격랑은 돌이키지 않으려
내일의 밝은 미소와 소망을 기원하며
새롭게 분주한 소시민들

[5연]
오늘도 내일도
태양은 다시 떠오른다
늘 그래 왔듯`,
    poemKo: `솟아 오른다
태양이
힘차게
그리고 고요하게

차디찬 바람
거센 폭풍에
휘몰아치는 눈보라속에서도
다시 일어나 솟아 오른다.

슬픔과 눈물이 어우러지고
환희와 기쁨의 순간들도
이젠 가버린 옛것이 되어
낙엽처럼 흩어져 날린다.

새 날의 세상사 도사리고
어제의 격랑은 돌이키지 않으려
내일의 밝은 미소와 소망을 기원하며
새롭게 분주한 소시민들

오늘도
내일도
태양은 다시 떠오른다
늘 그래 왔듯`,
    poemEn: `It rises—
The sun,
With power,
And with stillness.

Through biting winds,
Through raging storms,
Even amidst swirling blizzards,
It rises again and ascends.`
  },
  {
    id: "whispers_of_the_woods",
    genreGroup: "acoustic",
    title: "숲의 속삭임",
    en_title: "WHISPERS OF THE WOODS",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (어쿠스틱 네이처 앰비언트)",
    icon: "🌲",
    cover: "",
    gradient: "linear-gradient(135deg, #15803d, #22c55e)",
    duration: "03:42",
    key: "Key of C Major",
    bpm: "76 BPM",
    playStyle: "맑은 핑거스타일 어쿠스틱 기타 & 해머링 온 (4/4)",
    tracks: [
      { label: "🎵 공식 음원 (Whispers of the Woods)", src: "assets/music/whispers_of_the_woods.mp3", title: "숲의 속삭임 (Whispers of the Woods)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro]</span>
<span class="chord-name">C    G/B    Am7    Fmaj7    G</span>

<span class="chord-name">[1절]</span>
<span class="chord-name">C                 G/B</span>
야생화가 자라는 곳을 거닐다
<span class="chord-name">Am7               F</span>
바람 속 속삭임이 불어와
<span class="chord-name">Dm7      G        C</span>
고목 아래 숨 쉴 틈을 찾아

<span class="chord-name">[2절]</span>
<span class="chord-name">C                 G/B</span>
숲 바닥에 빗방울이 떨어지고
<span class="chord-name">Am7               F</span>
캐노피 사이로 달빛이 비치는 신비로운 길
<span class="chord-name">Dm7      G        C</span>
꿈과 그림자가 내 안에 흘러

<span class="chord-name">[후렴 - Chorus]</span>
<span class="chord-name">F                 G</span>
자연의 노래소리가 들려
<span class="chord-name">Em7               Am7</span>
밤새 그 심장박동을 느껴봐요
<span class="chord-name">F                 G</span>
오래도록 이 세상에서 우리는 길을 잃지 않네
<span class="chord-name">Dm7      G        C</span>
나뭇잎마다 던져진 이야기

<span class="chord-name">[3절]</span>
<span class="chord-name">C                 G/B</span>
강물의 굽이굽이 잔잔한 시냇물은 숨은 산 꿈에서 흘러
<span class="chord-name">Am7               F</span>
이끼 낀 바위는 옛 이야기를 들려줘
<span class="chord-name">Dm7      G        C</span>
차가운 물속의 비밀

<span class="chord-name">[4절 & 후주 - Outro]</span>
<span class="chord-name">F                 G</span>
황혼은 하늘을 불로 물들이네, 합창의 새들은 지치지 않고
<span class="chord-name">Em7               Am7</span>
모든 별은 자장가, 높은 곳에서 부드럽게 노래하네
<span class="chord-name">F        G        C</span>
하늘에서 들려오는 자장가`,
    lyrics: `[1절]
야생화가 자라는 곳을 거닐다
바람 속 속삭임이 불어와
고목 아래 숨 쉴 틈을 찾아

[2절]
숲 바닥에 빗방울이 떨어지고
캐노피 사이로 달빛이 비치는 신비로운 길
꿈과 그림자가 내 안에 흘러

[후렴]
자연의 노래소리가 들려
밤새 그 심장박동을 느껴봐요
오래도록 이 세상에서 우리는 길을 잃지 않네
나뭇잎마다 던져진 이야기

[3절]
강물의 굽이굽이 잔잔한 시냇물은 숨은 산 꿈에서 흘러
이끼 낀 바위는 옛 이야기를 들려줘
차가운 물속의 비밀

[4절]
황혼은 하늘을 불로 물들이네
합창의 새들은 지치지 않고
모든 별은 자장가 높은 곳에서 부드럽게 노래하네

[5절]
하늘에서 들려오는 자장가`,
    poemKo: `야생화가 자라는 곳을 거닐다 바람 속 속삭임이 불어와 고목 아래 숨 쉴 틈을 찾아
[2절] 숲 바닥에 빗방울이 떨어지고 캐노피 사이로 달빛이 비치는 신비로운 길 꿈과 그림자가 내 안에 흘러
[후렴] 자연의 노래소리가 들려 밤새 그 심장박동을 느껴봐요. 오래도록 이 세상에서 우리는 길을 잃지 않네 나뭇잎마다 던져진 이야기
[3절] 강물의 굽이굽이 잔잔한 시냇물은 숨은 산 꿈에서 흘러 이끼 낀 바위는 옛 이야기를 들려줘 차가운 물속의 비밀
[4절] 황혼은 하늘을 불로 물들이네 합창의 새들은 지치지 않고 모든 별은 자장가 높은 곳에서 부드럽게 노래하네
[5절] 하늘에서 들려오는 자장가`,
    poemEn: `Walking where the wildflowers grow,
Whispers in the wind begin to blow,
Seeking a breath beneath the ancient tree.

Raindrops fall upon the forest floor,
A mystic path where moonlight pours through the canopy,
Dreams and shadows flowing within me.

Hear the song of nature play,
Feel its heartbeat through the night,
For long in this world we shall never lose our way,
Stories cast upon every leaf in sight.`
  },
  {
    id: "wonders_of_the_wild",
    genreGroup: "rock_epic",
    title: "대자연의 경이",
    en_title: "WONDERS OF THE WILD",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (로맨틱 미스틱 팝)",
    icon: "🏔️",
    cover: "",
    gradient: "linear-gradient(135deg, #0f766e, #14b8a6)",
    duration: "03:11",
    key: "Key of G Major",
    bpm: "80 BPM",
    playStyle: "리드미컬한 포크 팝 스트로크 & 아르페지오 (4/4)",
    tracks: [
      { label: "🏔️ Ver.1 (오리지널)", src: "assets/music/wonders_of_the_wild.mp3", title: "대자연의 경이 (Wonders of the Wild)" },
      { label: "🦅 Ver.2 (익스텐디드)", src: "assets/music/wonders_of_the_wild_v2.mp3", title: "대자연의 경이 Ver.2 (Extended)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro]</span>
<span class="chord-name">G    D    Em7    C</span>

<span class="chord-name">[Verse 1]</span>
<span class="chord-name">G                 D</span>
Beneath the canopy of stars so high,
<span class="chord-name">Em7               C</span>
Whispers of the wind in the midnight sky,
<span class="chord-name">G                 D</span>
Rivers carve their secrets through the stone,
<span class="chord-name">Em7      C        G</span>
A symphony of life, I’m not alone.

<span class="chord-name">[Pre-Chorus]</span>
<span class="chord-name">Am7               Bm7</span>
Golden rays dance on the leaves below,
<span class="chord-name">C                 D</span>
Echoes of a world that softly glows,
<span class="chord-name">Am7               Bm7</span>
Every breath, a tale untold,
<span class="chord-name">C                 D</span>
Nature’s heart in colors bold.

<span class="chord-name">[Chorus]</span>
<span class="chord-name">C                 D</span>
Oh, the wonders of the wild unfold,
<span class="chord-name">Bm7               Em7</span>
Mountains rise where dreams are told,
<span class="chord-name">C                 D</span>
Oceans sing in hues of blue,
<span class="chord-name">Bm7               Em7</span>
A timeless love calling me to you.
<span class="chord-name">Am7               D</span>
Through the mist, the magic flows,
<span class="chord-name">C        D        G</span>
In every tree, the mystery grows.

<span class="chord-name">[Bridge]</span>
<span class="chord-name">Em7               Bm7</span>
Frozen peaks touch the endless sky,
<span class="chord-name">C                 G</span>
Waves collide where spirits fly,
<span class="chord-name">Am7               Em7</span>
Roots dig deep, the earth alive,
<span class="chord-name">C        D        G</span>
In every pulse, I feel the drive.

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">C    D    Bm7    Em7    C    D    G</span>`,
    lyrics: `[Verse 1]
Beneath the canopy of stars so high,
Whispers of the wind in the midnight sky,
Rivers carve their secrets through the stone,
A symphony of life, I’m not alone.

[Pre-Chorus]
Golden rays dance on the leaves below,
Echoes of a world that softly glows,
Every breath, a tale untold,
Nature’s heart in colors bold.

[Chorus]
Oh, the wonders of the wild unfold,
Mountains rise where dreams are told,
Oceans sing in hues of blue,
A timeless love calling me to you.
Through the mist, the magic flows,
In every tree, the mystery grows.

[Verse 2]
Velvet moss on ancient roots entwined,
Shadows sway where sunlight’s intertwined,
Fireflies paint the twilight air,
A fleeting spark, beyond compare.

[Bridge]
Frozen peaks touch the endless sky,
Waves collide where spirits fly,
Roots dig deep, the earth alive,
In every pulse, I feel the drive.

[Outro]
Oh, the wonders of the wild remain,
Soft as whispers, fierce as rain,
Forever free, forever true,
Nature’s song runs through and through.`,
    poemKo: `높이 뜬 별빛의 천개 아래,
한밤 하늘에 속삭이는 바람결.
강물은 바위를 뚫어 비밀을 새기고,
생명의 교향곡 속에 나는 혼자가 아니네.

황금빛 줄기가 나뭇잎 위에서 춤추고,
은은히 빛나는 세상의 메아리.
모든 숨결은 아직 쓰이지 않은 이야기,
선명한 빛깔로 뛰는 자연의 심장.

오, 대자연의 경이가 펼쳐지네,
꿈이 속삭여지는 곳에 산맥이 솟아오르고,
푸른 빛깔로 바다는 노래하네,
너에게로 나를 부르는 영원한 사랑.

안개 너머로 마법이 흐르고,
모든 나무마다 신비가 자라나네.`,
    poemEn: `Beneath the canopy of stars so high,
Whispers of the wind in the midnight sky,
Rivers carve their secrets through the stone,
A symphony of life, I’m not alone.

Oh, the wonders of the wild unfold,
Mountains rise where dreams are told,
Oceans sing in hues of blue,
A timeless love calling me to you.`
  },
  {
    id: "wonders_of_the_wild_v2",
    genreGroup: "rock_epic",
    title: "대자연의 경이 Ver.2",
    en_title: "WONDERS OF THE WILD (EXTENDED)",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (풀 오케스트라 확장판)",
    icon: "🦅",
    cover: "",
    gradient: "linear-gradient(135deg, #115e59, #0d9488)",
    duration: "03:47",
    key: "Key of G Major",
    bpm: "82 BPM",
    playStyle: "웅장한 오케스트랄 스트로크 & 16비트 아르페지오 (4/4)",
    tracks: [
      { label: "🦅 Ver.2 (익스텐디드)", src: "assets/music/wonders_of_the_wild_v2.mp3", title: "대자연의 경이 Ver.2 (Extended)" },
      { label: "🏔️ Ver.1 (오리지널)", src: "assets/music/wonders_of_the_wild.mp3", title: "대자연의 경이 (Wonders of the Wild)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro (Full Orchestra)]</span>
<span class="chord-name">G    D/F#    Em7    Cadd9    D</span>

<span class="chord-name">[Verse 2]</span>
<span class="chord-name">G                 D</span>
Velvet moss on ancient roots entwined,
<span class="chord-name">Em7               C</span>
Shadows sway where sunlight’s intertwined,
<span class="chord-name">G                 D</span>
Fireflies paint the twilight air,
<span class="chord-name">Em7      C        G</span>
A fleeting spark, beyond compare.

<span class="chord-name">[Chorus]</span>
<span class="chord-name">C                 D</span>
Oh, the wonders of the wild unfold,
<span class="chord-name">Bm7               Em7</span>
Mountains rise where dreams are told,
<span class="chord-name">C                 D</span>
Oceans sing in hues of blue,
<span class="chord-name">Bm7               Em7</span>
A timeless love calling me to you.

<span class="chord-name">[Outro]</span>
<span class="chord-name">C                 D</span>
Oh, the wonders of the wild remain,
<span class="chord-name">Bm7               Em7</span>
Soft as whispers, fierce as rain,
<span class="chord-name">Am7               D</span>
Forever free, forever true,
<span class="chord-name">C        D        G</span>
Nature’s song runs through and through.`,
    lyrics: `[Verse 2]
Velvet moss on ancient roots entwined,
Shadows sway where sunlight’s intertwined,
Fireflies paint the twilight air,
A fleeting spark, beyond compare.

[Chorus]
Oh, the wonders of the wild unfold,
Mountains rise where dreams are told,
Oceans sing in hues of blue,
A timeless love calling me to you.
Through the mist, the magic flows,
In every tree, the mystery grows.

[Outro]
Oh, the wonders of the wild remain,
Soft as whispers, fierce as rain,
Forever free, forever true,
Nature’s song runs through and through.`,
    poemKo: `고목의 뿌리를 감싼 벨벳 같은 이끼,
햇살과 얽혀 흔들리는 그림자,
반딧불이 황혼의 공기를 수놓으니
비교할 수 없는 찰나의 빛이여.

오, 대자연의 경이는 남으리,
속삭임처럼 부드럽고 빗줄기처럼 강렬하게,
영원히 자유롭고 영원히 진실하게,
자연의 노래는 끝없이 흐르네.`,
    poemEn: `Velvet moss on ancient roots entwined,
Shadows sway where sunlight’s intertwined,
Fireflies paint the twilight air,
A fleeting spark, beyond compare.

Oh, the wonders of the wild remain,
Soft as whispers, fierce as rain,
Forever free, forever true,
Nature’s song runs through and through.`
  },
  {
    id: "under_the_streetlight",
    genreGroup: "ballad",
    title: "가로등 아래에서",
    en_title: "UNDER THE STREETLIGHT",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (모던 록 발라드 · 일렉 기타 & 오르간)",
    icon: "💡",
    cover: "",
    gradient: "linear-gradient(135deg, #854d0e, #eab308)",
    duration: "03:58",
    key: "Key of Bb Major (Capo 3: G)",
    bpm: "65 BPM",
    playStyle: "블루지한 클린 톤 일렉 기타 아르페지오 (4/4)",
    tracks: [
      { label: "🎵 공식 음원 (가로등 아래에서)", src: "assets/music/under_the_streetlight.mp3", title: "가로등 아래에서 (Under the Streetlight)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro (Clean Electric Guitar & Organ)]</span>
<span class="chord-name">Bbmaj7    Gm7    Cm7    F7</span>

<span class="chord-name">[Verse 1]</span>
<span class="chord-name">Bb                Dm7</span>
봄비가 내리는 거리   가로등 불빛이 흔들려
<span class="chord-name">Eb                F7</span>
젖은 어깨를 감싸며   오지 않을 널 기다려
<span class="chord-name">Gm7               Dm7</span>
전자 기타가 낮게 울려   오르간이 마음을 채워
<span class="chord-name">Cm7      F7       Bb</span>
아무 말 없이 서 있어   이 밤이 지나가길

<span class="chord-name">[Chorus]</span>
<span class="chord-name">Ebmaj7            F</span>
가로등 아래에서   시간이 멈춘 듯해
<span class="chord-name">Dm7               Gm7</span>
기타 줄에 실린 떨림   너는 어디쯤인지
<span class="chord-name">Cm7               F7</span>
오르간이 조용히 내려   비와 함께 스며들어
<span class="chord-name">Eb       F7       Bb</span>
우울한 이 밤이   왠지 편안해져

<span class="chord-name">[Verse 2]</span>
<span class="chord-name">Bb                Dm7</span>
손끝에 맺힌 빗방울   하나둘 추억이 돼
<span class="chord-name">Eb                F7</span>
너의 목소리 떠올리며   기타가 작게 속삭여
<span class="chord-name">Gm7               Dm7</span>
오지 않는 그 무언가   기다림마저 달콤해
<span class="chord-name">Cm7      F7       Bb</span>
오르간의 따뜻한 음에   난 나를 맡겨가

<span class="chord-name">[Bridge]</span>
<span class="chord-name">Gm7               Dm7</span>
비가 그치면 어쩌지   이 음도 멈출까
<span class="chord-name">Eb                Bb</span>
전자 기타가 울부짖고   오르간이 나를 감싸
<span class="chord-name">Cm7               Gm7</span>
가로등이 꺼질 때쯤   솔로가 밤을 갈라
<span class="chord-name">Eb       F7       Bb</span>
하지만 지금은 그냥   여기 머물고 싶어

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">Ebmaj7    F    Dm7    Gm7    Cm7    F7    Bb</span>
봄비가 내리는 거리   가로등 불빛이 잠겨가
기타와 오르간의 여운   조용히 눈을 감네`,
    lyrics: `[Verse 1]
봄비가 내리는 거리
가로등 불빛이 흔들려
젖은 어깨를 감싸며
오지 않을 널 기다려
전자 기타가 낮게 울려
오르간이 마음을 채워
아무 말 없이 서 있어
이 밤이 지나가길

[Chorus]
가로등 아래에서
시간이 멈춘 듯해
기타 줄에 실린 떨림
너는 어디쯤인지
오르간이 조용히 내려
비와 함께 스며들어
우울한 이 밤이
왠지 편안해져

[Verse 2]
손끝에 맺힌 빗방울
하나둘 추억이 돼
너의 목소리 떠올리며
기타가 작게 속삭여
오지 않는 그 무언가
기다림마저 달콤해
오르간의 따뜻한 음에
난 나를 맡겨가

[Bridge]
비가 그치면 어쩌지
이 음도 멈출까
전자 기타가 울부짖고
오르간이 나를 감싸
가로등이 꺼질 때쯤
솔로가 밤을 갈라
하지만 지금은 그냥
여기 머물고 싶어

[Outro]
봄비가 내리는 거리
가로등 불빛이 잠겨가
기타와 오르간의 여운
조용히 눈을 감네`,
    poemKo: `봄비가 내리는 거리
가로등 불빛이 흔들려
젖은 어깨를 감싸며
오지 않을 널 기다려
전자 기타가 낮게 울려
오르간이 마음을 채워
아무 말 없이 서 있어
이 밤이 지나가길

가로등 아래에서
시간이 멈춘 듯해
기타 줄에 실린 떨림
너는 어디쯤인지
오르간이 조용히 내려
비와 함께 스며들어
우울한 이 밤이
왠지 편안해져`,
    poemEn: `On a street where spring rain falls,
The streetlight flickers softly.
Wrapping my damp shoulders,
I wait for you who will not come.
The electric guitar hums low,
The organ fills my heart.
Standing here without a word,
Wishing this night would pass.`
  },
  {
    id: "colored_with_longing",
    genreGroup: "ballad",
    title: "그리움으로 물들여진",
    en_title: "DYED WITH LONGING",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (감성 발라드)",
    icon: "🌅",
    cover: "",
    gradient: "linear-gradient(135deg, #9a3412, #f97316)",
    duration: "03:12",
    key: "Key of Eb Major (Capo 3: C)",
    bpm: "74 BPM",
    playStyle: "서정적 핑거피킹 & 셔플 아르페지오 (4/4)",
    tracks: [
      { label: "🎵 공식 음원 (그리움으로 물들여진)", src: "assets/music/colored_with_longing.mp3", title: "그리움으로 물들여진 (Dyed with Longing)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro]</span>
<span class="chord-name">Eb    Gm7    Ab    Bb7</span>

<span class="chord-name">[1연]</span>
<span class="chord-name">Eb                Bb/D</span>
하얀 밤을 지내고   회색빛 아침을 맞으며,
<span class="chord-name">Cm7               Gm7</span>
덜 깨어난 의식의 혼돈으로   나를 찾는다.

<span class="chord-name">[2연]</span>
<span class="chord-name">Ab                Eb/G</span>
혹시 있을지 모를 유일한 친구   주변을 둘러보아도
<span class="chord-name">Fm7      Bb7      Eb</span>
이미 상실된 가벼운 상처만 널려있다.

<span class="chord-name">[간주 - Interlude]</span>
<span class="chord-name">Ab    Bb    Gm7    Cm7    Fm7    Bb7    Eb</span>

<span class="chord-name">[3연]</span>
<span class="chord-name">Eb                Bb/D</span>
가만히   자리를 찾아   누워 의식을 정리한다.
<span class="chord-name">Cm7               Gm7</span>
간밤의 긴 방황 속에   헤메이던
<span class="chord-name">Fm7      Bb7      Eb</span>
이유가 있던가

<span class="chord-name">[4연 - 종결]</span>
<span class="chord-name">Ab                Bb</span>
나는   조용히 빛나는
<span class="chord-name">Gm7               Cm7</span>
당신의 향기를
<span class="chord-name">Fm7      Bb7      Eb</span>
찾아 헤메이고 있다.

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">Ab    Bb7    Eb</span>`,
    lyrics: `[1연]
하얀 밤을 지내고
회색빛 아침을 맞으며,
덜 깨어난 의식의 혼돈으로 나를 찾는다.

[2연]
혹시 있을지모를 유일한 친구
주변을 둘러보아도
이미 상실된 가벼운 상처만 널려있다.

[3연]
가만히
자리를 찾아
누워 의식을 정리한다.

[4연]
간밤의 긴 방황속에
헤메이던
이유가 있던가

[5연]
나는
조용히 빛나는
당신의 향기를
찾아 헤메이고 있다.`,
    poemKo: `하얀 밤을 지내고
회색빛 아침을 맞으며,
덜 깨어난 의식의 혼돈으로 나를 찾는다.

혹시 있을지모를 유일한 친구
주변을 둘러보아도
이미 상실된 가벼운 상처만 널려있다.

가만히
자리를 찾아
누워 의식을 정리한다.

간밤의 긴 방황속에
헤메이던
이유가 있던가

나는
조용히 빛나는
당신의 향기를
찾아 헤메이고 있다.`,
    poemEn: `After spending a white night,
Greeting a gray morning,
I search for myself in the chaos of a half-awakened consciousness.

A singular friend who might be out there—
Even when I look around,
Only light, scattered scars of loss remain.

Quietly, I find my place,
Lie down and sort through my thoughts.
In the long wandering of last night,
Was there a reason for my aimless drifting?

I am quietly searching
For the softly glowing scent of you.`
  },
  {
    id: "long_long_tunnel",
    genreGroup: "rock_epic",
    title: "길고 긴 터널",
    en_title: "LONG, LONG TUNNEL",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (드라마틱 모던 록 발라드)",
    icon: "🚇",
    cover: "",
    gradient: "linear-gradient(135deg, #374151, #6b7280)",
    duration: "04:00",
    key: "Key of F# Minor / A Major",
    bpm: "86 BPM",
    playStyle: "질주감 있는 8비트 드라이브 스트로크 (4/4)",
    tracks: [
      { label: "🎵 공식 음원 (길고 긴 터널)", src: "assets/music/long_long_tunnel.mp3", title: "길고 긴 터널 (Long, Long Tunnel)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro]</span>
<span class="chord-name">F#m    D    A    E</span>

<span class="chord-name">[1연]</span>
<span class="chord-name">F#m               C#m7</span>
어린 아가의 티없는 눈동자처럼   동해의 긴 손길이
<span class="chord-name">D                 A</span>
내 방안의 거친 어둠을 씻어 낼 즈음
<span class="chord-name">Bm7               F#m</span>
기~인 잠에서 깨어나   온통 악몽으로 젖어버린
<span class="chord-name">D        E        F#m</span>
지난 밤의 기억들을 떨쳐버리려 한다.

<span class="chord-name">[2연]</span>
<span class="chord-name">F#m               C#m7</span>
휘황한 네온사인의 유혹들, 잿빛 먼지와 굉음, 그 끝을 알 수 없는 행인의 발자취
<span class="chord-name">D                 A</span>
이런 종말의 외침을 뒤로하고   강렬한 샛바람을 가슴으로 마중하고
<span class="chord-name">Bm7      E        A</span>
미시령의 긴 터널을 질주하며,

<span class="chord-name">[간주 - Interlude]</span>
<span class="chord-name">D    E    C#m7    F#m    Bm7    E    A</span>

<span class="chord-name">[3연]</span>
<span class="chord-name">D                 E</span>
신세계의 기대로 온몸을 달구어   길고 긴 여행을 떠나다
<span class="chord-name">C#m7              F#m</span>
망망한 푸르름의 낙원이 미소짓고,   넓은 가슴을 열어 나를 포옹한다.
<span class="chord-name">Bm7      E        A</span>
피멍으로 물든 심신의 땀과 눈물을   남김없이 뿌린다.

<span class="chord-name">[4연 - 종결]</span>
<span class="chord-name">D                 E</span>
저 대해의 푸른 기상과 설악의 위용   얄궂기만 하던 저 준령들
<span class="chord-name">C#m7              F#m</span>
내 안에 이들을 담는다.   찌들어버린 육신을 내던져버리고...
<span class="chord-name">Bm7      E        A</span>
되돌아서며 살며시 외쳐본다.   "나도 당신을 안고싶어."

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">D    E    A</span>`,
    lyrics: `[1연]
어린 아가의 티없는 눈동자처럼
동해의 긴 손길이
내 방안의 거친 어둠을 씻어 낼 즈음
기~인 잠에서 깨어나
온통 악몽으로 젖어버린 지난 밤의
기억들을 떨쳐버리려 한다.

[2연]
휘황한 네온사인의 유혹들,
잿빛 먼지와 굉음,
그 끝을 알 수 없는 행인의 발자취
이런 종말의 외침을 뒤로하고
강렬한 샛바람을 가슴으로 마중하고
미시령의 긴 터널을 질주하며,

[3연]
신세계의 기대로 온몸을 달구어
길고 긴 여행을 떠나다
망망한 푸르름의 낙원이 미소짓고,
넓은 가슴을 열어 나를 포옹한다.
피멍으로 물든 심신의 땀과 눈물을
남김없이 뿌린다.

[4연]
저 대해의 푸른 기상과 설악의 위용
얄궂기만하던 저 준령들
내 안에 이들을 담는다.
찌들어버린 육신을 내던져버리고...
되돌아서며 살며시 외쳐본다.
"나도 당신을 안고싶어."`,
    poemKo: `어린 아가의 티없는 눈동자처럼
동해의 긴 손길이
내 방안의 거친 어둠을 씻어 낼 즈음
기~인 잠에서 깨어나
온통 악몽으로 젖어버린 지난 밤의
기억들을 떨쳐버리려 한다.

휘황한 네온사인의 유혹들,
잿빛 먼지와 굉음,
그 끝을 알 수 없는 행인의 발자취
이런 종말의 외침을 뒤로하고
강렬한 샛바람을 가슴으로 마중하고
미시령의 긴 터널을 질주하며,

신세계의 기대로 온몸을 달구어
길고 긴 여행을 떠나다
망망한 푸르름의 낙원이 미소짓고,
넓은 가슴을 열어 나를 포옹한다.
피멍으로 물든 심신의 땀과 눈물을
남김없이 뿌린다.

저 대해의 푸른 기상과 설악의 위용
얄궂기만하던 저 준령들
내 안에 이들을 담는다.
찌들어버린 육신을 내던져버리고...
되돌아서며 살며시 외쳐본다.
"나도 당신을 안고싶어.“`,
    poemEn: `Like the innocent eyes of a young child,
When the long reach of the East Sea
Washes away the rough darkness in my room,
I awaken from a long sleep,
Trying to shake off the memories
Of last night, drenched in nightmares.

Leaving behind these cries of apocalypse,
I greet the fierce morning breeze with my chest,
Racing through the long tunnel of Misiryeong.

The blue spirit of the vast sea and the majesty of Seorak,
Those rugged peaks that once felt so cruel—
I hold them all within me.
I turn back and softly call out,
“I, too, want to hold you.”`
  },
  {
    id: "sound_of_spring",
    genreGroup: "classic_si",
    title: "봄의 소리",
    en_title: "AT THE SOUND OF YOUR COMING",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (클래시컬 파스토랄 왈츠)",
    icon: "🌷",
    cover: "",
    gradient: "linear-gradient(135deg, #0d9488, #2dd4bf)",
    duration: "04:00",
    key: "Key of F Major (Capo 5: C)",
    bpm: "108 BPM (3/4 왈츠)",
    playStyle: "경쾌한 3/4박자 왈츠 아르페지오 (쿵-짝-짝)",
    tracks: [
      { label: "🎵 공식 음원 (At the Sound of Your Coming)", src: "assets/music/sound_of_spring.mp3", title: "봄의 소리 (At the Sound of Your Coming)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro]</span>
<span class="chord-name">F    C/E    Dm7    Bb    C7    F</span>

<span class="chord-name">[Verse 1]</span>
<span class="chord-name">F                 Am7</span>
고요한 새벽, 창가에 스민 햇살
<span class="chord-name">Bb                C</span>
꿈결처럼 아련한 봄의 속삭임
<span class="chord-name">Dm7               Gm7</span>
차가운 겨울 딛고 피어난 꽃망울
<span class="chord-name">Bb       C7       F</span>
싱그러운 바람결에 실려온 노래

<span class="chord-name">[Chorus]</span>
<span class="chord-name">Bb                C</span>
아, 봄이 오나 봐   마음속 깊이 스며드는 따스함
<span class="chord-name">Am7               Dm7</span>
시간이 멈춘 듯, 세상은 고요하고
<span class="chord-name">Gm7      C7       F</span>
나지막이 들려오는 봄의 노래

<span class="chord-name">[Verse 2]</span>
<span class="chord-name">F                 Am7</span>
푸르른 새싹, 맑은 시냇물 소리
<span class="chord-name">Bb                C</span>
어둠을 걷어내고 피어나는 생명
<span class="chord-name">Dm7               Gm7</span>
잊었던 설렘, 다시 피어나는 기억
<span class="chord-name">Bb       C7       F</span>
봄의 향기, 내 안에 가득하네

<span class="chord-name">[Chorus & Outro]</span>
<span class="chord-name">Bb                C</span>
아, 봄이 오나 봐   마음속 깊이 스며드는 따스함
<span class="chord-name">Am7               Dm7</span>
시간이 멈춘 듯, 세상은 고요하고
<span class="chord-name">Gm7      C7       F</span>
봄의 노래, 영원히...`,
    lyrics: `[Verse 1]
고요한 새벽, 창가에 스민 햇살
꿈결처럼 아련한 봄의 속삭임
차가운 겨울 딛고 피어난 꽃망울
싱그러운 바람결에 실려온 노래

[Chorus]
아, 봄이 오나 봐
마음속 깊이 스며드는 따스함
시간이 멈춘 듯, 세상은 고요하고
나지막이 들려오는 봄의 노래

[Verse 2]
푸르른 새싹, 맑은 시냇물 소리
어둠을 걷어내고 피어나는 생명
잊었던 설렘, 다시 피어나는 기억
봄의 향기, 내 안에 가득하네

[Chorus]
아, 봄이 오나 봐
마음속 깊이 스며드는 따스함
시간이 멈춘 듯, 세상은 고요하고
나지막이 들려오는 봄의 노래

[Outro]
봄의 노래, 영원히...`,
    poemKo: `고요한 새벽, 창가에 스민 햇살
꿈결처럼 아련한 봄의 속삭임
차가운 겨울 딛고 피어난 꽃망울
싱그러운 바람결에 실려온 노래

아, 봄이 오나 봐
마음속 깊이 스며드는 따스함
시간이 멈춘 듯, 세상은 고요하고
나지막이 들려오는 봄의 노래

푸르른 새싹, 맑은 시냇물 소리
어둠을 걷어내고 피어나는 생명
잊었던 설렘, 다시 피어나는 기억
봄의 향기, 내 안에 가득하네`,
    poemEn: `Silent dawn, sunlight seeping through the window
A faint whisper of spring, like a dream
Flower buds blooming, overcoming the cold winter
A song carried on the fresh breeze

Ah, I think spring is coming
Warmth seeping deep into my heart
As if time has stopped, the world is still
The soft song of spring, whispering low

Green sprouts, the sound of clear streams
Life blooming, clearing away the darkness
Forgotten excitement, memories blooming again
The scent of spring, filling me up`
  },
  {
    id: "spring_has_come_yet",
    genreGroup: "ballad",
    title: "봄이 왔건만",
    en_title: "SPRING HAS COME, YET...",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (애상 피아노 발라드)",
    icon: "🥀",
    cover: "",
    gradient: "linear-gradient(135deg, #701a75, #a21caf)",
    duration: "03:30",
    key: "Key of D Minor",
    bpm: "62 BPM",
    playStyle: "서정적이고 깊은 여운의 슬로우 아르페지오 (4/4)",
    tracks: [
      { label: "🎵 공식 음원 (봄이 왔건만)", src: "assets/music/spring_has_come_yet.mp3", title: "봄이 왔건만 (Spring Has Come, Yet...)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro]</span>
<span class="chord-name">Dm    Gm7    A7    Dm</span>

<span class="chord-name">[Verse 1]</span>
<span class="chord-name">Dm                Bb</span>
살랑이는 바람 속에 너의 기억이 스며들어
<span class="chord-name">F                 A7</span>
햇살마저 따스한데 내 가슴은 여전히 차가워

<span class="chord-name">[Pre-Chorus]</span>
<span class="chord-name">Gm7               Dm</span>
꽃잎은 피어나도 내 마음은 얼어 있어
<span class="chord-name">Bb                A7</span>
봄이 오면 다 녹을까 기대했는데

<span class="chord-name">[Chorus]</span>
<span class="chord-name">Bb                C</span>
봄이 와도 난 여전히 겨울 속을 헤매네
<span class="chord-name">F        C/E      Dm</span>
너 없는 이 계절은 아직도 쓸쓸해
<span class="chord-name">Gm7               C</span>
온 세상이 꽃으로 물들어 가도
<span class="chord-name">Bb       A7       Dm</span>
내 가슴엔 여전히 눈이 내려와

<span class="chord-name">[Verse 2]</span>
<span class="chord-name">Dm                Bb</span>
거리에 웃음소리는 노래처럼 번져가는데
<span class="chord-name">F                 A7</span>
나는 아직 멈춰 서서 너를 기다리고 있어

<span class="chord-name">[Bridge]</span>
<span class="chord-name">Gm7               Dm</span>
이젠 날 녹여 줄 바람이 불어오길
<span class="chord-name">Bb                A7</span>
이 겨울이 끝나길, 봄이 날 안아주길

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">Bb    C    F    C/E    Dm    Gm7    A7    Dm</span>
봄이 와도 난 여전히 겨울 속을 헤매네
너 없는 이 계절은 아직도 쓸쓸해...`,
    lyrics: `(Verse 1)
살랑이는 바람 속에 너의 기억이 스며들어
햇살마저 따스한데 내 가슴은 여전히 차가워

(Pre-chorus)
꽃잎은 피어나도 내 마음은 얼어 있어
봄이 오면 다 녹을까 기대했는데

(Chorus)
봄이 와도 난 여전히 겨울 속을 헤매네
너 없는 이 계절은 아직도 쓸쓸해
온 세상이 꽃으로 물들어 가도
내 가슴엔 여전히 눈이 내려와

(Verse 2)
거리에 웃음소리는 노래처럼 번져가는데
나는 아직 멈춰 서서 너를 기다리고 있어

(Bridge)
이젠 날 녹여 줄 바람이 불어오길
이 겨울이 끝나길, 봄이 날 안아주길

(Outro)
봄이 와도 난 여전히 겨울 속을 헤매네
너 없는 이 계절은 아직도 쓸쓸해...`,
    poemKo: `살랑이는 바람 속에 너의 기억이 스며들어
햇살마저 따스한데 내 가슴은 여전히 차가워

꽃잎은 피어나도 내 마음은 얼어 있어
봄이 오면 다 녹을까 기대했는데

봄이 와도 난 여전히 겨울 속을 헤매네
너 없는 이 계절은 아직도 쓸쓸해
온 세상이 꽃으로 물들어 가도
내 가슴엔 여전히 눈이 내려와

거리에 웃음소리는 노래처럼 번져가는데
나는 아직 멈춰 서서 너를 기다리고 있어

이젠 날 녹여 줄 바람이 불어오길
이 겨울이 끝나길, 봄이 날 안아주길`,
    poemEn: `In the gentle breeze, your memory seeps in,
Even the sunlight is warm, yet my heart remains so cold.

Petals bloom, yet my soul is still frozen,
I had hoped that when spring arrived, it would melt away.

Even if spring comes, I still wander in winter's haze,
This season without you is still so lonely.`
  },
  {
    id: "may_love",
    genreGroup: "acoustic",
    title: "5월의 사랑",
    en_title: "MAY LOVE (GUITAR GUIDE)",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (어쿠스틱 기타 가이드)",
    icon: "💐",
    cover: "",
    gradient: "linear-gradient(135deg, #be185d, #f472b6)",
    duration: "02:11",
    key: "Key of A Major (Capo 2: G)",
    bpm: "92 BPM",
    playStyle: "산뜻한 8비트 칼립소 어쿠스틱 기타 스트로크 (4/4)",
    tracks: [
      { label: "🎸 공식 기타 가이드 음원", src: "assets/music/may_love_guide.mp3", title: "5월의 사랑 (May Love - 기타 가이드)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro]</span>
<span class="chord-name">A    F#m7    Bm7    E7</span>

<span class="chord-name">[Verse 1]</span>
<span class="chord-name">A                 C#m7</span>
따스한 햇살 아래 꽃들이 피어나고
<span class="chord-name">D                 E7</span>
싱그러운 바람이 내 맘을 간지럽혀요
<span class="chord-name">F#m7              C#m7</span>
알록달록 꽃잎처럼 설레는 이 마음
<span class="chord-name">Bm7      E7       A</span>
그대 향한 사랑이 피어나는 5월

<span class="chord-name">[Chorus]</span>
<span class="chord-name">D                 E7</span>
5월의 사랑, 꽃처럼 피어나
<span class="chord-name">C#m7              F#m7</span>
그대와 함께라면 어디든 천국이죠
<span class="chord-name">Bm7               E7</span>
두 손 맞잡고 함께 걸어요
<span class="chord-name">D        E7       A</span>
이 아름다운 계절, 영원히 기억해요

<span class="chord-name">[Verse 2]</span>
<span class="chord-name">A                 C#m7</span>
푸르른 나무 아래 속삭이는 우리 둘
<span class="chord-name">D                 E7</span>
수줍은 미소 속에 사랑이 물들어가요
<span class="chord-name">F#m7              C#m7</span>
향긋한 꽃내음, 달콤한 그대 숨결
<span class="chord-name">Bm7      E7       A</span>
이 순간이 멈추지 않길 기도해요

<span class="chord-name">[Bridge]</span>
<span class="chord-name">D                 E7</span>
시간이 멈춘 듯, 오직 그대만 보여요
<span class="chord-name">C#m7     F#m7     Bm7      E7</span>
세상 모든 꽃들이 우리 사랑을 축복하네

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">D    E7    A</span>`,
    lyrics: `[Verse 1]
따스한 햇살 아래 꽃들이 피어나고
싱그러운 바람이 내 맘을 간지럽혀요
알록달록 꽃잎처럼 설레는 이 마음
그대 향한 사랑이 피어나는 5월

[Chorus]
5월의 사랑, 꽃처럼 피어나
그대와 함께라면 어디든 천국이죠
두 손 맞잡고 함께 걸어요
이 아름다운 계절, 영원히 기억해요

[Verse 2]
푸르른 나무 아래 속삭이는 우리 둘
수줍은 미소 속에 사랑이 물들어가요
향긋한 꽃내음, 달콤한 그대 숨결
이 순간이 멈추지 않길 기도해요

[Bridge]
시간이 멈춘 듯, 오직 그대만 보여요
세상 모든 꽃들이 우리 사랑을 축복하네

[Chorus]
5월의 사랑, 꽃처럼 피어나
그대와 함께라면 어디든 천국이죠
두 손 맞잡고 함께 걸어요
이 아름다운 계절, 영원히 기억해요`,
    poemKo: `따스한 햇살 아래 꽃들이 피어나고
싱그러운 바람이 내 맘을 간지럽혀요
알록달록 꽃잎처럼 설레는 이 마음
그대 향한 사랑이 피어나는 5월

5월의 사랑, 꽃처럼 피어나
그대와 함께라면 어디든 천국이죠
두 손 맞잡고 함께 걸어요
이 아름다운 계절, 영원히 기억해요

푸르른 나무 아래 속삭이는 우리 둘
수줍은 미소 속에 사랑이 물들어가요
향긋한 꽃내음, 달콤한 그대 숨결
이 순간이 멈추지 않길 기도해요`,
    poemEn: `Under the warm sunlight, flowers bloom
A fresh breeze tickles my heart
Like colorful petals, this fluttering heart
May, where love blossoms for you

May love, blooming like a flower
With you, anywhere is paradise
Let's walk hand in hand
Remember this beautiful season forever`
  },
  {
    id: "spring_avenue",
    genreGroup: "ballad",
    title: "꽃피어난 봄의 가로수",
    en_title: "BLOSSOMING SPRING AVENUE",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (드리미 팝 록 · 악보 완비)",
    icon: "🌳",
    cover: "",
    gradient: "linear-gradient(135deg, #0284c7, #60a5fa)",
    duration: "악보 완비",
    key: "Key of G Major",
    bpm: "75 BPM",
    playStyle: "몽환적 아르페지오 & 브릿지 일렉트릭 리프 (4/4)",
    tracks: [],
    chordsHtml: `<span class="chord-name">[전주 - Intro (Dreamy Electric Guitar & Organ)]</span>
<span class="chord-name">G    D/F#    Em7    Cadd9</span>

<span class="chord-name">[Verse 1]</span>
<span class="chord-name">G                 D/F#</span>
봄은 분명하더이다   청초한 코발트 빛나는 창연함
<span class="chord-name">Em7               Bm7</span>
만개한 이팝나무   정릉 길 담장너머 수줍은 저 민낯
<span class="chord-name">C                 G/B</span>
바람결에 흔들리는 꽃잎들   햇살 속에 숨 쉬는 그 향기
<span class="chord-name">Am7      D7       G</span>
어디선가 들려오는 새소리   가슴 깊이 스며드는 따스함

<span class="chord-name">[Pre-Chorus]</span>
<span class="chord-name">Am7               Bm7</span>
지난 날들 진한 회한 속으로   묻고 또 묻어버리련다
<span class="chord-name">C                 D7</span>
돌이켜 가득한 아쉬움으로   눈물지며 아파하고 싶지 않아서다

<span class="chord-name">[Chorus]</span>
<span class="chord-name">C                 D</span>
꽃피어난 봄의 가로수 아래   시간은 조용히 멈춰 서 있고
<span class="chord-name">Bm7               Em7</span>
흩날리는 바람에 실려오는   추억의 조각들이 나를 감싸네
<span class="chord-name">Am7      D7       G        Em7</span>
이 봄날이 영원하길 바래봐   눈 감으면 다시 피어날까

<span class="chord-name">[Verse 2]</span>
<span class="chord-name">G                 D/F#</span>
길가에 핀 목련은 하얗고   저 멀리 산자락은 초록빛
<span class="chord-name">Em7               Bm7</span>
걸음마다 새겨지는 풍경들   마음 한 켠에 쌓이는 그리움
<span class="chord-name">C                 G/B</span>
햇빛에 반짝이는 물결처럼   기억은 또렷해졌다 흐려져
<span class="chord-name">Am7      D7       G</span>
그날의 너와 나의 미소가   봄바람에 실려 다시 떠올라

<span class="chord-name">[Bridge]</span>
<span class="chord-name">Em7               Bm7</span>
꽃잎이 떨어져도 다시 피고   계절은 돌고 돌아오네
<span class="chord-name">C                 G</span>
하지만 내 마음 한 구석에는   채울 수 없는 빈자리가 있어
<span class="chord-name">Am7      D7       G</span>
봄의 햇살 아래 서서   그저 조용히 너를 떠올리네

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">G    D/F#    Em7    C    D    G</span>
봄은 분명하더이다   정릉 길 담장 너머, 나만의 봄이여
지나간 날들을 안고서   이 봄 속에 나를 묻어둔다`,
    lyrics: `[Verse 1]
봄은 분명하더이다
청초한 코발트 빛나는 창연함
만개한 이팝나무
정릉 길 담장너머 수줍은 저 민낯
바람결에 흔들리는 꽃잎들
햇살 속에 숨 쉬는 그 향기
어디선가 들려오는 새소리
가슴 깊이 스며드는 따스함

[Pre-Chorus]
지난 날들 진한 회한 속으로
묻고 또 묻어버리련다
돌이켜 가득한 아쉬움으로
눈물지며 아파하고 싶지 않아서다

[Chorus]
꽃피어난 봄의 가로수 아래
시간은 조용히 멈춰 서 있고
흩날리는 바람에 실려오는
추억의 조각들이 나를 감싸네
이 봄날이 영원하길 바래봐
눈 감으면 다시 피어날까

[Bridge]
꽃잎이 떨어져도 다시 피고
계절은 돌고 돌아오네
하지만 내 마음 한 구석에는
채울 수 없는 빈자리가 있어
봄의 햇살 아래 서서
그저 조용히 너를 떠올리네

[Outro]
봄은 분명하더이다
청초한 코발트 빛나는 창연함
만개한 이팝나무
정릉 길 담장 너머, 나만의 봄이여
지나간 날들을 안고서
이 봄 속에 나를 묻어둔다`,
    poemKo: `봄은 분명하더이다
청초한 코발트 빛나는 창연함
만개한 이팝나무
정릉 길 담장너머 수줍은 저 민낯
바람결에 흔들리는 꽃잎들
햇살 속에 숨 쉬는 그 향기
어디선가 들려오는 새소리
가슴 깊이 스며드는 따스함

지난 날들 진한 회한 속으로
묻고 또 묻어버리련다
돌이켜 가득한 아쉬움으로
눈물지며 아파하고 싶지 않아서다

꽃피어난 봄의 가로수 아래
시간은 조용히 멈춰 서 있고
흩날리는 바람에 실려오는
추억의 조각들이 나를 감싸네
이 봄날이 영원하길 바래봐
눈 감으면 다시 피어날까`,
    poemEn: `Spring has surely come
With a clear cobalt, radiant sky
The fully bloomed rice trees
Shyly peeking over the walls of Jeongneung Road

Beneath the blossoming spring avenue
Time quietly comes to a standstill
Carried by the scattering wind
Fragments of memories envelop me`
  },
  {
    id: "white_dream",
    genreGroup: "ballad",
    title: "하얀 꿈",
    en_title: "WHITE DREAM",
    credit: "작사: 파이튼 | 편곡: 국립음악창작원 (드림 팝 앰비언트 · 악보 완비)",
    icon: "🤍",
    cover: "",
    gradient: "linear-gradient(135deg, #475569, #94a3b8)",
    duration: "악보 완비",
    key: "Key of Db Major (Capo 1: C)",
    bpm: "72 BPM",
    playStyle: "서정적 아르페지오 & 몽환적 보이싱 (4/4)",
    tracks: [],
    chordsHtml: `<span class="chord-name">[전주 - Intro]</span>
<span class="chord-name">Db    Gb    Ebm7    Ab7</span>

<span class="chord-name">[1연]</span>
<span class="chord-name">Db                Fm7</span>
휘황 찬란한 도시의 네온사인   차량들의 소음에 거리를 채운다
<span class="chord-name">Gb                Ab</span>
그 속으로 지친 발걸음들   어지럽게 흔들리는 남녀
<span class="chord-name">Bbm7              Gb</span>
빌딩 사이를 누비며 모여든다
<span class="chord-name">Ebm7     Ab7      Db</span>
혼자가 외롭고 두렵기 때문이리라

<span class="chord-name">[간주 - Interlude]</span>
<span class="chord-name">Gb    Ab    Fm7    Bbm7    Ebm7    Ab7</span>

<span class="chord-name">[2연]</span>
<span class="chord-name">Db                Fm7</span>
한가로운 시골바다 저 편 먼곳
<span class="chord-name">Gb                Ab</span>
도시의 온갖 공해와 상념도 느끼지 않는 그 곳
<span class="chord-name">Bbm7              Gb</span>
깊은 잠에 젖어 들어있어   하얀 꿈을 꾸고 있지
<span class="chord-name">Ebm7     Ab7      Db</span>
입가에 하얀 미소 머금고

<span class="chord-name">[3연 - 종결]</span>
<span class="chord-name">Gb                Ab</span>
내일이 없으면 삭막할 거야
<span class="chord-name">Fm7               Bbm7</span>
희망이 없다면 외로울 거야
<span class="chord-name">Ebm7     Ab7      Db</span>
영원히 꿈을 꾸겠지... 하얀 꿈

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">Gb    Ab    Db</span>`,
    lyrics: `[1연]
휘황 찬란한 도시의 네온사인
차량들의 소음에 거리를 채운다
그 속으로 지친 발걸음들
어지럽게 흔들리는 남녀
빌딩 사이를 누비며 모여든다
혼자가 외롭고 두렵기 때문이리라

[2연]
한가로운 시골바다 저 편 먼곳
도시의 온갖 공해와 상념도 느끼지 않는 그 곳
깊은 잠에 젖어 들어있어
하얀 꿈을 꾸고있지
입가에 하얀 미소 머금고

[3연]
내일이 없으면 삭막할거야
희망이 없다면 외로울 거야
영원히 꿈을 꾸겠지...하얀 꿈`,
    poemKo: `휘황 찬란한 도시의 네온사인
차량들의 소음에 거리를 채운다
그 속으로 지친 발걸음들
어지럽게 흔들리는 남녀
빌딩 사이를 누비며 모여든다
혼자가 외롭고 두렵기 때문이리라

한가로운 시골바다 저 편 먼곳
도시의 온갖 공해와 상념도 느끼지 않는 그 곳
깊은 잠에 젖어 들어있어
하얀 꿈을 꾸고있지
입가에 하얀 미고 머금고

내일이 없으면 삭막할거야
희망이 없다면 외로울 거야
영원히 꿈을 꾸겠지...하얀 꿈`,
    poemEn: `Dazzling neon signs of the city
Fill the streets with the roar of traffic.
Within them, weary footsteps,
Men and women swaying in dizziness,
Weaving between buildings, gathering together—
Perhaps because being alone is lonely and frightening.

Far beyond, by a peaceful countryside sea,
A place untouched by the city's pollution and anxieties,
Steeped in a deep slumber,
Dreaming a white dream,
With a gentle white smile upon the lips.

Without tomorrow, life would be bleak;
Without hope, it would be lonely.
Forever dreaming... a white dream.`
  },
  {
    id: "top_place",
    genreGroup: "classic_si",
    title: "정상의 어느 곳",
    en_title: "A CERTAIN PLACE OF THE TOP",
    credit: "키아노스 공식 보관 마스터 음원 | 국립음악창작원",
    icon: "⛰️",
    cover: "",
    gradient: "linear-gradient(135deg, #4338ca, #6366f1)",
    duration: "02:49",
    key: "Key of E Major",
    bpm: "76 BPM",
    playStyle: "공간감 있는 앰비언트 아르페지오 & 서스테인 코드 (4/4)",
    tracks: [
      { label: "🎵 마스터 음원 (A Certain Place of the Top)", src: "assets/music/a_certain_place_of_the_top.mp3", title: "A Certain Place of the Top (정상의 어느 곳)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro (Ambient Synth & Clean Guitar)]</span>
<span class="chord-name">E    B/D#    C#m7    A(add9)</span>

<span class="chord-name">[Theme A - 등정 (The Ascent)]</span>
<span class="chord-name">E                 B/D#</span>
구름 아래 세속의 소음을 뒤로하고
<span class="chord-name">C#m7              A(add9)</span>
한 걸음씩 딛고 오르는 고요한 능선

<span class="chord-name">[Theme B - 정상 (The Summit)]</span>
<span class="chord-name">A(add9)           B</span>
시야 끝없이 펼쳐진 장엄한 지평선 위로
<span class="chord-name">G#m7              C#m7</span>
맑고 서늘한 바람이 영혼을 씻어내린다
<span class="chord-name">F#m7     B7       E</span>
비로소 마주하는 정상의 고독과 평화

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">A(add9)    B    C#m7    A(add9)    E</span>`,
    lyrics: `[연주곡 테마 시]
구름 아래 세속의 소음을 뒤로하고
한 걸음씩 딛고 오르는 고요한 능선.

시야 끝없이 펼쳐진 장엄한 지평선 위로
맑고 서늘한 바람이 영혼을 씻어내린다.

비로소 마주하는 정상의 고독과 평화,
그곳에서 우리는 내일을 굽어본다.`,
    poemKo: `구름 아래 세속의 소음을 뒤로하고
한 걸음씩 딛고 오르는 고요한 능선.

시야 끝없이 펼쳐진 장엄한 지평선 위로
맑고 서늘한 바람이 영혼을 씻어내린다.

비로소 마주하는 정상의 고독과 평화.`,
    poemEn: `Leaving the clamor of the world below the clouds,
Ascending step by step along the quiet ridge.
Above the majestic horizon stretching endlessly before my eyes,
A clear, cool breeze washes over the soul.`
  },
  {
    id: "sunrise_paradise",
    genreGroup: "classic_si",
    title: "낙원의 일출",
    en_title: "SUNRISE OVER PARADISE",
    credit: "키아노스 공식 보관 마스터 음원 | 국립음악창작원",
    icon: "🌄",
    cover: "",
    gradient: "linear-gradient(135deg, #c2410c, #fb923c)",
    duration: "03:34",
    key: "Key of C Major",
    bpm: "72 BPM",
    playStyle: "따스한 뉴에이지 핑거피킹 아르페지오 (4/4)",
    tracks: [
      { label: "🎵 마스터 음원 (Sunrise Over Paradise)", src: "assets/music/sunrise_over_paradise.mp3", title: "Sunrise Over Paradise (낙원의 일출)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro]</span>
<span class="chord-name">Cmaj7    Fmaj7    Dm7    G7</span>

<span class="chord-name">[Theme A - 여명 (First Light)]</span>
<span class="chord-name">Cmaj7             G/B</span>
밤의 장막이 걷히고 수평선 너머 붉은 빛이 번질 때
<span class="chord-name">Am7               Fmaj7</span>
세상의 모든 어둠은 따스한 축복으로 바뀐다

<span class="chord-name">[Theme B - 일출 (Sunrise)]</span>
<span class="chord-name">Fmaj7             G</span>
찬란히 솟아오르는 낙원의 아침 햇살
<span class="chord-name">Em7               Am7</span>
물결 위에 부서지는 황금빛 윤슬처럼
<span class="chord-name">Dm7      G7       Cmaj7</span>
평화롭고 맑은 선율이 온 누리에 퍼져나간다

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">Fmaj7    G    Em7    Am7    Dm7    G7    Cmaj7</span>`,
    lyrics: `[연주곡 테마 시]
밤의 장막이 걷히고 수평선 너머 붉은 빛이 번질 때
세상의 모든 어둠은 따스한 축복으로 바뀐다.

찬란히 솟아오르는 낙원의 아침 햇살,
물결 위에 부서지는 황금빛 윤슬처럼
평화롭고 맑은 선율이 온 누리에 퍼져나간다.`,
    poemKo: `밤의 장막이 걷히고 수평선 너머 붉은 빛이 번질 때
세상의 모든 어둠은 따스한 축복으로 바뀐다.

찬란히 솟아오르는 낙원의 아침 햇살
물결 위에 부서지는 황금빛 윤슬처럼
평화롭고 맑은 선율이 온 누리에 퍼져나간다.`,
    poemEn: `As the veil of night lifts and crimson light spreads over the horizon,
Every shadow of the world transforms into a warm blessing.
Morning sunlight rising over paradise,
Scattering golden ripples across the tranquil sea.`
  },
  {
    id: "soft_pipes",
    genreGroup: "classic_si",
    title: "희망찬 새벽의 오르간과 백파이프 (부드러운 선율)",
    en_title: "DAWN ORGAN & BAGPIPES (MELLOW VER.2)",
    credit: "국립음악창작원 독자 SI 생성 v2 | 리마스터 멜로우 톤",
    icon: "🎺",
    cover: "",
    gradient: "linear-gradient(135deg, #0284c7, #0369a1)",
    duration: "00:22",
    key: "Key of D Major (Bagpipe Drone D)",
    bpm: "100 BPM",
    playStyle: "D 드론(개방현 D음)을 유지한 켈틱 백파이프 주법 (4/4)",
    tracks: [
      { label: "🎺 Ver.2 (부드러운 선율)", src: "assets/music/희망찬_새벽의_오르간과_백파이프_부드러운선율.wav", title: "희망찬 새벽의 오르간과 백파이프 (부드러운 선율)" },
      { label: "⛪ Ver.1 (오리지널)", src: "assets/music/희망찬_새벽의_오르간과_백파이프.wav", title: "희망찬 새벽의 오르간과 백파이프 (오리지널)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro (Pipe Organ Drone)]</span>
<span class="chord-name">Dsus2    A/D    G/D    Dsus2</span>

<span class="chord-name">[메인 선율 - Main Theme]</span>
<span class="chord-name">D                 A/C#</span>
여명의 빛이 성당의 스테인드글라스를 물들이고
<span class="chord-name">G                 D</span>
부드러운 백파이프의 선율이 새벽 공기를 가른다
<span class="chord-name">Bm7               F#m7</span>
웅장하면서도 포근한 파이프 오르간의 하모니
<span class="chord-name">G        A        D</span>
키아노스의 새로운 아침을 여는 희망의 찬가

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">G    A    Dsus4    D</span>`,
    lyrics: `[국립음악창작원 독자 SI 엔진 생성 v2]
여명의 빛이 성당의 스테인드글라스를 물들이고
부드러운 백파이프의 선율이 새벽 공기를 가른다.

웅장하면서도 포근한 파이프 오르간의 하모니,
키아노스의 새로운 아침을 여는 희망의 찬가.`,
    poemKo: `여명의 빛이 하늘을 물들이고
부드러운 백파이프의 선율이 새벽 공기를 가른다.

웅장하면서도 포근한 파이프 오르간의 하모니,
키아노스의 새로운 아침을 여는 희망의 찬가.`,
    poemEn: `The light of dawn colors the sky,
While the mellow melody of bagpipes parts the morning air.
A majestic yet tender harmony of the pipe organ—
A hymn of hope opening Kyanos's new morning.`
  },
  {
    id: "pipes",
    genreGroup: "classic_si",
    title: "희망찬 새벽의 오르간과 백파이프 (오리지널)",
    en_title: "DAWN ORGAN & BAGPIPES (ORIGINAL VER.1)",
    credit: "국립음악창작원 독자 SI 생성 v1 | 제1호 자체 합성 음원",
    icon: "⛪",
    cover: "",
    gradient: "linear-gradient(135deg, #b45309, #78350f)",
    duration: "00:20",
    key: "Key of D Major (Bagpipe Drone D)",
    bpm: "95 BPM",
    playStyle: "장엄한 스코틀랜드 행진곡 스트로크 & 드론 주법 (4/4)",
    tracks: [
      { label: "⛪ Ver.1 (오리지널)", src: "assets/music/희망찬_새벽의_오르간과_백파이프.wav", title: "희망찬 새벽의 오르간과 백파이프 (오리지널)" },
      { label: "🎺 Ver.2 (부드러운 선율)", src: "assets/music/희망찬_새벽의_오르간과_백파이프_부드러운선율.wav", title: "희망찬 새벽의 오르간과 백파이프 (부드러운 선율)" }
    ],
    chordsHtml: `<span class="chord-name">[전주 - Intro (Grand Pipe Organ)]</span>
<span class="chord-name">D5    G/D    A/D    D5</span>

<span class="chord-name">[메인 선율 - Main Theme]</span>
<span class="chord-name">D                 G</span>
스코틀랜드 고원의 힘찬 기상을 닮은 백파이프
<span class="chord-name">A                 D</span>
장엄한 파이프 오르간이 대지를 울린다
<span class="chord-name">Bm                G</span>
어둠을 뚫고 솟아오르는 희망찬 새벽의 서곡
<span class="chord-name">A        G        D</span>
국립음악창작원 독자 SI 엔진 제1호 공식 음원

<span class="chord-name">[후주 - Outro]</span>
<span class="chord-name">G    A    D</span>`,
    lyrics: `[국립음악창작원 독자 SI 엔진 생성 v1]
스코틀랜드 고원의 힘찬 기상을 닮은 백파이프,
장엄한 파이프 오르간이 대지를 울린다.

어둠을 뚫고 솟아오르는 희망찬 새벽의 서곡,
국립음악창작원 독자 SI 엔진 제1호 공식 음원.`,
    poemKo: `스코틀랜드 고원의 힘찬 기상을 닮은 백파이프,
장엄한 파이프 오르간이 대지를 울린다.

어둠을 뚫고 솟아오르는 희망찬 새벽의 서곡.`,
    poemEn: `Bagpipes echoing the bold spirit of the Scottish highlands,
A solemn pipe organ resonates across the earth—
An overture of a hopeful dawn breaking through the dark.`
  }
];
