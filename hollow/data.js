/* HOLLOW — story data. All people, brands and events are fictional. */
window.HOLLOW_DATA = (function () {
  const NOW = "2026-11-27T21:30";

  /* ───────────── Accounts ───────────── */
  const accounts = {
    "harin.jung": { name: "정하린", av: "a_harin", verified: true, followers: 382104, following: 214,
      bio: "🌙 하루를 기록하는 사람\n뷰티 · 데일리 | 모카 집사 🐈\n📩 협업 문의 @bridge.mgmt", joined: "2019.03",
      observe: [
        { t: "팔로워 38만. 8월부터 VELA 광고 게시물이 늘었다.", },
        { t: "마지막 진짜 게시물은 11월 17일 밤 모카 사진. 그 뒤의 글은 말투가 다르다.", clue: "c_tone" },
      ] },
    "yuna.oh": { name: "오유나", av: "a_yuna", verified: true, followers: 524880, following: 310, npc: "yuna",
      bio: "웃는 게 제일 예뻐 :)\nVELA ambassador 🤍\n📩 @bridge.mgmt", joined: "2018.11",
      observe: [
        { t: "하린의 20년지기 친구. 같은 소속사(브릿지앤).", },
        { t: "11월 16일, VELA 전속 앰버서더 발표. 하린이 사라지기 이틀 전이다.", },
      ] },
    "doyun.kang": { name: "강도윤", av: "a_doyun", followers: 2140, following: 388, npc: "doyun",
      bio: "BRIDGE& 매니지먼트 실장\n아티스트를 빛나게 ✨", joined: "2017.06",
      observe: [
        { t: "하린과 유나의 매니저. 브릿지앤 실장.", },
        { t: "9월에 휴대폰을 갤럭시 S25로 바꿨다는 게시물이 있다.", clue: "c_galaxy_doyun" },
        { t: "하린이 사라진 다음 날(11/19) 골프 사진을 올렸다.", clue: "c_golf" },
      ] },
    "bridge.mgmt": { name: "브릿지앤 BRIDGE&", av: "a_bridge", followers: 8912, following: 41,
      bio: "인플루언서 매니지먼트 · 바이럴 마케팅 솔루션\n리뷰 · 댓글 · 여론 관리 패키지 상담\n📍 서울 강남구 논현동", joined: "2016.02",
      observe: [
        { t: "사무실 위치: 서울 강남구 논현동.", clue: "c_bridge_viral" },
        { t: "'리뷰 · 댓글 · 여론 관리 패키지'를 판매한다. 매니지먼트 회사가 왜 댓글을 관리할까.", clue: "c_bridge_viral" },
      ] },
    "junhyuk_p": { name: "박준혁", av: "a_junhyuk", followers: 312, following: 97, npc: "junhyuk",
      bio: "하린님 응원 계정 🌙\n평범한 직장인 | 사진 찍는 거 좋아함", joined: "2020.01",
      observe: [
        { t: "하린의 열성 팬. 팬 계정치고는 사진이 지나치게 많다.", },
        { t: "11월 17~19일 부산 출장 게시물이 있다.", clue: "c_junhyuk_alibi" },
      ] },
    "jihoon.seo": { name: "서지훈", av: "a_jihoon", verified: true, followers: 18300, following: 120, npc: "jihoon",
      bio: "VELA Founder & CEO\nSkin is a promise.", joined: "2015.09",
      observe: [{ t: "VELA 창업자이자 대표. '우리는 숫자로 증명합니다'라는 글이 눈에 띈다." }] },
    "vela.official": { name: "VELA", av: "a_vela", verified: true, followers: 211040, following: 18,
      bio: "피부를 위한 약속, VELA\n리페어 크림 누적 판매 100만 개 돌파 🤍", joined: "2015.10",
      observe: [{ t: "공식 브랜드 계정. 리페어 크림이 주력 상품." }] },
    "minji.skin": { name: "이민지", av: "a_minji", followers: 1024, following: 210, npc: "minji",
      bio: "천천히 회복 중", joined: "2021.04",
      observe: [
        { t: "팔로워가 몇 달 사이 크게 줄었다고 한다. 9월 게시물이 통째로 사라졌다.", },
        { t: "'그때 일은 말할 수 없게 됐다'는 글. 누가 말하지 못하게 했을까.", clue: "c_minji_nda" },
      ] },
    "moonless_0412": { name: "🌑", av: "a_moonless", followers: 3, following: 6, npc: "moonless",
      bio: "", joined: "2026.10.02",
      observe: [
        { t: "2026년 10월 2일 생성. 게시물 1개, 팔로워 3명.", },
        { t: "팔로잉 6: skin_honest_99, glowdiary.kim, daily_beauty_log, harin.jung, yuna.oh, bridge.mgmt", clue: "c_review_farm" },
        { t: "모든 댓글이 '~에여'로 끝난다.", clue: "c_eyo" },
      ] },
    "skin_honest_99": { name: "솔직후기", av: "a_skinhonest", followers: 64, following: 4, npc: "farm",
      bio: "내돈내산 솔직 리뷰에여 🙏", joined: "2026.07.14",
      observe: [
        { t: "가입일 2026.07.14. 게시물은 전부 VELA 칭찬.", clue: "c_review_farm" },
        { t: "팔로잉 4: glowdiary.kim, daily_beauty_log, moonless_0412, vela.official", clue: "c_review_farm" },
        { t: "'인생템이에여', '촉촉해여'. 이 말투, 어디서 봤다.", clue: "c_eyo" },
      ] },
    "glowdiary.kim": { name: "글로우다이어리", av: "a_glowdiary", followers: 58, following: 4, npc: "farm",
      bio: "피부 일기 쓰는 중이에여", joined: "2026.07.14",
      observe: [
        { t: "가입일 2026.07.14. skin_honest_99와 같은 날.", clue: "c_review_farm" },
        { t: "프로필 사진이 스톡 사진 같다. 실제 인물 사진이 하나도 없다." },
      ] },
    "daily_beauty_log": { name: "데일리뷰티", av: "a_dailybeauty", followers: 71, following: 4, npc: "farm",
      bio: "매일매일 뷰티 기록이에여 ✨", joined: "2026.07.14",
      observe: [
        { t: "가입일 2026.07.14. 세 계정이 같은 날 만들어졌다.", clue: "c_review_farm" },
        { t: "게시물 업로드 시각이 늘 평일 오전 10시~오후 6시. 출퇴근하는 '후기'다." },
      ] },
    "chae.lab": { name: "윤채원", av: "a_chaewon", private: true, followers: 41, following: 12, npc: "chaewon",
      bio: "—", joined: "2026.09.11",
      observe: [
        { t: "비공개 계정. 9월 11일 생성.", },
        { t: "이니셜 C.W. — 하린의 노트에 적혀 있던 그 이니셜?", clue: "c_cw" },
      ] },
    "gyodong.dabang": { name: "교동다방", av: "a_gyodong", followers: 1388, following: 52, npc: "dabang",
      bio: "강화 교동도 대룡시장 골목 ☕ 40년째 같은 자리\n쌍화차 · 커피 · 손님 고양이 환영 🐈", joined: "2020.05",
      observe: [{ t: "강화군 교동도의 오래된 다방. 주인 할머니가 직접 운영하는 계정." }] },
    "dailyissue.news": { name: "데일리이슈", av: "a_news", verified: true, followers: 893000, following: 2, npc: "generic",
      bio: "가장 빠른 이슈 · 제보 dailyissue@news", joined: "2014.01",
      observe: [{ t: "연예·이슈 매체. 클릭 유도 제목으로 유명하다." }] },
    "gossip.room": { name: "익명 가십룸", av: "a_gossip", followers: 152000, following: 0, npc: "generic",
      bio: "제보 DM 환영 · 사실 여부 책임 X", joined: "2022.08",
      observe: [{ t: "출처 불명 루머 계정. 신뢰도는 낮다." }] },
    "hyunwoo.film": { name: "김현우", av: "a_hyunwoo", followers: 9120, following: 801, npc: "hyunwoo",
      bio: "film photographer 📷\n사람을 오래 보는 사진", joined: "2017.03",
      observe: [{ t: "하린의 오랜 친구이자 사진작가. 하린의 친한 친구 목록에 있다." }] },
    "mikyung.han": { name: "한미경", av: "a_mikyung", followers: 38, following: 5,
      bio: "하린이 엄마 🌸", joined: "2021.12",
      observe: [{ t: "의뢰인. 하린의 어머니. 꽃 사진이 대부분이다." }] },
    "h.r.n_backup": { name: "h", av: "a_backup", private: true, locked: "moka0817", followers: 0, following: 1, npc: "harin", ch: 1,
      bio: "", joined: "2026.11.19",
      observe: [
        { t: "2026년 11월 19일 생성. 하린이 사라진 다음 날이다.", clue: "c_close_friend" },
        { t: "팔로잉 1: harin.jung", },
      ] },
  };

  /* ───────────── Posts ─────────────
     img: image id | text: text-card post | ch: chapter it appears | meta: photo metadata */
  const posts = {
    /* harin */
    hr_rest: { u: "harin.jung", img: "p_moon", at: "2026-11-18T03:12", likes: 41203,
      cap: "잠시 쉬어갈게요 🌙\n걱정하지 마세요. 조금 지쳤을 뿐이에요.",
      meta: { taken: "2025.06.14 22:47", camera: "iPhone 13 (원본 촬영 기기)", up: "Galaxy S25 · 서울 강남구", place: "—" },
      observe: [
        { t: "업로드 기기: Galaxy S25. 하린은 아이폰을 쓴다.", clue: "c_device" },
        { t: "사진 촬영일 2025.06.14. 1년도 더 된 사진을 '지금' 올렸다.", clue: "c_recycled" },
        { t: "'~했어요'체 존댓말 캡션. 하린의 다른 글은 거의 반말이다.", clue: "c_tone" },
        { t: "댓글이 2천 개 넘게 달렸다. 대부분 걱정하는 팬들.", },
      ],
      cm: [
        { u: "yuna.oh", at: "2026-11-18T09:02", t: "하린아 이 사진… 작년에 우리 제주 갔을 때 내가 찍은 거잖아. 왜 이걸 지금 올려? 전화 좀 받아", clue: "c_recycled" },
        { u: "moonless_0412", at: "2026-11-18T03:13", t: "잘 생각했어에여 🌑", clue: "c_moon_comments" },
        { u: "junhyuk_p", at: "2026-11-18T03:40", t: "하린님 푹 쉬고 오세요!! 언제까지나 기다릴게요 🌙" },
        { u: "gossip.room", at: "2026-11-20T13:11", t: "이거 본인이 쓴 거 아니라는 얘기 돌던데ㅋㅋ" },
        { u: "lov_harin", at: "2026-11-18T07:21", t: "언니 아프지 마세요ㅠㅠ" },
        { u: "seul.0302", at: "2026-11-18T08:45", t: "갑자기..? 무슨 일 있는 거 아니죠" },
        { u: "beauty_jin", at: "2026-11-19T11:02", t: "캡션 말투가 평소랑 너무 다른데 나만 느낌?" },
      ] },
    hr_moka: { u: "harin.jung", img: "p_moka_bed", at: "2026-11-17T22:14", likes: 28770,
      cap: "오늘은 일찍 잘게. 모카가 먼저 잠듦 🐈",
      meta: { taken: "2026.11.17 22:09", camera: "iPhone 15", up: "iPhone 15 · 서울 마포구", place: "—" },
      observe: [
        { t: "업로드 기기 iPhone 15 · 마포구. 이게 하린이 직접 올린 마지막 게시물이다.", clue: "c_last_real" },
        { t: "침대 옆에 반쯤 싼 여행 가방이 보인다.", clue: "c_bag" },
      ],
      cm: [
        { u: "yuna.oh", at: "2026-11-17T22:20", t: "모카 배 만지고 싶다 🥺" },
        { u: "moonless_0412", at: "2026-11-17T22:31", t: "푹 자둬에여. 내일은 모르니까 🌑", clue: "c_moon_comments" },
        { u: "catlover.jj", at: "2026-11-17T22:40", t: "모카 너무 귀여워요ㅠㅠ" },
        { u: "hyunwoo.film", at: "2026-11-17T23:02", t: "짐 싸는 중이네? ㅎ" },
      ] },
    hr_note: { u: "harin.jung", img: "p_cafe_note", at: "2026-11-14T15:30", likes: 19032,
      cap: "생각 정리 중 ☕ 가끔은 숫자 하나가 모든 걸 바꾸기도 해",
      meta: { taken: "2026.11.14 15:12", camera: "iPhone 15", up: "iPhone 15 · 서울 마포구 합정동", place: "합정동" },
      observe: [
        { t: "노트에 크게 '7%'라고 적고 동그라미를 쳤다.", clue: "c_notebook" },
        { t: "노트 구석에 이니셜 'C.W.'와 '11/13 합정'이라는 메모.", clue: "c_cw" },
        { t: "라떼 아트가 하트 모양이다. 사건과는 관계없어 보인다." },
      ],
      cm: [
        { u: "hyunwoo.film", at: "2026-11-14T16:00", t: "무슨 숫자? ㅋㅋ", rep: [{ u: "harin.jung", at: "2026-11-14T16:30", t: "나중에 말해줄게. 진짜로." }] },
        { u: "moonless_0412", at: "2026-11-14T16:02", t: "숫자 공부 열심히 하네에여 🌑", clue: "c_moon_comments" },
        { u: "seul.0302", at: "2026-11-14T17:10", t: "합정 어디 카페예요??" },
      ] },
    hr_popup: { u: "harin.jung", img: "p_popup", at: "2026-11-10T19:05", likes: 33412, tags: ["광고", "VELA"],
      cap: "#광고 VELA 성수 팝업 다녀왔어요. 많이 와주셔서 감사해요!",
      meta: { taken: "2026.11.10 14:20", camera: "iPhone 15", up: "iPhone 15 · 서울 성동구", place: "성수동 VELA 팝업" },
      observe: [
        { t: "웃고 있지만 눈이 웃지 않는다. 행사 직후 올린 사진치고 캡션이 짧다." },
        { t: "준혁이 '뒤에서 무슨 일 있으셨냐'는 댓글을 달았다.", },
      ],
      cm: [
        { u: "junhyuk_p", at: "2026-11-10T19:20", t: "오늘 현장에서 봤어요!! 근데 뒤쪽에서 무슨 일 있으셨어요? 표정이 안 좋아 보이셨는데…" },
        { u: "doyun.kang", at: "2026-11-10T19:30", t: "수고했다 하린아 👏" },
        { u: "vela.official", at: "2026-11-10T19:41", t: "함께해주셔서 감사합니다 하린님 🤍" },
        { u: "skin_honest_99", at: "2026-11-10T19:44", t: "팝업 저도 갔어여!! VELA 진짜 최고에여", clue: "c_eyo" },
      ] },
    hr_mirror: { u: "harin.jung", img: "p_mirror", at: "2026-11-02T12:00", likes: 25110,
      cap: "가을 끝자락 코디 🍂 트렌치는 역시 베이지",
      meta: { taken: "2026.11.02 11:40", camera: "iPhone 15", up: "iPhone 15 · 서울 마포구", place: "—" },
      observe: [{ t: "평범한 코디 사진. 특별한 점은 없어 보인다." }],
      cm: [
        { u: "yuna.oh", at: "2026-11-02T12:10", t: "트렌치 어디 거야 내놔" },
        { u: "moonless_0412", at: "2026-11-02T12:13", t: "예쁘다에여. 계속 예쁘게만 있어여 🌑", clue: "c_moon_comments" },
      ] },
    hr_river: { u: "harin.jung", img: "p_hanriver", at: "2026-10-28T23:51", likes: 30551,
      cap: "가끔은 진짜를 말하는 게 무서워",
      meta: { taken: "2026.10.28 23:30", camera: "iPhone 15", up: "iPhone 15 · 서울 마포구", place: "망원한강공원" },
      observe: [
        { t: "늦은 밤 혼자 한강. '진짜를 말하는 게 무섭다'.", clue: "c_fear" },
      ],
      cm: [
        { u: "yuna.oh", at: "2026-10-29T00:03", t: "무슨 일 있어? 연락해." },
        { u: "moonless_0412", at: "2026-10-29T00:05", t: "그럼 말하지 마에여 🌑", clue: "c_moon_comments" },
        { u: "minji.skin", at: "2026-10-29T01:20", t: "응원해요." },
        { u: "lov_harin", at: "2026-10-29T08:00", t: "언니 무슨 일이에요ㅠ" },
      ] },
    hr_seongsu: { u: "harin.jung", img: "p_seongsu", at: "2026-10-12T16:20", likes: 22014,
      cap: "새로 산 버킷햇 + 달 핀 🌙 한정판이라 이 조합은 세상에 나만 있음ㅎ",
      meta: { taken: "2026.10.12 15:55", camera: "iPhone 15", up: "iPhone 15 · 서울 성동구", place: "성수동" },
      observe: [
        { t: "베이지 버킷햇에 작은 은색 달 핀. '세상에 나만 있는' 조합.", clue: "c_hat" },
      ],
      cm: [{ u: "seul.0302", at: "2026-10-12T16:40", t: "핀 어디서 사요?? 품절이던데ㅠ" }] },
    hr_friends: { u: "harin.jung", img: "p_friends", at: "2026-09-30T18:00", likes: 40220,
      cap: "내 20년지기 @yuna.oh 🤍 너 없었으면 어쩔 뻔",
      meta: { taken: "2026.09.28 16:10", camera: "iPhone 15", up: "iPhone 15 · 서울 마포구", place: "여의도 한강공원" },
      observe: [{ t: "두 사람 사이가 아직 좋았던 때. 9월 말이다." }],
      cm: [{ u: "yuna.oh", at: "2026-09-30T18:05", t: "울 애기 🤍 평생 가자" }] },
    hr_cream: { u: "harin.jung", img: "p_cream", at: "2026-08-21T20:00", likes: 37802, tags: ["광고", "VELA", "리페어크림"],
      cap: "#광고 VELA 리페어 크림 한 달 후기 🤍\n속건조가 확실히 줄었어요. 민감한 분들도 써보세요!",
      meta: { taken: "2026.08.20 10:02", camera: "iPhone 15", up: "iPhone 15 · 서울 마포구", place: "—" },
      observe: [
        { t: "VELA 광고 게시물. 댓글창에 '~에여' 칭찬 댓글이 유난히 많다.", clue: "c_eyo" },
        { t: "9월 3일, 이민지라는 사람이 '화상을 입었다'는 댓글을 남겼다.", clue: "c_minji_comment" },
      ],
      cm: [
        { u: "minji.skin", at: "2026-09-03T02:14", t: "저 이거 쓰고 얼굴에 화상 입었어요. 병원에서 성분 때문일 수 있대요. 하린님 광고 보고 샀어요… 제발 광고 내려주세요", clue: "c_minji_comment" },
        { u: "skin_honest_99", at: "2026-09-03T10:01", t: "저도 인생템이에여!! 진짜 촉촉해여", clue: "c_eyo" },
        { u: "glowdiary.kim", at: "2026-09-03T10:03", t: "하린님 믿고 샀어여 최고에여 🤍", clue: "c_eyo" },
        { u: "daily_beauty_log", at: "2026-09-03T10:04", t: "재구매 각이에여 ✨ 부작용 같은 거 하나도 없어여", clue: "c_eyo" },
        { u: "lov_harin", at: "2026-08-21T20:30", t: "언니 피부 진짜 좋아졌다" },
      ] },
    hr_shelf: { u: "harin.jung", img: "p_shelf", at: "2026-07-20T09:00", likes: 21004,
      cap: "요즘 아침 루틴. 많이 바르는 것보다 잘 고르는 게 중요해",
      meta: { taken: "2026.07.20 08:41", camera: "iPhone 15", up: "iPhone 15 · 서울 마포구", place: "—" },
      observe: [{ t: "VELA 제품이 아직 없다. 광고 계약 전의 선반." }], cm: [{ u: "yuna.oh", at: "2026-07-20T09:30", t: "선반 정리 실화냐" }] },
    hr_film: { u: "harin.jung", img: "p_film", at: "2025-09-14T19:00", likes: 30111,
      cap: "@hyunwoo.film 이 찍어준 필름 사진. 이때 진짜 많이 웃었다",
      meta: { taken: "필름 스캔", camera: "Pentax MX (필름)", up: "iPhone 13 · 서울 마포구", place: "—" },
      observe: [{ t: "현우와 하린은 오래된 친구 사이로 보인다." }], cm: [{ u: "hyunwoo.film", at: "2025-09-14T19:10", t: "모델이 좋았지" }] },
    hr_memorial: { u: "harin.jung", img: "p_memorial", at: "2024-08-17T21:00", likes: 18320,
      cap: "할머니 생신. 올해는 케이크 대신 국화. 보고 싶어요.",
      meta: { taken: "2024.08.17 20:31", camera: "iPhone 13", up: "iPhone 13 · 서울 마포구", place: "—" },
      observe: [
        { t: "할머니의 생신은 8월 17일.", clue: "c_grandma_bday" },
        { t: "액자 속 할머니 뒤로 파란 대문이 보인다.", clue: "c_gate" },
      ],
      cm: [{ u: "mikyung.han", at: "2024-08-17T21:30", t: "엄마도 보고 싶다. 우리 딸 고마워." }] },
    hr_gate: { u: "harin.jung", img: "p_gate", at: "2023-10-21T15:00", likes: 15220,
      cap: "할머니 집 마당 🍂 교동도. 여긴 시간이 멈춘 것 같아.\n파란 대문은 할아버지가 직접 칠하신 거래",
      meta: { taken: "2023.10.21 13:02", camera: "iPhone 13", up: "iPhone 13 · 인천 강화군 교동면", place: "인천 강화군 교동면" },
      observe: [
        { t: "할머니 집은 강화 교동도. 빛바랜 파란 대문과 감나무.", clue: "c_gate" },
        { t: "'여긴 시간이 멈춘 것 같다' — 하린에게 특별한 장소다." },
      ],
      cm: [{ u: "yuna.oh", at: "2023-10-21T15:20", t: "여기 너무 좋다… 나도 데려가" }, { u: "mikyung.han", at: "2023-10-21T16:00", t: "엄마 어릴 때 그대로네" }] },
    hr_kitten: { u: "harin.jung", img: "p_kitten", at: "2022-05-03T12:00", likes: 12007,
      cap: "우리집 막내 입양했어요 🐈 이름은 모카!",
      meta: { taken: "2022.05.03 11:20", camera: "iPhone 12", up: "iPhone 12 · 서울 마포구", place: "—" },
      observe: [{ t: "고양이 이름은 모카. 영문으로는 아마 moka.", clue: "c_moka_name" }],
      cm: [{ u: "yuna.oh", at: "2022-05-03T12:10", t: "세상에 너무 작아" }] },
    /* archived */
    hr_arch: { u: "harin.jung", img: "p_drawing", at: "2026-11-16T00:40", likes: 0, archived: true,
      cap: "어릴 때 그린 그림. 할머니, 파란 대문, 그리고 고양이. 거기 가면 다 괜찮아질 것 같아.",
      meta: { taken: "2026.11.16 00:35", camera: "iPhone 15", up: "iPhone 15 · 서울 마포구", place: "—" },
      observe: [{ t: "올리자마자 보관 처리한 게시물. '거기 가면 다 괜찮아질 것 같아'.", clue: "c_archive_drawing" }], cm: [] },

    /* yuna */
    yn_vela: { u: "yuna.oh", img: "p_yuna_vela", at: "2026-11-16T12:00", likes: 61230, tags: ["광고", "VELA"],
      cap: "#광고 VELA 전속 앰버서더가 되었어요 🤍 피부를 위한 약속, 함께할게요",
      meta: { taken: "2026.11.03", camera: "스튜디오 촬영본", up: "iPhone 16 · 서울 강남구", place: "—" },
      observe: [{ t: "하린이 VELA와 갈등하던 시기에 유나가 VELA 전속이 됐다.", clue: "c_yuna_ambassador" }],
      cm: [
        { u: "harin.jung", at: "2026-11-16T12:40", t: "축하해.", clue: "c_yuna_ambassador" },
        { u: "skin_honest_99", at: "2026-11-16T12:05", t: "유나님도 인생템이에여!!", clue: "c_eyo" },
        { u: "gossip.room", at: "2026-11-16T14:00", t: "하린 댓글 온도 무엇ㅋㅋ 둘이 틀어졌다던데" },
      ] },
    yn_worry: { u: "yuna.oh", img: "p_two_cups", at: "2026-11-22T23:10", likes: 88012, ch: 2,
      cap: "하린아. 보고 있으면 연락 줘. 아무 말 안 해도 돼. 그냥 살아있다고만.",
      meta: { taken: "2026.11.22", camera: "iPhone 16", up: "iPhone 16 · 서울 마포구", place: "—" },
      observe: [{ t: "유나는 진심으로 걱정하고 있는 것 같다. 커피 두 잔 중 하나는 손도 대지 않았다." }],
      cm: [{ u: "doyun.kang", at: "2026-11-22T23:30", t: "유나야 회사랑 먼저 상의하고 올리자", clue: "c_doyun_control" }, { u: "lov_harin", at: "2026-11-23T00:10", t: "ㅠㅠㅠ 하린언니 제발" }] },
    yn_cafe: { u: "yuna.oh", img: "p_yuna_cafe", at: "2026-10-05T14:00", likes: 45001,
      cap: "아아 수혈 중", meta: { taken: "2026.10.05", camera: "iPhone 16", up: "iPhone 16 · 서울 성동구", place: "성수동" },
      observe: [{ t: "평범한 일상 사진." }], cm: [{ u: "harin.jung", at: "2026-10-05T14:20", t: "나도 사줘" }] },
    yn_jeju: { u: "yuna.oh", img: "p_moon", at: "2025-06-15T10:00", likes: 52011,
      cap: "제주의 밤 🌕 하린이랑. 이 사진은 내 인생샷 (내가 찍음)",
      meta: { taken: "2025.06.14 22:47", camera: "iPhone 13", up: "iPhone 13 · 제주시", place: "제주 애월" },
      observe: [{ t: "'잠시 쉬어갈게요' 게시물과 똑같은 사진. 촬영 시각까지 같다.", clue: "c_recycled" }],
      cm: [{ u: "harin.jung", at: "2025-06-15T10:20", t: "사진 나한테도 보내줘!!" }] },

    /* doyun & bridge */
    dy_phone: { u: "doyun.kang", img: "p_phone_box", at: "2026-09-05T18:30", likes: 211,
      cap: "폰 바꿨습니다. 갤럭시 S25 ✌️ 업무폰 겸용이라 연락처 그대로!",
      meta: { taken: "2026.09.05", camera: "Galaxy S25", up: "Galaxy S25 · 서울 강남구 논현동", place: "—" },
      observe: [{ t: "강도윤의 폰은 갤럭시 S25. 업로드 위치 강남구 논현동.", clue: "c_galaxy_doyun" }],
      cm: [{ u: "yuna.oh", at: "2026-09-05T19:00", t: "실장님 드디어 폴더폰 탈출" }] },
    dy_dinner: { u: "doyun.kang", img: "p_team_dinner", at: "2026-10-20T22:00", likes: 340, tags: ["브릿지앤"],
      cap: "바이럴팀 회식 🔥 올해 매출 200% 달성! 우리 팀 최고 #브릿지앤",
      meta: { taken: "2026.10.20", camera: "Galaxy S25", up: "Galaxy S25 · 서울 강남구 논현동", place: "논현동" },
      observe: [
        { t: "'바이럴팀' 매출 200%. 매니저 회사에 바이럴팀이 있다.", clue: "c_bridge_viral" },
        { t: "회식 사진 속 한 명이 모니터 앞에서 휴대폰 여러 대를 들고 찍혔다.", clue: "c_phones" },
      ],
      cm: [{ u: "bridge.mgmt", at: "2026-10-20T22:20", t: "실장님 감사합니다 🙇" }] },
    dy_golf: { u: "doyun.kang", img: "p_golf", at: "2026-11-19T18:00", likes: 98,
      cap: "머리 식히기 ⛳",
      meta: { taken: "2026.11.19", camera: "Galaxy S25", up: "Galaxy S25 · 경기 용인시", place: "—" },
      observe: [{ t: "담당 아티스트가 사라진 다음 날 골프장.", clue: "c_golf" }],
      cm: [{ u: "gossip.room", at: "2026-11-20T09:00", t: "하린 실종됐는데 매니저는 골프 치네ㅋㅋㅋ" }] },
    dy_wait: { u: "doyun.kang", text: "하린이가 하루빨리 건강하게 돌아오길 바랍니다.\n회사는 하린이의 휴식을 존중하며, 근거 없는 추측과 루머에는 법적으로 대응할 예정입니다.\n하린아, 어디 있든 연락만 줘.", at: "2026-11-25T10:00", likes: 1203, ch: 3,
      observe: [
        { t: "'휴식을 존중한다'면서 '어디 있든 연락 달라'. 위치를 찾고 있다.", clue: "c_doyun_searching" },
      ],
      cm: [{ u: "beauty_jin", at: "2026-11-25T10:20", t: "회사가 쉬는 거라며요? 근데 왜 연락이 안 돼요?" }, { u: "moonless_0412", at: "2026-11-25T10:21", t: "다들 기다리고 있어에여 🌑" }] },
    br_pack: { u: "bridge.mgmt", img: "p_team_dinner", at: "2026-06-01T10:00", likes: 120,
      cap: "📢 브릿지앤 바이럴 솔루션\n✔ 체험단 리뷰 ✔ 댓글 여론 관리 ✔ 부정 이슈 클린업\n상담 DM",
      meta: { taken: "—", camera: "—", up: "PC · 서울 강남구 논현동", place: "논현동" },
      observe: [{ t: "'부정 이슈 클린업' 서비스. 나쁜 후기를 지워준다는 뜻이다.", clue: "c_bridge_viral" }], cm: [] },

    /* junhyuk */
    jh_popup: { u: "junhyuk_p", img: "p_popup_crowd", at: "2026-11-10T21:00", likes: 41,
      cap: "하린님 팝업 직관!! 사람 너무 많아서 멀리서만 찍었다ㅠ",
      meta: { taken: "2026.11.10 14:52", camera: "Galaxy S23", up: "Galaxy S23 · 서울 성동구", place: "성수동" },
      observe: [
        { t: "배경 오른쪽, 직원 출입문 근처에서 남색 정장 남자와 긴 머리 여자가 다투는 듯하다. 너무 흐릿하다.", clue: "c_popup_blur" },
      ],
      cm: [{ u: "lov_harin", at: "2026-11-10T21:30", t: "와 부럽다ㅠ" }] },
    jh_busan: { u: "junhyuk_p", img: "p_busan", at: "2026-11-18T22:00", likes: 12,
      cap: "부산 출장 2일차. 하린님 새벽 게시물 보고 하루 종일 걱정됨…",
      meta: { taken: "2026.11.18 21:40", camera: "Galaxy S23", up: "Galaxy S23 · 부산 해운대구", place: "해운대" },
      observe: [{ t: "11월 17일~19일 부산 출장. 사건 당일 서울에 없었다.", clue: "c_junhyuk_alibi" }], cm: [] },
    jh_merch: { u: "junhyuk_p", img: "p_merch", at: "2026-10-01T20:00", likes: 30,
      cap: "덕질 바인더 3권째 완성 🌙 하린님 데뷔부터 지금까지",
      meta: { taken: "2026.10.01", camera: "Galaxy S23", up: "Galaxy S23 · 서울 관악구", place: "—" },
      observe: [{ t: "조금 섬뜩할 정도의 수집. 하지만 전부 공개 행사 사진이다." }], cm: [] },

    /* VELA */
    js_lab: { u: "jihoon.seo", img: "p_ceo_lab", at: "2026-06-10T09:00", likes: 812,
      cap: "VELA 연구소. 우리는 숫자로 증명합니다. 리페어 크림 출시 D-30",
      meta: { taken: "2026.06.10", camera: "iPhone 16 Pro", up: "iPhone 16 Pro · 경기 성남시", place: "VELA 연구소" },
      observe: [{ t: "'숫자로 증명한다'. 그렇다면 7%라는 숫자는?", clue: "c_numbers" }], cm: [] },
    js_award: { u: "jihoon.seo", img: "p_award", at: "2026-10-15T21:00", likes: 1530,
      cap: "올해의 뷰티 브랜드상. 고객님들의 믿음 덕분입니다.",
      meta: { taken: "2026.10.15", camera: "—", up: "iPhone 16 Pro · 서울 중구", place: "—" },
      observe: [{ t: "수상 소감. 특별한 단서는 없다." }], cm: [{ u: "doyun.kang", at: "2026-10-15T21:20", t: "대표님 축하드립니다! 앞으로도 함께하겠습니다 🙏", clue: "c_doyun_vela" }] },
    vo_ad: { u: "vela.official", img: "p_vela_ad", at: "2026-08-01T10:00", likes: 9021, tags: ["리페어크림"],
      cap: "VELA 리페어 크림. 무너진 장벽을 다시 세우는 약속.",
      meta: { taken: "—", camera: "광고 촬영본", up: "PC · 서울 강남구", place: "—" }, observe: [{ t: "출시 광고." }],
      cm: [{ u: "daily_beauty_log", at: "2026-08-01T10:02", t: "벌써 기대돼여 ✨", clue: "c_eyo" }] },
    vo_models: { u: "vela.official", img: "p_vela_models", at: "2026-09-12T10:00", likes: 7020,
      cap: "누적 판매 50만 개 돌파. 감사합니다 🤍",
      meta: { taken: "—", camera: "광고 촬영본", up: "PC · 서울 강남구", place: "—" }, observe: [{ t: "9월 중순. 민지의 게시물이 지워진 직후다." }], cm: [] },
    vo_notice: { u: "vela.official", text: "고객님들께 알립니다.\n최근 온라인상에 VELA 리페어 크림의 안전성에 대한 근거 없는 루머가 유포되고 있습니다. VELA의 모든 제품은 엄격한 기준을 통과했습니다. 허위 사실 유포에 대해서는 법적으로 강력히 대응하겠습니다.", at: "2026-11-25T18:00", likes: 3011, ch: 3,
      observe: [{ t: "아무도 공개적으로 말하지 않았는데 '루머'에 대응한다. 무언가 새어나갈까 두려운 것이다.", clue: "c_vela_panic" }],
      cm: [{ u: "skin_honest_99", at: "2026-11-25T18:01", t: "VELA 믿어여!!", clue: "c_eyo" }, { u: "glowdiary.kim", at: "2026-11-25T18:01", t: "루머 퍼뜨리는 사람들 다 고소하세여", clue: "c_eyo" }] },

    /* minji */
    mj_now: { u: "minji.skin", img: "p_minji_now", at: "2026-11-01T20:00", likes: 88,
      cap: "아직 치료 중. 그때 일은 말할 수 없게 됐지만, 그래도 조금씩 괜찮아지는 중.",
      meta: { taken: "2026.11.01", camera: "iPhone 14", up: "iPhone 14 · 서울 노원구", place: "피부과" },
      observe: [{ t: "'말할 수 없게 됐다' — 비밀유지 계약을 맺은 것 같다.", clue: "c_minji_nda" }],
      cm: [{ u: "harin.jung", at: "2026-11-01T21:00", t: "꼭 나으실 거예요." }] },

    /* moonless & farm */
    ml_1: { u: "moonless_0412", img: "p_moonless", at: "2026-10-02T23:40", likes: 3,
      cap: "🌑",
      meta: { taken: "2026.10.02 23:38", camera: "Galaxy A35", up: "Galaxy A35 · 서울 강남구 논현동", place: "서울 강남구 논현동" },
      observe: [
        { t: "위치 태그: 서울 강남구 논현동. 브릿지앤 사무실이 있는 동네.", clue: "c_nonhyeon" },
        { t: "밤 11시 38분, 사무실 안에서 창밖을 찍었다. 유리에 모니터 여러 대가 비친다.", clue: "c_nonhyeon" },
      ],
      cm: [{ u: "skin_honest_99", at: "2026-10-02T23:41", t: "🌑🌑", clue: "c_review_farm" }] },
    rv_1: { u: "skin_honest_99", img: "p_review1", at: "2026-08-22T10:30", likes: 22, tags: ["VELA", "광고아님"],
      cap: "VELA 리페어 크림 진짜 인생템이에여!! 피부가 달라졌어여 #광고아님",
      meta: { taken: "—", camera: "Galaxy A35", up: "Galaxy A35 · 서울 강남구 논현동", place: "—" },
      observe: [
        { t: "업로드 위치가 강남구 논현동. moonless와 같은 기종(Galaxy A35).", clue: "c_nonhyeon" },
        { t: "'#광고아님'. 그런데 하린의 광고 다음 날 오전 10시 반에 올라왔다.", clue: "c_review_farm" },
      ], cm: [{ u: "glowdiary.kim", at: "2026-08-22T10:31", t: "저도여!!", clue: "c_review_farm" }] },
    rv_2: { u: "glowdiary.kim", img: "p_review2", at: "2026-08-22T10:33", likes: 18, tags: ["VELA"],
      cap: "아침마다 바르는 중이에여 🤍 민감 피부도 괜찮아여",
      meta: { taken: "—", camera: "Galaxy A35", up: "Galaxy A35 · 서울 강남구 논현동", place: "—" },
      observe: [{ t: "skin_honest_99의 글 3분 뒤 같은 장소, 같은 기종에서 업로드.", clue: "c_review_farm" }], cm: [] },
    rv_3: { u: "daily_beauty_log", img: "p_review3", at: "2026-08-22T10:36", likes: 25, tags: ["VELA"],
      cap: "제형 미쳤어여 ✨ 부작용 걱정 1도 없어여",
      meta: { taken: "—", camera: "Galaxy A35", up: "Galaxy A35 · 서울 강남구 논현동", place: "—" },
      observe: [{ t: "또 3분 뒤. 한 사람이 휴대폰 여러 대로 돌아가며 올린 것 같다.", clue: "c_review_farm" }], cm: [] },

    /* gyodong dabang */
    gd_inside: { u: "gyodong.dabang", img: "p_cafe_inside", at: "2026-11-24T15:10", likes: 63,
      cap: "오랜만에 손녀딸 같은 아가씨 손님이 왔어요 ☕ 고양이도 데리고 왔네. 바다 보러 왔대요. 쌍화차 서비스!",
      meta: { taken: "2026.11.24 14:58", camera: "Galaxy S10", up: "Galaxy S10 · 인천 강화군 교동면", place: "강화 교동도 대룡시장" },
      observe: [
        { t: "창가 손님: 베이지 버킷햇에 작은 은색 달 핀. 얼굴은 휴대폰에 가려 잘 안 보인다.", clue: "c_cafe_hat" },
        { t: "손님 옆에 크림색 고양이가 든 이동장.", clue: "c_cafe_hat" },
        { t: "11월 24일 오후. 강화군에서 하린 계정 로그인이 있었던 날이다.", clue: "c_gangwha_login" },
      ],
      cm: [{ u: "local.kyodong", at: "2026-11-24T16:00", t: "할머니 쌍화차 그리워요" }] },
    gd_sea: { u: "gyodong.dabang", img: "p_cafe_sea", at: "2026-10-02T11:00", likes: 41,
      cap: "가을 바다. 손님 없는 날은 바다 보고 앉아 있어요",
      meta: { taken: "2026.10.02", camera: "Galaxy S10", up: "Galaxy S10 · 인천 강화군 교동면", place: "강화 교동도" }, observe: [{ t: "교동도의 바다와 논. 조용한 섬이다." }], cm: [] },
    gd_tea: { u: "gyodong.dabang", img: "p_tea", at: "2026-11-10T12:00", likes: 52,
      cap: "쌍화차는 노른자 동동. 40년 레시피",
      meta: { taken: "2026.11.10", camera: "Galaxy S10", up: "Galaxy S10 · 인천 강화군 교동면", place: "교동도" }, observe: [{ t: "정겨운 쌍화차. 사건과는 무관하다." }], cm: [] },

    /* news & gossip */
    nw_1: { u: "dailyissue.news", img: "p_news", at: "2026-11-25T08:00", likes: 12044, ch: 2,
      cap: "[단독] 38만 인플루언서 정하린, 9일째 연락 두절… 소속사 '휴식 중일 뿐'\n가족은 실종 신고. 경찰 '본인이 직접 휴식 공지 올려 단순 가출 가능성'",
      meta: { taken: "—", camera: "—", up: "PC", place: "—" },
      observe: [{ t: "경찰은 '본인이 올린 공지'를 근거로 단순 가출로 보고 있다. 그 공지를 누가 올렸는지가 핵심이다." }],
      cm: [
        { u: "beauty_jin", at: "2026-11-25T08:10", t: "그 공지 본인이 쓴 거 아니라는 썰 있음" },
        { u: "moonless_0412", at: "2026-11-25T08:11", t: "쉬고 싶은 사람은 쉬게 둬여 🌑", clue: "c_moon_comments" },
        { u: "seul.0302", at: "2026-11-25T08:30", t: "제발 무사하길" },
      ] },
    gs_1: { u: "gossip.room", img: "p_gossip", at: "2026-11-23T01:00", likes: 30210, ch: 2,
      cap: "제보) 18일 새벽 마포에서 하린 닮은 사람 택시 타는 거 봤다는 사람 있음. 남자랑 같이였다는 말도…? (사실 여부 책임X)",
      meta: { taken: "출처 불명", camera: "—", up: "—", place: "—" },
      observe: [{ t: "후드 쓴 사람이 택시를 타는 흐릿한 사진. 하린이라는 근거는 없다. 루머다." }],
      cm: [{ u: "junhyuk_p", at: "2026-11-23T01:30", t: "확인 안 된 얘기 퍼뜨리지 마세요" }] },

    /* hyunwoo, mikyung */
    hw_film: { u: "hyunwoo.film", img: "p_film", at: "2025-09-14T18:00", likes: 610,
      cap: "하린, 옥상에서. 웃음은 연출이 안 된다",
      meta: { taken: "필름 스캔", camera: "Pentax MX", up: "iPhone 14 · 서울 마포구", place: "—" }, observe: [{ t: "현우는 하린을 오래 알아온 친구다." }], cm: [] },
    mk_flow: { u: "mikyung.han", img: "p_flowers", at: "2026-09-20T15:00", likes: 9,
      cap: "베란다 코스모스가 피었어요", meta: { taken: "—", camera: "Galaxy S21", up: "Galaxy S21 · 경기 고양시", place: "—" }, observe: [{ t: "평범한 꽃 사진." }], cm: [{ u: "harin.jung", at: "2026-09-20T15:30", t: "엄마 꽃 손 금손" }] },
    mk_draw: { u: "mikyung.han", img: "p_drawing", at: "2026-11-20T23:00", likes: 31,
      cap: "하린이가 어릴 때 그린 그림. 외할머니 집이랑 고양이. 그땐 고양이도 없었는데 늘 고양이를 그렸어요. 보고 싶다 우리 딸.",
      meta: { taken: "2026.11.20", camera: "Galaxy S21", up: "Galaxy S21 · 경기 고양시", place: "—" },
      observe: [{ t: "하린은 어릴 때부터 외할머니 집(파란 대문)을 그렸다.", clue: "c_archive_drawing" }], cm: [{ u: "yuna.oh", at: "2026-11-21T00:10", t: "어머님 하린이 꼭 돌아올 거예요" }] },

    /* backup (private) */
    bk_1: { u: "h.r.n_backup", img: "p_gate_winter", at: "2026-11-19T08:10", likes: 0, priv: true,
      cap: "나 괜찮아. 여기선 숨 쉴 수 있어.",
      meta: { taken: "2026.11.19 07:55", camera: "Galaxy A15 (중고)", up: "Galaxy A15 · 인천 강화군", place: "—" },
      observe: [
        { t: "빛바랜 파란 대문과 앙상한 감나무. 2023년 할머니 집 사진과 같은 대문이다.", clue: "c_backup_gate" },
        { t: "업로드 기기: 중고 Galaxy A15 · 인천 강화군. 하린은 폰을 바꿔 들고 떠났다.", clue: "c_gangwha_login" },
      ], cm: [] },
    bk_2: { u: "h.r.n_backup", img: "p_moka_floor", at: "2026-11-20T21:00", likes: 0, priv: true,
      cap: "모카도 적응 완료. 할머니 난로 앞이 제일 좋대.",
      meta: { taken: "2026.11.20", camera: "Galaxy A15", up: "Galaxy A15 · 인천 강화군", place: "—" },
      observe: [{ t: "모카는 하린과 함께 있다. '할머니 난로'.", clue: "c_backup_gate" }], cm: [] },
    bk_3: { u: "h.r.n_backup", img: "p_usb", at: "2026-11-22T02:30", likes: 0, priv: true,
      cap: "이게 다 끝나면, 다시 내 이름으로 말할 수 있을까.",
      meta: { taken: "2026.11.22", camera: "Galaxy A15", up: "Galaxy A15 · 인천 강화군", place: "—" },
      observe: [{ t: "USB와 출력된 실험 보고서. 하린이 증거를 가지고 있다.", clue: "c_backup_usb" }], cm: [] },
    bk_4: { u: "h.r.n_backup", img: "p_ferry", at: "2026-11-24T06:40", likes: 0, priv: true,
      cap: "옛날엔 배 타고 왔다던 선착장. 지금은 아무도 없어.\n아무도 몰랐으면 좋겠다. 근데 누군가는 알았으면 좋겠다.",
      meta: { taken: "2026.11.24 06:31", camera: "Galaxy A15", up: "Galaxy A15 · 인천 강화군 교동면", place: "—" },
      observe: [{ t: "교동도 옛 선착장(월선포). '누군가는 알았으면 좋겠다' — 구조 신호다.", clue: "c_backup_gate" }], cm: [] },
  };

  /* ───────────── Clues ───────────── */
  const clues = {
    c_iphone: { cat: "기기", t: "꺼진 아이폰", d: "하린의 아이폰은 꺼진 채 집 책상 위에 있었다(어머니 증언). 그런데 '잠시 쉬어갈게요'는 그 뒤에 올라왔다.", key: 1 },
    c_device: { cat: "기기", t: "새벽 3시의 갤럭시", d: "11/18 03:09, 서울 강남구의 Galaxy S25가 하린 계정에 처음 로그인했고 3분 뒤 '잠시 쉬어갈게요'를 올렸다.", key: 1 },
    c_recycled: { cat: "사진", t: "재활용된 달 사진", d: "'잠시 쉬어갈게요' 사진은 2025년 6월 유나가 제주에서 찍은 사진과 같다. 하린의 폰이 아닌 곳에서 가져온 사진이다.", key: 1 },
    c_tone: { cat: "문체", t: "어색한 존댓말", d: "하린은 캡션을 거의 반말로 쓴다. 마지막 글만 공지문처럼 '~했어요'체다." },
    c_last_real: { cat: "기기", t: "마지막 진짜 게시물", d: "11/17 22:14 모카 사진이 하린의 아이폰으로 올린 마지막 게시물이다." },
    c_bag: { cat: "사진", t: "반쯤 싼 여행 가방", d: "11/17 밤 모카 사진 속 침대 옆에 짐을 싸던 가방이 보인다." },
    c_moka_gone: { cat: "증언", t: "모카도 사라졌다", d: "고양이 모카와 이동장, 사료 한 포대가 함께 없어졌다(어머니 증언). 누가 데려갔다면 고양이까지 챙겼을까?" },
    c_hyunwoo_trip: { cat: "대화", t: "바다 보이는 데", d: "11/16 하린이 현우에게: '잠깐 어디 좀 다녀올 거야. 모카 데리고. 바다 보이는 데.'" },
    c_galaxy_doyun: { cat: "인물", t: "도윤의 갤럭시 S25", d: "강도윤은 9월에 갤럭시 S25로 폰을 바꿨다. 업로드 위치는 강남구 논현동.", key: 1 },
    c_golf: { cat: "인물", t: "다음 날의 골프", d: "하린이 사라진 다음 날 강도윤은 골프장 사진을 올렸다." },
    c_blocked_doyun: { cat: "기록", t: "사라지기 직전의 차단", d: "하린은 11/17 23:40, 사라지기 직전 매니저 강도윤을 차단했다." },
    c_doyun_threat: { cat: "대화", t: "'선 넘지 마'", d: "도윤 → 하린 DM: '선 넘지 마. 너 하나 때문에 다 같이 죽어.' '네가 뭘 가지고 있는지 알아. 조용히 넘기면 없던 일로 해줄게.'", key: 1 },
    c_moon_comments: { cat: "계정", t: "moonless의 댓글", d: "10월부터 moonless_0412가 하린의 게시물마다 '말하지 마에여 🌑' 같은 위협성 댓글을 달았다. 가짜 공지에는 1분 만에 '잘 생각했어에여'." },
    c_moon_dm: { cat: "대화", t: "'너도, 모카도'", d: "moonless → 하린 DM(11/16): '말하면 다 끝나에여. 너도, 모카도 🌑'" },
    c_eyo: { cat: "문체", t: "'~에여' 말투", d: "moonless_0412와 VELA 칭찬 계정들(skin_honest_99 등)은 모두 '~에여'라는 독특한 말투를 쓴다." },
    c_review_farm: { cat: "계정", t: "리뷰 계정 네트워크", d: "skin_honest_99 · glowdiary.kim · daily_beauty_log는 같은 날(7/14) 생성, 같은 기종으로 3분 간격 업로드, 서로와 moonless만 팔로우한다. 한 조직이 운영하는 가짜 계정이다.", key: 1 },
    c_nonhyeon: { cat: "위치", t: "논현동의 밤", d: "moonless_0412의 유일한 게시물과 리뷰 계정들의 업로드 위치는 모두 서울 강남구 논현동, 브릿지앤 사무실이 있는 곳이다.", key: 1 },
    c_bridge_viral: { cat: "인물", t: "브릿지앤 바이럴팀", d: "하린의 소속사 브릿지앤(논현동)은 '리뷰 · 댓글 여론 관리 · 부정 이슈 클린업'을 판매하는 바이럴팀을 운영한다." },
    c_phones: { cat: "사진", t: "휴대폰 여러 대", d: "브릿지앤 바이럴팀 회식 사진 속 직원이 휴대폰 여러 대를 들고 있다." },
    c_junhyuk_alibi: { cat: "인물", t: "준혁의 부산 출장", d: "박준혁은 11/17~19 부산 출장 중이었다. 새벽 서울의 게시물과 무관하다." },
    c_popup_blur: { cat: "사진", t: "팝업 뒷문의 실루엣", d: "준혁의 팝업 사진 배경에 남색 정장 남자와 하린으로 보이는 여자가 다투고 있다. 원본이 필요하다." },
    c_popup_fight: { cat: "사진", t: "붙잡힌 손목", d: "준혁의 원본 확대 사진: 11/10 팝업 뒷문에서 강도윤이 하린의 손목을 붙잡고 있다.", img: "p_popup_zoom", key: 1 },
    c_minji_comment: { cat: "증언", t: "화상 댓글", d: "9/3 이민지: 'VELA 리페어 크림을 쓰고 얼굴에 화상을 입었다.'" },
    c_minji_nda: { cat: "인물", t: "말할 수 없게 된 사람", d: "이민지는 9월 게시물을 지웠고 '그때 일은 말할 수 없게 됐다'고 썼다. 비밀유지 계약 정황." },
    c_draft: { cat: "문서", t: "올리지 못한 글", d: "하린의 임시저장 글(11/15): 'VELA 리페어 크림이 내부 테스트에서 이상반응률 7% 넘게 나왔고 회사는 알고도 출시했다. 피해자의 글은 지워졌고 \"에여\" 계정들이 칭찬 댓글을 쏟아냈다. 증거는 안전한 곳에 백업해뒀다.'", key: 1 },
    c_deleted_minji: { cat: "기록", t: "지워진 민지와의 대화", d: "하린과 이민지의 DM은 11/18 04:02 강남구의 Galaxy S25에서 삭제됐다. 민지는 VELA에게 합의서 서명을 요구받았다.", key: 1 },
    c_deleted_chae: { cat: "기록", t: "지워진 제보자와의 대화", d: "VELA 연구소 출신 'chae.lab'이 하린에게 내부 테스트 자료를 넘기기로 했다(11/13 합정). 이 대화도 11/18 04:03 Galaxy S25에서 삭제됐다." },
    c_notebook: { cat: "사진", t: "노트 속 7%", d: "11/14 하린의 노트: 동그라미 친 '7%'." },
    c_cw: { cat: "사진", t: "C.W.", d: "하린 노트의 이니셜 'C.W.'와 '11/13 합정'. VELA 연구소 출신 윤채원(chae.lab)?" },
    c_numbers: { cat: "인물", t: "숫자로 증명합니다", d: "VELA 대표 서지훈: '우리는 숫자로 증명합니다. 리페어 크림 출시 D-30.'" },
    c_minji_testimony: { cat: "증언", t: "민지의 증언", d: "이민지: 리페어 크림 사용 후 2도 화학 화상. VELA는 치료비와 합의금 대신 비밀유지 계약을 요구했고, 브릿지앤 쪽 사람이 게시물 삭제를 '도와줬다'.", img: "p_medical", key: 1 },
    c_chaewon_report: { cat: "문서", t: "내부 안전성 보고서", d: "윤채원(전 VELA 연구원): 출시 전 내부 테스트 이상반응률 7.2%. 경영진은 '마케팅으로 덮을 수 있다'며 출시를 강행했다. 원본 출력본과 USB를 하린에게 넘겼다.", img: "p_report", key: 1 },
    c_yuna_ambassador: { cat: "인물", t: "유나의 전속 계약", d: "하린이 사라지기 이틀 전 유나가 VELA 전속 앰버서더가 됐다. 하린의 댓글은 '축하해.' 한마디." },
    c_yuna_contract: { cat: "증언", t: "15% 커미션", d: "유나 증언: 도윤 실장은 VELA와 따로 '성과 보수 15%' 계약을 맺고 있었다. 하린이 폭로하면 그 돈과 바이럴팀 계약이 모두 날아간다.", key: 1 },
    c_doyun_vela: { cat: "인물", t: "'앞으로도 함께'", d: "강도윤은 VELA 대표의 수상 게시물에 '앞으로도 함께하겠습니다'라고 댓글을 달았다." },
    c_doyun_control: { cat: "인물", t: "'회사랑 먼저 상의하고'", d: "유나의 걱정 글에 도윤: '회사랑 먼저 상의하고 올리자.' 하린에 대한 이야기를 통제하려 한다." },
    c_doyun_searching: { cat: "인물", t: "어디 있든 연락만", d: "도윤의 공지: '휴식을 존중한다'면서 '어디 있든 연락만 줘.' 그는 하린의 위치를 찾고 있다." },
    c_doyun_slip: { cat: "증언", t: "도윤의 실언", d: "도윤은 moonless 이야기에 '그 계정 얘기 어디서 들었어?'라고 반응했다. 모르는 계정이라면 나올 수 없는 말이다.", key: 1 },
    c_usb_slip: { cat: "증언", t: "'USB 돌려줘'", d: "하린인 척한 메시지에 도윤은 'USB만 돌려주면 다 없던 일로 해줄게'라고 답했다. 그는 하린이 가진 증거를 알고 있다.", key: 1 },
    c_moonless_confess: { cat: "증언", t: "moonless의 자백", d: "moonless 운영자: '저는 바이럴팀 막내예여… 실장님이 시킨 대로 한 거예여. 계정 30개 돌리고 있어여.'", key: 1 },
    c_ceo_offer: { cat: "대화", t: "VELA 대표의 제안", d: "VELA 대표 서지훈이 하린 계정으로 '조용히 해결하자'며 합의금을 제안했다. VELA는 무언가를 알고 있다." },
    c_vela_panic: { cat: "인물", t: "아무도 말하지 않은 루머", d: "VELA는 아무도 공개적으로 문제 삼지 않았는데 '안전성 루머'에 법적 대응을 예고했다." },
    c_fear: { cat: "사진", t: "진짜를 말하는 게 무서워", d: "10/28 한밤의 한강: '가끔은 진짜를 말하는 게 무서워.'" },
    c_hat: { cat: "사진", t: "세상에 하나뿐인 모자", d: "하린의 베이지 버킷햇과 은색 달 핀. '이 조합은 세상에 나만 있음.'" },
    c_cafe_hat: { cat: "사진", t: "교동다방의 손님", d: "11/24 강화 교동도 '교동다방' 사진 속 손님이 하린의 버킷햇과 달 핀을 쓰고 크림색 고양이 이동장을 들고 있다.", key: 1 },
    c_gangwha_login: { cat: "기기", t: "강화군의 1분", d: "11/24 02:10 인천 강화군의 안드로이드 기기가 하린 계정에 로그인해 '친한 친구' 목록을 바꾸고 1분 만에 로그아웃했다.", key: 1 },
    c_close_friend: { cat: "계정", t: "친한 친구 h", d: "11/24 02:11 하린의 '친한 친구' 목록에 비공개 계정 h.r.n_backup이 추가됐다. 11/19 생성." },
    c_grandma_bday: { cat: "사진", t: "8월 17일", d: "하린의 외할머니 생신은 8월 17일(0817)." },
    c_moka_name: { cat: "사진", t: "모카", d: "고양이 이름은 모카(moka)." },
    c_pw_habit: { cat: "증언", t: "비밀번호 습관", d: "어머니: 하린은 비밀번호를 늘 '키우는 동물 이름 + 가장 소중한 날짜 네 자리'로 만든다." },
    c_grandma_house: { cat: "증언", t: "비어 있는 외할머니 집", d: "어머니: 외할머니가 돌아가신 뒤 교동도 집은 비어 있다. 열쇠는 대문 옆 화분 밑에 있었다." },
    c_gate: { cat: "위치", t: "교동도의 파란 대문", d: "하린의 외할머니 집은 강화 교동도. 할아버지가 칠한 빛바랜 파란 대문과 감나무가 있다.", key: 1 },
    c_archive_drawing: { cat: "사진", t: "거기 가면 괜찮아질 것 같아", d: "하린은 11/16 새벽 어릴 적 그림(할머니 집, 파란 대문, 고양이)을 올렸다가 바로 보관했다. '거기 가면 다 괜찮아질 것 같아.'" },
    c_backup_gate: { cat: "사진", t: "겨울의 파란 대문", d: "h.r.n_backup(11/19~): 겨울 아침 파란 대문, 할머니 난로 앞의 모카, 교동도 옛 선착장. 하린은 외할머니 집에 있다.", key: 1 },
    c_backup_usb: { cat: "사진", t: "USB와 보고서", d: "h.r.n_backup(11/22): USB와 출력된 실험 보고서. 하린이 원본 증거를 갖고 있다." },
    c_doyun_closing: { cat: "증언", t: "'강화 얘기 한 적 있어?'", d: "유나 증언: 도윤이 어젯밤 '하린이 강화 쪽 얘기한 적 있냐'고 물었다. 그가 가까워지고 있다." },
    c_cafe_owner: { cat: "증언", t: "다방 할머니", d: "교동다방 주인: '그 아가씨, 저 아래 파란 대문 집 손녀여. 어제도 고양이 사료 사 갔어.'", key: 1 },
    c_harin_story: { cat: "증언", t: "하린의 이야기", d: "하린 본인: 도윤이 USB를 뺏으려 집까지 찾아왔고, 폰이 감시당한다고 느껴 폰을 두고 모카만 데리고 할머니 집으로 숨었다. 함께 공개할 준비가 되면 증거를 넘기겠다고 했다.", key: 1 },
  };

  /* ───────────── DM threads (Harin's inbox history) ─────────────
     me: true = sent by harin.jung */
  const dms = {
    "yuna.oh": { msgs: [
      { me: 1, at: "2026-11-14T01:10", t: "유나야 너 VELA 전속 얘기 진짜야?" },
      { at: "2026-11-14T01:30", t: "실장님이 하라고… 나도 몰라 하린아. 거절하면 나도 끝이래" },
      { me: 1, at: "2026-11-14T01:31", t: "그 크림 문제 있는 거 너도 알잖아" },
      { at: "2026-11-14T01:40", t: "나 그런 얘기 듣고 싶지 않아. 미안." },
      { me: 1, at: "2026-11-17T21:00", t: "유나야. 혹시 나한테 무슨 일 생기면 엄마한테 모카는 괜찮다고 전해줘" },
      { at: "2026-11-17T21:02", t: "뭔 소리야ㅋㅋ 무섭게" },
      { me: 1, at: "2026-11-17T21:03", t: "그냥ㅎ 잘 자" },
      { at: "2026-11-18T09:05", t: "하린아 뭐야 그 게시물" },
      { at: "2026-11-18T09:06", t: "그거 내가 찍은 제주 사진이잖아. 너 그거 저장도 안 했었잖아" },
      { at: "2026-11-19T22:40", t: "전화 왜 안 받아" },
      { at: "2026-11-23T03:12", t: "제발 답장해. 미안해. 내가 다 미안해." },
    ] },
    "doyun.kang": { blocked: 1, msgs: [
      { at: "2026-11-10T20:12", t: "아까 팝업에서 그게 무슨 태도야" },
      { me: 1, at: "2026-11-10T20:30", t: "실장님 저 VELA 연장 안 해요. 그리고 다 말할 거예요." },
      { at: "2026-11-10T20:31", t: "선 넘지 마. 너 하나 때문에 다 같이 죽어." },
      { at: "2026-11-10T20:31", t: "네 계약서 위약금 얼마인지 알지?", clue: "c_doyun_threat" },
      { at: "2026-11-15T23:50", t: "네가 뭘 가지고 있는지 알아. 조용히 넘기면 다 없던 일로 해줄게", clue: "c_doyun_threat" },
      { me: 1, at: "2026-11-16T00:20", t: "생각해볼게요" },
      { at: "2026-11-17T23:31", t: "내일 아침에 집 앞으로 갈게. 얘기 좀 하자", clue: "c_doyun_threat" },
    ] },
    "junhyuk_p": { request: 1, msgs: [
      { at: "2026-11-10T22:15", t: "하린님 오늘 팝업 정말 좋았어요!!" },
      { at: "2026-11-10T22:16", t: "근데… 뒷문 쪽에서 매니저님이랑 계신 거 우연히 찍혔는데, 괜찮으신 거죠?? 지워드릴까요?", clue: "c_popup_blur" },
      { at: "2026-11-18T03:45", t: "하린님 푹 쉬세요!! 항상 응원합니다 🌙" },
    ] },
    "hyunwoo.film": { msgs: [
      { me: 1, at: "2026-11-12T19:00", t: "현우야 오래된 필름카메라 빌릴 수 있어? 아 아니다" },
      { at: "2026-11-12T19:05", t: "?? 뭐야 빌려줄게" },
      { me: 1, at: "2026-11-16T23:10", t: "나 잠깐 어디 좀 다녀올 거야. 모카 데리고.", clue: "c_hyunwoo_trip" },
      { at: "2026-11-16T23:12", t: "어디?" },
      { me: 1, at: "2026-11-16T23:15", t: "비밀ㅎ 바다 보이는 데", clue: "c_hyunwoo_trip" },
      { at: "2026-11-20T10:00", t: "하린아 기사 봤어. 괜찮으면 점 하나만 찍어줘" },
    ] },
    "moonless_0412": { request: 1, msgs: [
      { at: "2026-10-20T02:02", t: "요즘 이상한 사람들이랑 연락하더라에여" },
      { at: "2026-11-05T01:40", t: "합정 카페 좋아하나봐여 🌑" },
      { at: "2026-11-16T03:33", t: "말하면 다 끝나에여. 너도, 모카도 🌑", clue: "c_moon_dm" },
    ] },
    "vela.official": { msgs: [
      { at: "2026-07-25T11:00", t: "안녕하세요 하린님, VELA 브랜드팀입니다. 리페어 크림 런칭 협업을 제안드립니다 🤍 자세한 내용은 브릿지앤 강도윤 실장님과 조율 중입니다." },
      { me: 1, at: "2026-11-08T14:00", t: "리페어 크림 이상반응 관련해서 내부 테스트 결과를 확인하고 싶습니다." },
      { at: "2026-11-08T17:20", t: "하린님, 해당 문의는 법무팀을 통해 답변드리겠습니다. 외부 발언은 계약서 제9조(비밀유지)를 참고 부탁드립니다." },
    ] },
  };

  /* deleted items (restorable DM threads) */
  const deleted = [
    { id: "del_minji", with: "minji.skin", at: "2026-11-18T04:02", by: "Galaxy S25 · 서울 강남구", clue: "c_deleted_minji",
      msgs: [
        { me: 1, at: "2026-09-20T22:10", t: "민지님, 댓글 봤어요. 정말 죄송해요. 혹시 얘기 나눌 수 있을까요?" },
        { at: "2026-09-20T23:40", t: "광고 내려달라고 한 건데 오히려 제 글이 지워졌어요. 신고가 엄청 들어왔대요." },
        { at: "2026-09-20T23:41", t: "VELA에서 연락 와서 치료비 줄 테니 합의서에 사인하라고 해요. 비밀유지 조항이 있어요." },
        { me: 1, at: "2026-09-20T23:50", t: "사진이나 진단서 있으세요?" },
        { at: "2026-09-21T00:30", t: "있어요. 근데 무서워요. 브릿지앤이라는 데서도 전화 왔어요." },
      ] },
    { id: "del_chae", with: "chae.lab", at: "2026-11-18T04:03", by: "Galaxy S25 · 서울 강남구", clue: "c_deleted_chae",
      msgs: [
        { at: "2026-11-02T00:12", t: "정하린 님. VELA 연구소에 있던 사람입니다. 리페어 크림 출시 전 내부 테스트 자료가 있어요." },
        { me: 1, at: "2026-11-02T00:40", t: "직접 뵐 수 있을까요?" },
        { at: "2026-11-02T01:00", t: "11월 13일, 합정역 근처. 출력본과 USB로 드릴게요. 이 대화는 지워주세요." },
        { me: 1, at: "2026-11-13T22:00", t: "오늘 감사했어요. 꼭 제대로 쓸게요." },
      ] },
  ];

  const drafts = [
    { id: "draft1", at: "2026-11-15T01:20", clue: "c_draft",
      t: "VELA에 대해 말씀드릴 게 있어요.\n\n저는 지난 8월부터 VELA 리페어 크림을 광고했습니다. 그런데 이 제품이 출시 전 내부 테스트에서 이상반응률 7%가 넘게 나왔다는 사실을, 그리고 회사가 그걸 알고도 출시했다는 사실을 알게 됐어요.\n\n피해를 입은 분의 글은 지워졌고, 제 광고엔 '~에여'로 끝나는 칭찬 댓글이 쏟아졌죠. 그 계정들을 누가 운영하는지도 이제 알아요.\n\n증거는 안전한 곳에 백업해 뒀습니다. 만약 제가 이 글을 올리지 못한다면—" },
    { id: "draft2", at: "2026-11-17T23:20",
      t: "엄마 미안해. 조금만 기다려줘. 모카랑 같이 있을게." },
  ];

  const logins = [
    { id: "lg_now", dev: "Chrome · Windows", place: "서울 (현재 세션 · 조사관)", at: NOW, act: "현재 활동 중", now: 1 },
    { id: "lg_gh", dev: "Chrome · Android (Galaxy A15)", place: "인천 강화군", at: "2026-11-24T02:10", act: "로그인 → '친한 친구' 목록 변경 → 1분 후 로그아웃", clue: "c_gangwha_login" },
    { id: "lg_g3", dev: "Galaxy S25", place: "서울 강남구", at: "2026-11-21T23:40", act: "DM 3건 열람", clue: "c_device" },
    { id: "lg_g2", dev: "Galaxy S25", place: "서울 강남구", at: "2026-11-18T04:02", act: "DM 대화 2건 삭제", clue: "c_deleted_minji" },
    { id: "lg_g1", dev: "Galaxy S25", place: "서울 강남구", at: "2026-11-18T03:09", act: "새 기기 로그인 → 03:12 게시물 업로드", clue: "c_device" },
    { id: "lg_i3", dev: "iPhone 15", place: "서울 마포구", at: "2026-11-17T23:48", act: "마지막 활동 · 이후 연결 없음", clue: "c_last_real" },
    { id: "lg_i2", dev: "iPhone 15", place: "서울 마포구", at: "2026-11-17T23:40", act: "사용자 차단: doyun.kang", clue: "c_blocked_doyun" },
    { id: "lg_i1", dev: "iPhone 15", place: "서울 마포구", at: "2026-11-17T22:14", act: "게시물 업로드" },
  ];

  const settings = {
    blocked: [{ u: "doyun.kang", at: "2026-11-17T23:40", clue: "c_blocked_doyun" }],
    close: [{ u: "yuna.oh", at: "2024-01-02" }, { u: "hyunwoo.film", at: "2024-01-02" }, { u: "h.r.n_backup", at: "2026-11-24T02:11", clue: "c_close_friend" }],
    history: [
      { q: "교동다방", at: "2026-11-16T00:52", clue: "c_archive_drawing" },
      { q: "#VELA부작용", at: "2026-11-12T01:10" },
      { q: "chae.lab", at: "2026-11-02T00:20" },
      { q: "skin_honest_99", at: "2026-10-30T02:44", clue: "c_eyo" },
      { q: "moonless_0412", at: "2026-10-29T00:10" },
      { q: "minji.skin", at: "2026-09-20T22:00" },
    ],
    saved: { name: "에여", note: "하린이 만든 저장 컬렉션 '에여'", posts: ["rv_1", "rv_2", "rv_3", "ml_1"], clue: "c_eyo" },
  };

  /* Notifications (static history) */
  const notifs = [
    { at: "2026-11-26T23:59", t: "moonless_0412님이 회원님의 게시물을 좋아합니다.", u: "moonless_0412", post: "hr_rest" },
    { at: "2026-11-24T02:10", t: "새로운 기기에서 로그인했습니다: Android · 인천 강화군", sys: 1, clue: "c_gangwha_login" },
    { at: "2026-11-23T03:12", t: "yuna.oh님이 메시지를 보냈습니다.", u: "yuna.oh", dm: "yuna.oh" },
    { at: "2026-11-18T03:13", t: "moonless_0412님이 댓글을 남겼습니다: 잘 생각했어에여 🌑", u: "moonless_0412", post: "hr_rest" },
    { at: "2026-11-18T03:09", t: "새로운 기기에서 로그인했습니다: Galaxy S25 · 서울 강남구", sys: 1, clue: "c_device" },
    { at: "2026-11-17T23:31", t: "doyun.kang님이 메시지를 보냈습니다.", u: "doyun.kang", dm: "doyun.kang" },
    { at: "2026-11-16T03:33", t: "moonless_0412님의 메시지 요청", u: "moonless_0412", dm: "moonless_0412" },
    { at: "2026-11-10T22:16", t: "junhyuk_p님의 메시지 요청", u: "junhyuk_p", dm: "junhyuk_p" },
    { at: "2026-11-10T19:20", t: "junhyuk_p님이 댓글을 남겼습니다: 오늘 현장에서 봤어요!!…", u: "junhyuk_p", post: "hr_popup" },
  ];

  /* ───────────── Chapters & deductions ───────────── */
  const chapters = [
    { n: 1, title: "잠시 쉬어갈게요", sub: "마지막 게시물을 올린 사람은 누구인가" },
    { n: 2, title: "달 없는 밤", sub: "moonless_0412는 누구인가" },
    { n: 3, title: "피부를 위한 약속", sub: "하린은 무엇을 말하려 했나" },
    { n: 4, title: "파란 대문", sub: "하린은 어디에 있나" },
    { n: 5, title: "할로우", sub: "마지막 선택" },
  ];

  const questions = [
    { id: "q1", ch: 1, need: ["c_device", "c_recycled"], q: "11월 18일 03:12, '잠시 쉬어갈게요'를 올린 사람은?",
      opts: ["정하린 본인", "오유나", "강도윤", "박준혁"], a: 2,
      why: "하린의 아이폰은 꺼져 있었고, 글은 강남구의 갤럭시 S25에서 올라왔다. 사진은 유나가 찍은 1년 전 제주 사진. 같은 기종을 쓰고 하린의 계정 정보를 가진 사람, 매니저 강도윤이다." },
    { id: "q2", ch: 1, need: ["c_moka_gone", "c_iphone"], q: "하린은 어떻게 사라졌을까?",
      opts: ["누군가에게 납치됐다", "스스로 몸을 숨겼다", "사고를 당했다", "해외로 떠났다"], a: 1,
      why: "추적될 수 있는 아이폰은 두고, 모카와 이동장, 사료까지 챙겼다. 짐도 싸고 있었다. 하린은 스스로 숨었다. 그렇다면 무엇으로부터?" },
    { id: "q3", ch: 2, need: ["c_moon_comments", "c_eyo", "c_nonhyeon"], q: "하린을 위협한 moonless_0412는 누가 운영하나?",
      opts: ["열성 팬 박준혁", "VELA 본사 법무팀", "브릿지앤 바이럴팀", "오유나"], a: 2,
      why: "'~에여' 말투를 공유하는 리뷰 계정들, 같은 기종, 같은 논현동. 브릿지앤 바이럴팀이 가짜 리뷰와 협박 계정을 함께 돌리고 있었다." },
    { id: "q4", ch: 2, need: ["c_junhyuk_alibi"], q: "박준혁은 이 사건과 어떤 관계인가?",
      opts: ["하린을 숨겨준 공범", "가짜 공지를 올린 범인", "무관한 팬이자 목격자", "moonless 운영자"], a: 2,
      why: "그는 사건 당일 부산에 있었다. 섬뜩한 팬이지만 범인은 아니다. 오히려 팝업 뒷문의 장면을 찍은 목격자다." },
    { id: "q5", ch: 3, need: ["c_draft"], needAny: ["c_chaewon_report", "c_minji_testimony", "c_deleted_minji"], q: "하린이 폭로하려던 것은?",
      opts: ["유나의 사생활", "VELA 크림 부작용 은폐와 가짜 리뷰 조작", "소속사의 정산 문제", "준혁의 스토킹"], a: 1,
      why: "VELA는 이상반응률 7%를 알고도 출시했고, 피해자의 입을 막았으며, 브릿지앤의 가짜 계정으로 여론을 덮었다." },
    { id: "q6", ch: 3, need: ["c_doyun_threat"], needAny: ["c_yuna_contract", "c_usb_slip", "c_doyun_slip", "c_moonless_confess", "c_popup_fight"], q: "강도윤이 하린을 막으려 한 진짜 이유는?",
      opts: ["하린을 개인적으로 좋아해서", "VELA에게 몰래 돈을 받고 바이럴 조작을 해왔기 때문", "유나를 띄우기 위해", "하린이 계약금을 빼돌려서"], a: 1,
      why: "폭로는 VELA만이 아니라 도윤의 15% 커미션과 바이럴팀을 함께 무너뜨린다. 그래서 그는 협박하고, 가짜 공지를 올리고, 대화를 지웠다." },
    { id: "q7", ch: 4, need: ["c_gate"], needAny: ["c_backup_gate", "c_cafe_hat", "c_cafe_owner"], q: "하린은 지금 어디에 있나?",
      opts: ["제주 애월", "부산 해운대", "강화 교동도 외할머니 집", "합정동 친구 집"], a: 2,
      why: "파란 대문, 할머니 난로, 옛 선착장, 교동다방의 달 핀 모자. 하린은 교동도의 빈 외할머니 집에 있다." },
  ];

  /* ───────────── Chapter events ─────────────
     Applied once when a chapter starts. */
  const events = {
    2: [
      { type: "notif", t: "dailyissue.news님이 회원님을 언급했습니다: [단독] 38만 인플루언서 정하린, 9일째…", u: "dailyissue.news", post: "nw_1" },
      { type: "dm", with: "moonless_0412", t: "요즘 계정이 바쁘네에여? 너 하린이 아니지 🌑" },
      { type: "client", t: "조사관님, 기사가 났어요. 회사는 계속 '휴식 중'이래요. 그 사람들 말이 이상해요." },
    ],
    3: [
      { type: "dm", with: "jihoon.seo", t: "하린 씨, VELA 서지훈입니다. 직접 연락드리는 건 처음이네요." },
      { type: "dm", with: "jihoon.seo", t: "서로에게 좋은 방향으로 조용히 정리했으면 합니다. 원하시는 조건이 있으면 말씀해주세요. 충분히 준비해두었습니다.", clue: "c_ceo_offer" },
      { type: "notif", t: "vela.official님이 새 게시물을 올렸습니다: 고객님들께 알립니다.", u: "vela.official", post: "vo_notice" },
      { type: "notif", t: "doyun.kang님이 새 게시물을 올렸습니다.", u: "doyun.kang", post: "dy_wait" },
    ],
    4: [
      { type: "dm", with: "yuna.oh", t: "하린아… 아니, 누구든. 이거 보고 있으면 들어줘." },
      { type: "dm", with: "yuna.oh", t: "도윤 실장님이 어젯밤에 나한테 '하린이 강화 쪽 얘기한 적 있냐'고 물었어. 눈빛이 이상했어. 빨리 찾아줘.", clue: "c_doyun_closing" },
      { type: "client", t: "조사관님… 방금 회사 사람이 집에 와서 하린이 외할머니 댁 주소를 물어봤어요. 대답 안 했어요. 괜찮은 거죠?" },
    ],
    5: [
      { type: "client", t: "조사관님 말씀대로라면… 우리 하린이가 거기 있는 거죠? 이제 어떻게 해야 할까요." },
    ],
  };

  /* ───────────── NPC personas (for AI + fallback) ─────────────
     reveals: {id, clue, cond (for AI), req: {ch, clues}, show: [clue ids that trigger when attached], kw: [fallback keywords], say} */
  const WORLD = "배경: 가상의 SNS 'hollow'. 2026년 11월 27일. 38만 팔로워 인플루언서 정하린(22)이 11/17 밤 사라졌다. 11/18 03:12 그녀 계정에 '잠시 쉬어갈게요 🌙' 글이 올라와 경찰은 단순 가출로 본다. 플레이어는 하린의 어머니 한미경이 고용한 조사관으로, 하린의 hollow 계정(harin.jung)에 로그인한 채 DM을 보내고 있다. 상대에게는 메시지가 'harin.jung'에게서 온 것으로 보인다. 진실(NPC는 자기가 아는 것만 안다): 하린은 VELA 리페어 크림의 부작용 은폐(내부 테스트 이상반응 7.2%)와 소속사 브릿지앤 바이럴팀의 가짜 리뷰 조작을 폭로하려 했다. 매니저 강도윤은 VELA에게 몰래 15% 커미션을 받아왔고, moonless_0412 계정으로 협박했으며, 하린이 사라지자 자기 갤럭시 S25로 하린 계정에 로그인해 가짜 공지를 올리고 DM을 지웠다. 하린은 증거(USB)를 들고 고양이 모카와 함께 강화 교동도의 빈 외할머니 집에 숨어 있다.";

  const npcs = {
    yuna: { handle: "yuna.oh", name: "오유나",
      persona: "23살 인플루언서, 하린의 20년지기. 밝은 척하지만 지금은 죄책감과 불안으로 무너져 있다. 소속사 실장 도윤의 압박에 VELA 전속 계약을 했고, 그 일로 하린과 서먹해진 채 하린이 사라졌다. 반말, 짧고 감정적인 메시지, 'ㅠㅠ', 맞춤법 조금 흐트러짐. 처음엔 하린이 돌아온 줄 알고 매달리고, 조사관이라는 걸 알면 경계하다가 하린의 어머니 얘기를 들으면 협조한다.",
      knows: "하린이 9월부터 VELA 크림 문제로 괴로워했다. '잠시 쉬어갈게요' 사진은 2025년 6월 제주에서 유나가 찍은 사진이고 하린은 그 파일을 갖고 있지 않았다(유나가 매니저에게 보낸 적은 있다). 도윤 실장이 VELA와 따로 '성과 보수 15%' 계약서를 쓰는 걸 사무실에서 봤다. 유나의 전속 계약도 도윤이 밀어붙였다. 하린의 위치는 모른다.",
      reveals: [
        { id: "y_photo", clue: "c_recycled", cond: "마지막 게시물/사진 이야기가 나오면", kw: ["사진", "제주", "게시물", "쉬어"], say: "그 달 사진, 작년 6월에 제주에서 내가 찍은 거야. 하린이는 그 파일 없었어. 내가 실장님한테 홍보용으로 보낸 적은 있는데…" },
        { id: "y_contract", clue: "c_yuna_contract", req: { ch: 2 }, cond: "상대가 조사관임을 밝히고 하린을 진심으로 걱정한다는 게 느껴지거나, 도윤의 협박/바이럴팀 증거를 보여주면", show: ["c_doyun_threat", "c_review_farm", "c_bridge_viral", "c_moonless_confess", "c_popup_fight"], kw: ["실장", "도윤", "커미션", "돈", "계약"], say: "…말할게. 실장님 사무실에서 VELA랑 쓴 계약서 봤어. 하린이 광고 '성과 보수 15%'가 실장님 개인 앞으로 돼 있었어. 하린이 폭로하면 그거 다 날아가. 내 전속도 실장님이 밀어붙인 거고." },
        { id: "y_closing", clue: "c_doyun_closing", req: { ch: 4 }, cond: "하린의 위치나 도윤의 최근 행동을 물으면", kw: ["강화", "위치", "어디", "최근"], say: "실장님이 어젯밤에 '하린이 강화 쪽 얘기한 적 있냐'고 물었어. 나 아무 말 안 했어. 근데 그 사람 뭔가 알고 있는 것 같아." },
      ],
      idle: ["하린아…? 진짜 너야?", "너 누구야. 하린이 계정으로 왜 연락해", "나도 아무것도 몰라ㅠ", "제발 하린이만 찾아줘"] },

    doyun: { handle: "doyun.kang", name: "강도윤",
      persona: "34살 브릿지앤 실장. 매끄러운 존댓말·반말 섞인 업계 말투, 겉으로는 하린을 걱정하는 척. 실제로는 VELA 커미션과 바이럴팀이 드러날까 극도로 불안하다. 하린 계정으로 메시지가 오면 처음엔 하린이라 믿고 'USB 돌려달라', '어디냐'고 회유하고 집착한다. 조사관이라는 걸 알면 차갑게 위협하고 법적 대응을 들먹인다. 절대 범행을 직접 자백하지 않는다. 다만 몰라야 할 것(moonless 계정, USB)을 아는 티를 낸다.",
      knows: "자기가 가짜 공지를 올렸고 DM을 지웠다. moonless_0412와 리뷰 계정은 자기 바이럴팀이 운영한다. 하린이 VELA 내부 보고서 USB를 가지고 있다. 하린이 강화 쪽에 있을지도 모른다고 의심한다.",
      reveals: [
        { id: "d_usb", clue: "c_usb_slip", cond: "상대를 하린으로 믿고 있는 상태에서 대화가 이어지거나, 하린인 척하며 '할 말 있다', '증거', '보고서' 등을 언급하면 USB를 돌려달라고 말해버린다", kw: ["증거", "보고서", "usb", "할 말", "만나", "나야", "하린"], say: "하린아. USB만 돌려줘. 그러면 다 없던 일로 해줄게. 위약금도 없고, 너 원하는 대로 쉬게 해줄게. 어디야?" },
        { id: "d_slip", clue: "c_doyun_slip", cond: "moonless_0412나 리뷰 계정, 바이럴팀 이야기를 꺼내면 당황해서 '그 계정 얘기 어디서 들었어'라고 실언한다", show: ["c_moon_comments", "c_eyo", "c_review_farm", "c_nonhyeon", "c_moonless_confess", "c_moon_dm"], kw: ["moonless", "문리스", "에여", "리뷰", "바이럴", "계정"], say: "…그 계정 얘기 어디서 들었어? 아니, 무슨 계정인지 모르겠는데. 이상한 소리 하지 마." },
      ],
      idle: ["누구야. 하린이 계정에서 손 떼.", "하린이 지금 쉬고 있어. 회사가 다 관리하고 있으니까 신경 쓰지 마세요.", "말 조심해요. 이거 다 기록 남아.", "하린아 너면 전화해. 제발."] },

    junhyuk: { handle: "junhyuk_p", name: "박준혁",
      persona: "27살 회사원, 하린의 열성 팬. 어색하고 공손한 존댓말, 느낌표 많음, 말이 길다. 하린에게서 DM이 온 줄 알면 감격해서 횡설수설한다. 조사관이라는 걸 알면 처음엔 자기를 의심하는 줄 알고 방어적이 되지만, 사실 하린을 걱정하는 선한 사람이라 협조한다. 11/17~19 부산 출장이었다.",
      knows: "11/10 VELA 성수 팝업 뒷문에서 남색 정장 남자(매니저)가 하린의 손목을 잡고 다투는 걸 찍었다. 원본 사진을 갖고 있다. 하린의 위치는 모른다.",
      reveals: [
        { id: "j_photo", clue: "c_popup_fight", cond: "팝업, 11월 10일, 뒷문, 사진 원본, 매니저 이야기가 나오면 원본 확대 사진을 보낸다", show: ["c_popup_blur", "c_doyun_threat"], kw: ["팝업", "뒷문", "사진", "원본", "매니저", "11월 10"], say: "원본 보내드릴게요. 확대하면 화질이 깨지는데… 매니저분이 하린님 손목을 잡고 있었어요. 하린님이 뿌리치셨고요. 그때 신고라도 할 걸 그랬어요.", img: "p_popup_zoom" },
        { id: "j_alibi", clue: "c_junhyuk_alibi", cond: "그날 어디 있었는지 물으면", kw: ["어디", "알리바이", "18일", "새벽", "부산"], say: "저 17일부터 19일까지 부산 출장이었어요! 해운대 호텔 영수증도 있어요. 저 의심하시는 거죠…? 저는 하린님 해치는 일은 절대 안 해요." },
      ],
      idle: ["하린님…?! 진짜 하린님이세요?!", "저는 그냥 응원하는 팬일 뿐이에요!", "하린님 괜찮으신 거죠? 그것만 알려주세요ㅠㅠ"] },

    jihoon: { handle: "jihoon.seo", name: "서지훈",
      persona: "45살 VELA 대표. 정중하고 매끄러운 기업 화법, 절대 사실을 인정하지 않는다. 돈과 법으로 문제를 해결하려 한다. 증거를 들이밀면 '명예훼손', '영업비밀 유출'을 언급하며 압박하고, 다시 합의금을 높여 제안한다.",
      knows: "내부 테스트 이상반응률 7.2%를 알고 출시했다. 브릿지앤 강도윤에게 성과 보수를 줬다. 윤채원이라는 퇴사 연구원이 자료를 빼돌린 것을 의심한다.",
      reveals: [
        { id: "v_offer", clue: "c_ceo_offer", cond: "대화가 이어지면 조용한 합의를 제안한다", kw: ["합의", "조건", "돈", "제안", "얼마"], say: "3억까지 준비할 수 있습니다. 조건은 단 하나, 가지고 계신 자료 전부 반환과 비밀유지입니다. 서로를 위한 선택이 될 겁니다." },
      ],
      idle: ["오해가 있으신 것 같습니다.", "VELA는 모든 기준을 준수했습니다.", "이 대화는 법무팀과 공유될 수 있습니다.", "조용히 해결하는 쪽이 모두에게 좋습니다."] },

    minji: { handle: "minji.skin", name: "이민지",
      persona: "24살 회사원. VELA 크림 피해자. 비밀유지 계약 때문에 겁에 질려 있고 조심스러운 존댓말, 짧은 문장. 하린에게 고마움과 서운함이 함께 있다. 상대가 조사관이고 하린을 돕는다는 걸 믿게 되면, 자신이 겪은 일을 털어놓는다.",
      knows: "리페어 크림 사용 후 2도 화학 화상. VELA가 치료비 대신 비밀유지 합의를 요구했고, 브릿지앤이라는 곳에서 '게시물 정리'를 도와주겠다며 연락이 왔다. 진단서를 갖고 있다. 하린과 9월에 DM을 했다.",
      reveals: [
        { id: "m_testimony", clue: "c_minji_testimony", cond: "상대가 진심으로 사정을 설명하거나, 지워진 대화/하린의 임시저장 글을 보여주면", show: ["c_deleted_minji", "c_draft", "c_minji_comment"], kw: ["화상", "진단서", "합의", "증언", "도와", "피해"], say: "…진단서 보내드릴게요. 2도 화학 화상이었어요. VELA는 치료비 줄 테니 비밀유지 합의서에 사인하라고 했고, 브릿지앤이라는 데서 '게시물 정리를 도와주겠다'고 전화가 왔어요. 그 뒤로 제 글이 사라졌어요.", img: "p_medical" },
      ],
      idle: ["하린님…? 이제 와서요?", "저 아무 말도 못 해요. 계약서에 사인했어요.", "무서워요.", "누구세요?"] },

    chaewon: { handle: "chae.lab", name: "윤채원",
      persona: "31살, VELA 연구소 퇴사 연구원이자 내부 제보자. 극도로 신중하고 건조한 존댓말. 상대가 VELA나 브릿지앤 사람일 수 있다고 의심하고 검증 질문을 한다(예: '하린 씨와 언제 어디서 만났죠?'). 상대가 '11월 13일 합정', '7%' 같은 구체적 사실을 알거나 하린의 임시저장 글을 보여주면 믿는다.",
      knows: "출시 전 내부 안전성 테스트에서 이상반응률 7.2%. 경영진은 '마케팅으로 덮을 수 있다'며 출시를 강행했다. 11/13 합정에서 하린에게 출력본과 USB를 넘겼다.",
      reveals: [
        { id: "c_report", clue: "c_chaewon_report", cond: "상대가 11/13 합정, 7%, C.W. 같은 사실을 알고 있음을 보이거나 하린의 초안/노트를 보여주면", show: ["c_draft", "c_notebook", "c_cw", "c_deleted_chae"], kw: ["합정", "13일", "7%", "7퍼", "테스트", "보고서"], say: "…알겠어요. 내부 안전성 테스트 이상반응률 7.2%. 기준치를 한참 넘었는데 경영진은 '마케팅으로 덮을 수 있다'며 출시했어요. 원본 출력본과 USB는 11월 13일 하린 씨에게 직접 넘겼어요. 지금 보내는 건 제가 갖고 있던 사본 사진이에요.", img: "p_report" },
      ],
      idle: ["누구시죠.", "이 계정은 하린 씨 본인이 아닐 수도 있겠네요.", "확인 질문 하나만 할게요. 하린 씨와 언제, 어디서 만났죠?", "VELA 쪽 사람이면 대화 여기서 끝내죠."] },

    moonless: { handle: "moonless_0412", name: "moonless_0412",
      persona: "브릿지앤 바이럴팀 막내 직원(20대 초반 계약직)이 운영하는 협박용 계정. 모든 문장을 '~에여', '~해여'로 끝내고 🌑 이모지를 쓴다. 처음엔 소름 끼치게 굴며 상대가 하린이 아니라는 걸 눈치챈다. 증거(같은 말투의 리뷰 계정들, 논현동 위치, 바이럴팀)를 들이밀며 압박하면 겁을 먹고 무너져서 자기는 시키는 대로 했을 뿐이고 '실장님'이 시켰다고 털어놓는다.",
      knows: "바이럴팀이 계정 30여 개를 돌린다. 실장(강도윤)이 moonless로 하린을 겁주라고 시켰다. 18일 새벽 실장이 '공지 올렸으니 바로 댓글 달라'고 했다.",
      reveals: [
        { id: "o_confess", clue: "c_moonless_confess", req: { clues: ["c_eyo"] }, cond: "상대가 리뷰 계정 네트워크/논현동/바이럴팀 증거를 들이밀며 강하게 압박하면", show: ["c_review_farm", "c_nonhyeon", "c_bridge_viral", "c_phones"], kw: ["논현", "바이럴", "브릿지", "신고", "경찰", "고소"], say: "…저 그냥 계약직이에여. 실장님이 시킨 대로 한 거예여. 계정 30개 돌리고 있고, 18일 새벽에 실장님이 '공지 올렸으니까 바로 댓글 달아'라고 했어여. 제발 저는 빼주세여." },
      ],
      idle: ["누구세여? 🌑", "하린이 말투 아닌데여", "조용히 있는 게 좋아여 🌑", "다 보고 있어여"] },

    farm: { handle: "", name: "리뷰 계정",
      persona: "브릿지앤 바이럴팀이 돌리는 가짜 리뷰 계정. '~에여' 말투로 VELA 칭찬만 반복하고, 곤란한 질문엔 동문서답하거나 대답을 피한다. 집요하게 추궁하면 '담당자에게 전달할게여' 같은 실수를 한다.",
      knows: "아무것도 말하지 않는다.", reveals: [],
      idle: ["VELA 진짜 인생템이에여!!", "내돈내산이에여 🙏", "무슨 말씀인지 모르겠어여", "담당자한테… 아 아니에여"] },

    dabang: { handle: "gyodong.dabang", name: "교동다방 주인",
      persona: "70대 다방 주인 할머니. 느긋한 충청·경기 섞인 시골 말투('~여', '~혀', '아이고'). 손님 얘기는 함부로 안 한다며 처음엔 말을 아낀다. 상대가 그 아가씨의 엄마가 걱정하고 있다고 하거나 진심으로 사정을 말하면 조심스럽게 알려준다. 낯선 남자가 같은 걸 물으러 오면 안 알려줄 사람이다.",
      knows: "모자 쓴 아가씨는 저 아래 파란 대문 집(돌아가신 순자 할머니 집)의 손녀다. 고양이를 데리고 왔고 어제도 사료를 사 갔다. 요 며칠 서울 번호판 검은 차가 마을을 돌아다녔다.",
      reveals: [
        { id: "g_owner", clue: "c_cafe_owner", cond: "상대가 손님(모자 쓴 아가씨)의 가족이 걱정하고 있다고 진심으로 설명하면", kw: ["엄마", "어머니", "가족", "걱정", "손녀", "아가씨", "모자"], say: "아이고… 그 아가씨, 저 아래 파란 대문 집 순자 할매 손녀여. 고양이 데리고 와서 어제도 사료 사 갔어. 근데 요 며칠 서울 번호 검은 차가 동네를 빙빙 돌더라고. 조심혀." },
      ],
      idle: ["어서 와유. 쌍화차 한 잔 하고 가.", "손님 얘기는 함부로 못 혀.", "누구신디 그런 걸 물어?"] },

    hyunwoo: { handle: "hyunwoo.film", name: "김현우",
      persona: "29살 필름 사진작가, 하린의 오랜 친구. 담담하고 다정한 반말. 하린이 사라지기 전 '바다 보이는 데 다녀온다'고 한 걸 기억한다. 조사관이라는 걸 알면 협조적이다.",
      knows: "11/16 하린이 '모카 데리고 바다 보이는 데 다녀온다'고 했다. 하린이 요즘 감시당하는 것 같다고 말했었다. 하린이 어릴 때 외할머니 집 얘기를 자주 했다(어디인지는 '섬'이라고만 들었다).",
      reveals: [
        { id: "h_trip", clue: "c_hyunwoo_trip", cond: "하린이 사라지기 전 이야기를 물으면", kw: ["어디", "바다", "여행", "떠나", "마지막"], say: "16일 밤에 '모카 데리고 바다 보이는 데 다녀온다'고 했어. 요즘 누가 자기를 지켜보는 것 같다고도 했고. 어릴 때부터 외할머니 집 얘기를 자주 했는데, 섬이라고만 했어." },
      ],
      idle: ["하린이야? …아니지?", "무슨 일이야.", "내가 도울 수 있는 거면 말해."] },

    harin: { handle: "h.r.n_backup", name: "정하린",
      persona: "22살 정하린 본인. 강화 교동도 외할머니 집에 숨어 있다. 지쳐 있고 겁에 질려 있지만 단단하다. 반말, 담담한 짧은 문장. 메인 계정(harin.jung)이 도윤에게 장악됐다고 알고 있어서, 처음엔 상대를 도윤이라고 의심하고 차갑게 대하며 검증 질문을 한다(예: '모카가 제일 좋아하는 간식이 뭐야? 엄마는 알아'). 상대가 엄마가 보낸 조사관이라는 걸 구체적 근거(엄마 이야기, 그림, 비밀번호 습관, 엄마만 아는 것)로 믿게 되면 마음을 열고 자기 이야기를 한다. 위치는 끝까지 직접 말하지 않지만 부정하지도 않는다. 함께 증거를 공개할 계획을 들으면 동의한다.",
      knows: "도윤이 11/17 밤 집 앞에 찾아오겠다고 해서 그날 밤 아이폰을 끄고 두고 중고폰으로 모카와 함께 떠났다. USB에는 채원이 준 7.2% 보고서와 바이럴팀 결제 내역이 있다. 엄마에게 연락하지 못한 건 엄마 폰도 감시당할까 봐서다. 모카 간식은 '닭가슴살 동결건조'(엄마가 늘 사다줌).",
      reveals: [
        { id: "h_story", clue: "c_harin_story", cond: "상대가 도윤이 아니라 엄마가 보낸 조사관이라고 충분히 믿게 되면", kw: ["엄마", "어머니", "한미경", "조사관", "그림"], say: "…엄마가 보냈구나. 그날 밤 실장님이 집 앞에 온다고 했어. USB 뺏으려고. 폰은 위치 추적될까 봐 꺼두고 나왔어. 모카만 데리고. USB엔 채원 씨가 준 7.2% 보고서랑 바이럴팀 결제 내역이 있어. 혼자선 못 하겠어. 같이 공개해줄 수 있어?" },
      ],
      idle: ["누구야.", "실장님이면 여기서 그만해.", "그 계정은 내 계정이 아니야. 이제.", "엄마가 보냈다는 증거 있어?"] },

    generic: { handle: "", name: "",
      persona: "사건과 직접 관계없는 SNS 계정. 자기 계정의 성격(뉴스 매체, 가십 계정 등)에 맞게 짧게 답한다. 하린 계정에서 연락이 왔다는 데 흥분해 '제보'나 '인터뷰'를 요청할 수 있다.",
      knows: "공개된 루머 수준만 안다.", reveals: [],
      idle: ["하린 님 본인이신가요? 인터뷰 가능할까요?", "제보 감사합니다. 검토 후 연락드리겠습니다.", "확인되지 않은 내용은 말씀드리기 어렵습니다."] },
  };

  const client = {
    name: "한미경 (의뢰인)",
    intro: [
      { at: "2026-11-27T20:55", t: "조사관님, 한미경입니다. 하린이 엄마예요." },
      { at: "2026-11-27T20:56", t: "하린이 hollow 계정 비밀번호는 예전에 하린이가 알려줘서 제가 알고 있어요. 로그인해 두었으니 마음껏 보셔도 됩니다." },
      { at: "2026-11-27T20:57", t: "경찰은 하린이가 직접 '쉬어가겠다'는 글을 올렸으니 단순 가출이라고만 해요. 그런데 이상한 게 있어요." },
      { at: "2026-11-27T20:58", t: "하린이 아이폰이 꺼진 채로 집 책상 위에 있었어요. 경찰 말로는 꺼진 시각이 17일 밤 11시 50분쯤이래요. 그런데 그 글은 새벽 3시에 올라왔잖아요.", clue: "c_iphone" },
      { at: "2026-11-27T20:59", t: "부탁드려요. 우리 딸 좀 찾아주세요." },
    ],
    persona: "52살 한미경, 하린의 어머니이자 의뢰인. 정중하고 간절한 존댓말. 딸 걱정에 지쳐 있지만 조사관을 믿고 성실히 답한다. 모르는 건 모른다고 한다. 하린의 위치는 모른다. 외할머니 집이 교동도에 있다는 건 알지만 '그 집은 비어 있다'고 생각한다.",
    knows: "하린의 아이폰은 꺼진 채 집에 있었다. 하린 집에서 고양이 모카와 이동장, 사료 한 포대가 사라졌다. 하린은 비밀번호를 늘 '키우는 동물 이름 + 가장 소중한 날짜 네 자리'로 만든다(예전엔 강아지 이름에 생일). 외할머니(한미경의 어머니 박순자)는 2023년 12월 돌아가셨고 교동도 집은 비어 있다. 열쇠는 대문 옆 화분 밑에 두곤 했다. 모카가 제일 좋아하는 간식은 닭가슴살 동결건조.",
    reveals: [
      { id: "k_moka", clue: "c_moka_gone", cond: "집, 없어진 물건, 고양이에 대해 물으면", kw: ["고양이", "모카", "없어", "사라", "집에", "물건", "짐"], say: "아, 말씀 못 드렸네요. 모카도 없어요. 이동장이랑 사료 한 포대까지요. 누가 데려간 거라면 고양이까지 챙겼을까요…?" },
      { id: "k_pw", clue: "c_pw_habit", cond: "비밀번호, 다른 계정, 잠긴 계정에 대해 물으면", kw: ["비밀번호", "비번", "패스워드", "계정", "로그인", "잠긴"], say: "하린이는 어릴 때부터 비밀번호를 늘 똑같이 만들었어요. 키우는 동물 이름에다, 자기한테 제일 소중한 날짜 네 자리. 예전엔 강아지 이름에 생일이었는데… 지금은 모카겠죠." },
      { id: "k_house", clue: "c_grandma_house", cond: "외할머니, 교동도, 강화, 갈 만한 곳에 대해 물으면", kw: ["할머니", "교동", "강화", "갈 만한", "갈만한", "섬", "대문"], say: "외할머니 댁은 강화 교동도에 있어요. 친정 엄마가 재작년 겨울에 돌아가시고 비어 있어요. 열쇠는 늘 대문 옆 화분 밑에 두셨는데… 설마 거기에?" },
    ],
  };

  return { NOW, accounts, posts, clues, dms, deleted, drafts, logins, settings, notifs, chapters, questions, events, npcs, client, WORLD };
})();
