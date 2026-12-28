// pat_001 ~ pat_050 : 일상/습관(20) · 감정/상태(20) · 계획/의도(10)
export const PATTERNS_PART_1 = [
  // ───────────── 일상/습관 ─────────────
  {
    id: "pat_001", category: "일상/습관",
    pattern: "I'm about to ~",
    meaning: "막 ~하려던 참이야",
    tip: "진짜 '지금 바로' 할 때 써요. 전화받고 '나 막 나가려던 참'이 딱 이 느낌.",
    examples: [
      { en: "I'm about to head out. Need anything?", ko: "나 지금 막 나가려던 참이야. 뭐 필요한 거 있어?" },
      { en: "I'm about to eat, so I'll call you back.", ko: "나 이제 밥 먹으려던 참이라, 다시 전화할게." }
    ]
  },
  {
    id: "pat_002", category: "일상/습관",
    pattern: "I ended up ~ing",
    meaning: "어쩌다 보니 결국 ~했어",
    tip: "계획엔 없었는데 흘러가다 보니 그렇게 됐다는 뉘앙스예요.",
    examples: [
      { en: "I ended up staying up until 3.", ko: "결국 새벽 3시까지 안 잤어." },
      { en: "We ended up ordering pizza again.", ko: "우리 결국 또 피자 시켜 먹었어." }
    ]
  },
  {
    id: "pat_003", category: "일상/습관",
    pattern: "I'm used to ~ing",
    meaning: "~하는 거 익숙해",
    tip: "to 뒤에 동사원형 말고 -ing나 명사! 'used to ~(예전엔 ~했다)'와 달라요.",
    examples: [
      { en: "I'm used to waking up early now.", ko: "이제 일찍 일어나는 거 익숙해." },
      { en: "Don't worry, I'm used to eating alone.", ko: "걱정 마, 나 혼밥 익숙해." }
    ]
  },
  {
    id: "pat_004", category: "일상/습관",
    pattern: "I've been ~ing",
    meaning: "요즘 계속 ~하고 있어",
    tip: "얼마 전부터 지금까지 쭉 이어지는 근황을 말할 때 입에 붙는 표현이에요.",
    examples: [
      { en: "I've been working out a lot lately.", ko: "나 요즘 운동 진짜 많이 해." },
      { en: "I've been sleeping like garbage this week.", ko: "이번 주 내내 잠을 완전 설쳤어." }
    ]
  },
  {
    id: "pat_005", category: "일상/습관",
    pattern: "I tend to ~",
    meaning: "난 ~하는 편이야",
    tip: "'항상'이라고 단정하지 않고 내 성향을 부드럽게 말해요.",
    examples: [
      { en: "I tend to skip breakfast.", ko: "난 아침을 거르는 편이야." },
      { en: "I tend to overthink everything.", ko: "난 뭐든 너무 깊게 생각하는 편이야." }
    ]
  },
  {
    id: "pat_006", category: "일상/습관",
    pattern: "I'm trying to cut back on ~",
    meaning: "~ 좀 줄이려는 중이야",
    tip: "완전히 끊는 건 'quit', 줄이는 건 'cut back on'이에요.",
    examples: [
      { en: "I'm trying to cut back on coffee.", ko: "나 커피 좀 줄이려고 하는 중이야." },
      { en: "I'm trying to cut back on late-night snacks.", ko: "야식 좀 줄이려고 하고 있어." }
    ]
  },
  {
    id: "pat_007", category: "일상/습관",
    pattern: "I'm running out of ~",
    meaning: "~이 다 떨어져 가",
    tip: "아직 조금 남았을 때 써요. 완전히 없으면 'I'm out of ~'.",
    examples: [
      { en: "I'm running out of shampoo.", ko: "샴푸 거의 다 떨어졌어." },
      { en: "Hurry up, we're running out of time.", ko: "서둘러, 시간 얼마 안 남았어." }
    ]
  },
  {
    id: "pat_008", category: "일상/습관",
    pattern: "I can't go a day without ~",
    meaning: "~ 없인 하루도 못 버텨",
    tip: "브이로그에서 최애 아이템이나 습관 소개할 때 단골이에요.",
    examples: [
      { en: "I can't go a day without iced coffee.", ko: "난 아아 없이는 하루도 못 버텨." },
      { en: "I can't go a day without my skincare routine.", ko: "스킨케어 루틴 없이는 하루도 못 지나가." }
    ]
  },
  {
    id: "pat_009", category: "일상/습관",
    pattern: "I never get around to ~ing",
    meaning: "~해야지 하면서 도무지 못 하게 돼",
    tip: "하기 싫다기보다 자꾸 미뤄진다는 느낌이에요.",
    examples: [
      { en: "I never get around to cleaning my closet.", ko: "옷장 정리는 맨날 말만 하고 못 해." },
      { en: "I never get around to replying to those emails.", ko: "그 메일들 답장은 도무지 손이 안 가." }
    ]
  },
  {
    id: "pat_010", category: "일상/습관",
    pattern: "I'm in the middle of ~ing",
    meaning: "지금 한창 ~하는 중이야",
    tip: "'지금 바빠서 못 해'를 자연스럽게 돌려 말할 때 좋아요.",
    examples: [
      { en: "I'm in the middle of cooking. Can I text you later?", ko: "나 지금 한창 요리 중인데, 이따 문자해도 돼?" },
      { en: "Sorry, I'm in the middle of doing my makeup.", ko: "미안, 지금 한창 화장 중이야." }
    ]
  },
  {
    id: "pat_011", category: "일상/습관",
    pattern: "It takes me ~ to ...",
    meaning: "난 ...하는 데 ~ 걸려",
    tip: "내 기준 소요 시간을 말할 땐 'It takes me + 시간 + to 동사'.",
    examples: [
      { en: "It takes me an hour to get to work.", ko: "난 출근하는 데 한 시간 걸려." },
      { en: "It takes me forever to fall asleep.", ko: "난 잠드는 데 진짜 한참 걸려." }
    ]
  },
  {
    id: "pat_012", category: "일상/습관",
    pattern: "I always forget to ~",
    meaning: "맨날 ~하는 걸 깜빡해",
    tip: "forget to는 '할 일'을 까먹는 것, forget ~ing은 '한 일'을 까먹는 거예요.",
    examples: [
      { en: "I always forget to charge my phone.", ko: "난 맨날 폰 충전하는 걸 깜빡해." },
      { en: "I always forget to water my plants.", ko: "화분에 물 주는 걸 맨날 까먹어." }
    ]
  },
  {
    id: "pat_013", category: "일상/습관",
    pattern: "I'm on my way to ~",
    meaning: "~ 가는 길이야",
    tip: "집에 가는 길은 to 없이 'I'm on my way home'이라고 해요.",
    examples: [
      { en: "I'm on my way to the gym.", ko: "나 헬스장 가는 길이야." },
      { en: "I'm on my way to pick up my package.", ko: "택배 찾으러 가는 길이야." }
    ]
  },
  {
    id: "pat_014", category: "일상/습관",
    pattern: "The first thing I do is ~",
    meaning: "제일 먼저 하는 건 ~야",
    tip: "아침 루틴 브이로그의 시작 멘트. is 뒤에는 동사원형을 바로 붙여도 돼요.",
    examples: [
      { en: "The first thing I do is check my phone.", ko: "내가 제일 먼저 하는 건 폰 확인이야." },
      { en: "When I get home, the first thing I do is change into sweatpants.", ko: "집에 오면 제일 먼저 추리닝으로 갈아입어." }
    ]
  },
  {
    id: "pat_015", category: "일상/습관",
    pattern: "I'm not much of a ~",
    meaning: "난 ~ 스타일은 아니야",
    tip: "'싫어해'보다 훨씬 부드럽게 취향이 아니라고 말하는 방법이에요.",
    examples: [
      { en: "I'm not much of a morning person.", ko: "난 아침형 인간은 아니야." },
      { en: "I'm not much of a drinker.", ko: "나 술은 별로 안 마시는 편이야." }
    ]
  },
  {
    id: "pat_016", category: "일상/습관",
    pattern: "I spend way too much time ~ing",
    meaning: "~하는 데 시간을 너무 많이 써",
    tip: "way가 too much를 더 세게 만들어 줘요. 살짝 자책하는 톤.",
    examples: [
      { en: "I spend way too much time scrolling on my phone.", ko: "나 폰 보는 데 시간을 너무 많이 써." },
      { en: "I spend way too much time picking what to watch.", ko: "뭐 볼지 고르는 데 시간을 다 써." }
    ]
  },
  {
    id: "pat_017", category: "일상/습관",
    pattern: "I just got done ~ing",
    meaning: "방금 ~ 끝냈어",
    tip: "'I just finished ~'보다 더 말하듯 편한 느낌이에요.",
    examples: [
      { en: "I just got done working out.", ko: "방금 운동 끝났어." },
      { en: "I just got done doing the laundry.", ko: "방금 빨래 다 했어." }
    ]
  },
  {
    id: "pat_018", category: "일상/습관",
    pattern: "I'm all about ~",
    meaning: "난 완전 ~파야 / ~에 진심이야",
    tip: "내가 꽂혀 있고 중요하게 여기는 걸 신나게 말할 때 써요.",
    examples: [
      { en: "I'm all about comfy clothes.", ko: "난 무조건 편한 옷파야." },
      { en: "Lately I'm all about meal prepping.", ko: "요즘 나 밀프렙에 완전 진심이야." }
    ]
  },
  {
    id: "pat_019", category: "일상/습관",
    pattern: "I'm the type of person who ~",
    meaning: "난 ~하는 그런 사람이야",
    tip: "TMI로 내 성격 소개할 때 좋아요. who 뒤 동사는 보통 3인칭(-s).",
    examples: [
      { en: "I'm the type of person who sets five alarms.", ko: "난 알람을 다섯 개씩 맞추는 그런 사람이야." },
      { en: "I'm the type of person who orders the same thing every time.", ko: "난 갈 때마다 똑같은 것만 시키는 타입이야." }
    ]
  },
  {
    id: "pat_020", category: "일상/습관",
    pattern: "I've been really into ~",
    meaning: "요즘 ~에 푹 빠졌어",
    tip: "be into는 'like'보다 더 빠져 있는 상태예요. 근황 토크 필수.",
    examples: [
      { en: "I've been really into Korean BBQ lately.", ko: "요즘 삼겹살에 푹 빠졌어." },
      { en: "I've been really into journaling.", ko: "나 요즘 다이어리 쓰기에 꽂혔어." }
    ]
  },

  // ───────────── 감정/상태 ─────────────
  {
    id: "pat_021", category: "감정/상태",
    pattern: "I'm so done with ~",
    meaning: "~ 이제 진짜 질렸어",
    tip: "'더는 못 해먹겠다' 수준의 짜증. 친한 사이에서 써요.",
    examples: [
      { en: "I'm so done with this weather.", ko: "이 날씨 이제 진짜 지긋지긋해." },
      { en: "I'm so done with group projects.", ko: "조별 과제는 이제 진짜 질렸어." }
    ]
  },
  {
    id: "pat_022", category: "감정/상태",
    pattern: "I'm kind of ~",
    meaning: "나 좀 ~한 것 같아",
    tip: "말할 땐 'kinda'로 뭉개져요. 감정을 살짝 눌러서 표현할 때.",
    examples: [
      { en: "I'm kind of hungry. Are you?", ko: "나 좀 배고픈데. 넌?" },
      { en: "I'm kind of nervous about tomorrow.", ko: "내일 일 때문에 좀 떨려." }
    ]
  },
  {
    id: "pat_023", category: "감정/상태",
    pattern: "I feel like ~ing",
    meaning: "~하고 싶은 기분이야",
    tip: "'I want to'보다 '왠지 땡긴다'는 느낌이에요.",
    examples: [
      { en: "I feel like eating something spicy.", ko: "뭔가 매운 게 땡겨." },
      { en: "I don't feel like going out today.", ko: "오늘은 나가기 싫어." }
    ]
  },
  {
    id: "pat_024", category: "감정/상태",
    pattern: "I'm not in the mood for ~",
    meaning: "지금 ~할 기분 아니야",
    tip: "뒤에는 명사가 와요. 동사를 쓸 땐 'in the mood to ~'.",
    examples: [
      { en: "I'm not in the mood for jokes right now.", ko: "지금 농담 받아줄 기분 아니야." },
      { en: "I'm not in the mood for a big dinner.", ko: "저녁을 거하게 먹고 싶진 않아." }
    ]
  },
  {
    id: "pat_025", category: "감정/상태",
    pattern: "I can't stop ~ing",
    meaning: "자꾸 ~하게 돼 / ~를 멈출 수가 없어",
    tip: "중독성 있는 노래, 과자, 드라마 얘기할 때 딱이에요.",
    examples: [
      { en: "I can't stop listening to this song.", ko: "이 노래 자꾸 듣게 돼." },
      { en: "I can't stop thinking about that ending.", ko: "그 결말이 자꾸 생각나." }
    ]
  },
  {
    id: "pat_026", category: "감정/상태",
    pattern: "I'm freaking out about ~",
    meaning: "~ 때문에 완전 멘붕이야",
    tip: "불안해서든 신나서든 감정이 폭발할 때 써요. 상황으로 구분돼요.",
    examples: [
      { en: "I'm freaking out about my presentation.", ko: "발표 때문에 완전 멘붕이야." },
      { en: "I'm freaking out about our trip next week!", ko: "다음 주 여행 생각에 벌써 난리 났어!" }
    ]
  },
  {
    id: "pat_027", category: "감정/상태",
    pattern: "I'm wiped out from ~",
    meaning: "~했더니 완전 녹초야",
    tip: "'tired'보다 훨씬 센 '방전' 상태. 'I'm beat'도 비슷해요.",
    examples: [
      { en: "I'm wiped out from all that walking.", ko: "그렇게 걸었더니 완전 녹초야." },
      { en: "I'm wiped out from back-to-back meetings.", ko: "회의를 연달아 했더니 진이 다 빠졌어." }
    ]
  },
  {
    id: "pat_028", category: "감정/상태",
    pattern: "I'm dying to ~",
    meaning: "~하고 싶어 죽겠어",
    tip: "한국어 '~해 죽겠다'처럼 과장해서 간절함을 표현해요.",
    examples: [
      { en: "I'm dying to try that new cafe.", ko: "그 새로 생긴 카페 가보고 싶어 죽겠어." },
      { en: "I'm dying to know what happened.", ko: "무슨 일이 있었는지 궁금해 죽겠어." }
    ]
  },
  {
    id: "pat_029", category: "감정/상태",
    pattern: "It drives me crazy when ~",
    meaning: "~하면 진짜 미치겠어",
    tip: "짜증 포인트를 말할 때. 'drives me nuts'도 똑같이 써요.",
    examples: [
      { en: "It drives me crazy when people chew loudly.", ko: "사람들이 쩝쩝거리면 진짜 미치겠어." },
      { en: "It drives me crazy when my Wi-Fi keeps cutting out.", ko: "와이파이가 계속 끊기면 돌아버리겠어." }
    ]
  },
  {
    id: "pat_030", category: "감정/상태",
    pattern: "I'm so glad ~",
    meaning: "~해서 진짜 다행이야 / 너무 좋아",
    tip: "안도와 기쁨을 함께 담아요. 뒤에 문장을 바로 붙이면 돼요.",
    examples: [
      { en: "I'm so glad you came.", ko: "네가 와줘서 너무 좋아." },
      { en: "I'm so glad it's finally Friday.", ko: "드디어 금요일이라 진짜 다행이야." }
    ]
  },
  {
    id: "pat_031", category: "감정/상태",
    pattern: "I can't believe ~",
    meaning: "~라니 말도 안 돼",
    tip: "놀람, 감탄, 어이없음 다 가능. 톤이 감정을 정해요.",
    examples: [
      { en: "I can't believe it's already December.", ko: "벌써 12월이라니 말도 안 돼." },
      { en: "I can't believe you remembered!", ko: "그걸 기억하고 있었다니!" }
    ]
  },
  {
    id: "pat_032", category: "감정/상태",
    pattern: "I feel bad for ~",
    meaning: "~가 너무 안됐어 / ~에게 미안해",
    tip: "남의 일에 마음 쓰일 때. 내 행동이 미안하면 'I feel bad about ~'.",
    examples: [
      { en: "I feel bad for him. He studied so hard.", ko: "걔 너무 안됐어. 진짜 열심히 공부했는데." },
      { en: "I feel bad for leaving my dog alone all day.", ko: "강아지를 하루 종일 혼자 둬서 미안해." }
    ]
  },
  {
    id: "pat_033", category: "감정/상태",
    pattern: "I'm stressed out about ~",
    meaning: "~ 때문에 스트레스 받아",
    tip: "out을 붙이면 '스트레스에 절어 있다'는 구어 느낌이 살아나요.",
    examples: [
      { en: "I'm so stressed out about money right now.", ko: "지금 돈 때문에 스트레스 장난 아니야." },
      { en: "I'm stressed out about moving next month.", ko: "다음 달 이사 때문에 스트레스 받아." }
    ]
  },
  {
    id: "pat_034", category: "감정/상태",
    pattern: "It feels so good to ~",
    meaning: "~하니까 진짜 살 것 같아",
    tip: "개운함, 후련함을 느낀 순간에 감탄처럼 써요.",
    examples: [
      { en: "It feels so good to be home.", ko: "집에 오니까 살 것 같아." },
      { en: "It feels so good to finally sleep in.", ko: "드디어 늦잠 자니까 진짜 좋다." }
    ]
  },
  {
    id: "pat_035", category: "감정/상태",
    pattern: "I'm having a hard time ~ing",
    meaning: "~하는 게 요즘 너무 힘들어",
    tip: "'can't'라고 하기 전에, 애먹고 있다는 걸 솔직하게 말하는 표현.",
    examples: [
      { en: "I'm having a hard time focusing today.", ko: "오늘 집중이 너무 안 돼." },
      { en: "I'm having a hard time getting out of bed.", ko: "요즘 침대에서 나오기가 너무 힘들어." }
    ]
  },
  {
    id: "pat_036", category: "감정/상태",
    pattern: "I could really use ~",
    meaning: "지금 ~이 진짜 절실해",
    tip: "'I need'보다 은근하면서도 간절해요. 커피, 휴가에 자주 써요.",
    examples: [
      { en: "I could really use a coffee right now.", ko: "지금 커피 한 잔이 진짜 절실해." },
      { en: "I could really use a day off.", ko: "하루만 진짜 쉬고 싶다." }
    ]
  },
  {
    id: "pat_037", category: "감정/상태",
    pattern: "I'm starting to ~",
    meaning: "슬슬 ~하기 시작했어",
    tip: "감정이나 상태가 막 변하는 순간을 잡아주는 표현이에요.",
    examples: [
      { en: "I'm starting to get sleepy.", ko: "슬슬 졸리기 시작해." },
      { en: "I'm starting to like this neighborhood.", ko: "이 동네가 점점 좋아지고 있어." }
    ]
  },
  {
    id: "pat_038", category: "감정/상태",
    pattern: "I'm so ready for ~",
    meaning: "얼른 ~ 왔으면 좋겠어",
    tip: "'준비됐다'가 아니라 '간절히 기다린다'는 뜻으로 많이 써요.",
    examples: [
      { en: "I'm so ready for the weekend.", ko: "얼른 주말이나 왔으면 좋겠다." },
      { en: "I'm so ready for spring.", ko: "빨리 봄 좀 왔으면." }
    ]
  },
  {
    id: "pat_039", category: "감정/상태",
    pattern: "I'm bummed that ~",
    meaning: "~라서 너무 아쉬워",
    tip: "'sad'보다 가볍게 '아 김샜다' 하는 실망감이에요.",
    examples: [
      { en: "I'm bummed that the show got canceled.", ko: "그 프로 폐지돼서 너무 아쉬워." },
      { en: "I'm so bummed that you can't make it.", ko: "네가 못 온다니 진짜 아쉽다." }
    ]
  },
  {
    id: "pat_040", category: "감정/상태",
    pattern: "I'm obsessed with ~",
    meaning: "~에 완전 꽂혔어",
    tip: "원어민 브이로거 최애 소개 멘트. 부정적인 '집착'이 아니에요.",
    examples: [
      { en: "I'm obsessed with this lip balm.", ko: "나 이 립밤에 완전 꽂혔어." },
      { en: "I'm obsessed with that show right now.", ko: "요즘 그 드라마에 완전 빠져 있어." }
    ]
  },

  // ───────────── 계획/의도 ─────────────
  {
    id: "pat_041", category: "계획/의도",
    pattern: "I'm gonna ~",
    meaning: "나 ~할 거야",
    tip: "going to의 구어형. 일상 대화에선 거의 항상 '거너'로 말해요.",
    examples: [
      { en: "I'm gonna take a quick nap.", ko: "나 잠깐 낮잠 좀 잘게." },
      { en: "I'm gonna show you what I got today.", ko: "오늘 뭐 샀는지 보여줄게." }
    ]
  },
  {
    id: "pat_042", category: "계획/의도",
    pattern: "I'm thinking about ~ing",
    meaning: "~할까 생각 중이야",
    tip: "아직 결정 전! 상대 의견을 슬쩍 떠볼 때도 좋아요.",
    examples: [
      { en: "I'm thinking about dyeing my hair.", ko: "나 염색할까 생각 중이야." },
      { en: "I'm thinking about quitting my job.", ko: "일 그만둘까 고민 중이야." }
    ]
  },
  {
    id: "pat_043", category: "계획/의도",
    pattern: "I've been meaning to ~",
    meaning: "~해야지 해야지 하고 있었어",
    tip: "미뤄온 일을 드디어 말 꺼낼 때. 연락 못 한 친구에게 자주 써요.",
    examples: [
      { en: "I've been meaning to text you!", ko: "안 그래도 연락해야지 했었어!" },
      { en: "I've been meaning to try that recipe.", ko: "그 레시피 해본다 해본다 하고 있었어." }
    ]
  },
  {
    id: "pat_044", category: "계획/의도",
    pattern: "I'm supposed to ~",
    meaning: "원래 ~하기로 돼 있어",
    tip: "약속이나 의무가 있는데, 안 지킬 수도 있다는 뉘앙스가 살짝 있어요.",
    examples: [
      { en: "I'm supposed to meet Jake at seven.", ko: "7시에 제이크 만나기로 돼 있어." },
      { en: "I'm supposed to be on a diet.", ko: "나 원래 다이어트 중이어야 하는데." }
    ]
  },
  {
    id: "pat_045", category: "계획/의도",
    pattern: "I was gonna ~, but ...",
    meaning: "~하려고 했는데 ...",
    tip: "약속 취소나 핑계의 만능 문장. but 뒤에 이유를 붙여요.",
    examples: [
      { en: "I was gonna go, but I got too tired.", ko: "가려고 했는데 너무 피곤해졌어." },
      { en: "I was gonna cook, but I just ordered in.", ko: "요리하려다가 그냥 시켜 먹었어." }
    ]
  },
  {
    id: "pat_046", category: "계획/의도",
    pattern: "I might ~",
    meaning: "~할 수도 있어",
    tip: "확률 반반. 'maybe I will'보다 훨씬 자주 들려요.",
    examples: [
      { en: "I might stay in tonight.", ko: "오늘 밤은 그냥 집에 있을지도." },
      { en: "I might swing by later.", ko: "이따 잠깐 들를 수도 있어." }
    ]
  },
  {
    id: "pat_047", category: "계획/의도",
    pattern: "I'm trying to ~",
    meaning: "~해보려고 하는 중이야",
    tip: "구어에선 'tryna'. 목표나 요즘 노력 중인 걸 말할 때 써요.",
    examples: [
      { en: "I'm trying to get in shape.", ko: "몸 좀 만들어 보려고 하는 중이야." },
      { en: "I'm trying to save money this month.", ko: "이번 달은 돈 좀 아껴보려고." }
    ]
  },
  {
    id: "pat_048", category: "계획/의도",
    pattern: "I'm planning on ~ing",
    meaning: "~할 생각이야",
    tip: "'plan to'도 되지만 말할 땐 'planning on ~ing'가 아주 흔해요.",
    examples: [
      { en: "I'm planning on sleeping all weekend.", ko: "주말 내내 잠만 잘 생각이야." },
      { en: "I'm planning on visiting my parents next week.", ko: "다음 주에 부모님 뵈러 갈 생각이야." }
    ]
  },
  {
    id: "pat_049", category: "계획/의도",
    pattern: "I'm looking forward to ~",
    meaning: "~ 진짜 기대돼",
    tip: "to 뒤에 명사나 -ing. 친구끼린 'so'를 넣어 더 신나게.",
    examples: [
      { en: "I'm so looking forward to the concert.", ko: "콘서트 진짜 기대돼." },
      { en: "I'm looking forward to seeing you guys.", ko: "너희 볼 생각에 설레." }
    ]
  },
  {
    id: "pat_050", category: "계획/의도",
    pattern: "I gotta ~",
    meaning: "나 ~해야 돼",
    tip: "have got to의 줄임. 자리를 뜰 때 'I gotta go'가 대표적이에요.",
    examples: [
      { en: "I gotta run. Talk later!", ko: "나 빨리 가야 돼. 나중에 얘기해!" },
      { en: "I gotta get up early tomorrow.", ko: "내일 일찍 일어나야 돼." }
    ]
  }
];
