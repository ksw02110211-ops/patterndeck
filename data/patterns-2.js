// pat_051 ~ pat_100 : 계획/의도(10) · 의견/대화(20) · 요청/상황/질문(20)
export const PATTERNS_PART_2 = [
  // ───────────── 계획/의도 ─────────────
  {
    id: "pat_051", category: "계획/의도",
    pattern: "I'm down to ~",
    meaning: "~하는 거 난 콜이야",
    tip: "친구 제안에 흔쾌히 OK. 'I'm down!'만 해도 '콜!'이에요.",
    examples: [
      { en: "I'm down to grab some tacos.", ko: "타코 먹으러 가는 거 콜." },
      { en: "I'm down to watch whatever.", ko: "난 아무거나 봐도 좋아." }
    ]
  },
  {
    id: "pat_052", category: "계획/의도",
    pattern: "I'm not gonna ~ anymore",
    meaning: "이제 ~ 안 할 거야",
    tip: "작심 선언용. anymore가 '이젠 끝'이라는 느낌을 줘요.",
    examples: [
      { en: "I'm not gonna stay up late anymore.", ko: "이제 늦게까지 안 잘 거야." },
      { en: "I'm not gonna check his page anymore.", ko: "이제 걔 SNS 안 들어갈 거야." }
    ]
  },
  {
    id: "pat_053", category: "계획/의도",
    pattern: "I should probably ~",
    meaning: "아무래도 ~해야겠지",
    tip: "하긴 해야 하는데 하기 싫을 때. probably가 미련을 담아요.",
    examples: [
      { en: "I should probably get going.", ko: "슬슬 가봐야겠다." },
      { en: "I should probably see a doctor.", ko: "아무래도 병원 가봐야겠지." }
    ]
  },
  {
    id: "pat_054", category: "계획/의도",
    pattern: "Let me ~ real quick",
    meaning: "잠깐 ~ 좀 할게",
    tip: "real quick을 붙이면 '금방 끝나'라는 양해가 돼요.",
    examples: [
      { en: "Let me check my schedule real quick.", ko: "잠깐 일정 좀 확인할게." },
      { en: "Let me change real quick.", ko: "얼른 옷 좀 갈아입을게." }
    ]
  },
  {
    id: "pat_055", category: "계획/의도",
    pattern: "I think I'll just ~",
    meaning: "난 그냥 ~할래",
    tip: "just 덕분에 '별거 말고 이 정도로 할게' 하는 편한 결정이 돼요.",
    examples: [
      { en: "I think I'll just stay home.", ko: "난 그냥 집에 있을래." },
      { en: "I think I'll just get a salad.", ko: "난 그냥 샐러드 먹을게." }
    ]
  },
  {
    id: "pat_056", category: "계획/의도",
    pattern: "I can't wait to ~",
    meaning: "빨리 ~하고 싶어",
    tip: "looking forward to보다 더 들뜬 감정이에요.",
    examples: [
      { en: "I can't wait to show you guys.", ko: "너희한테 빨리 보여주고 싶어." },
      { en: "I can't wait to get home and crash.", ko: "빨리 집에 가서 뻗고 싶다." }
    ]
  },
  {
    id: "pat_057", category: "계획/의도",
    pattern: "I'm saving up for ~",
    meaning: "~ 사려고 돈 모으는 중이야",
    tip: "save up은 '목표를 두고 차곡차곡 모으다'예요.",
    examples: [
      { en: "I'm saving up for a new laptop.", ko: "새 노트북 사려고 돈 모으는 중이야." },
      { en: "I'm saving up for a trip to Japan.", ko: "일본 여행 가려고 돈 모으고 있어." }
    ]
  },
  {
    id: "pat_058", category: "계획/의도",
    pattern: "I'm hoping to ~",
    meaning: "~할 수 있으면 좋겠어",
    tip: "'I want to'보다 겸손하고 희망 섞인 계획이에요.",
    examples: [
      { en: "I'm hoping to get off work early.", ko: "일찍 퇴근할 수 있으면 좋겠어." },
      { en: "I'm hoping to move out this year.", ko: "올해는 독립했으면 해." }
    ]
  },
  {
    id: "pat_059", category: "계획/의도",
    pattern: "There's no way I'm ~ing",
    meaning: "내가 ~할 일은 절대 없어",
    tip: "단호한 거절. 웃으면서 말하면 장난스러운 '절대 안 해'가 돼요.",
    examples: [
      { en: "There's no way I'm waking up at five.", ko: "내가 5시에 일어날 일은 절대 없어." },
      { en: "There's no way I'm paying that much.", ko: "그 돈 주고는 절대 안 사." }
    ]
  },
  {
    id: "pat_060", category: "계획/의도",
    pattern: "I'll figure out ~",
    meaning: "~는 내가 어떻게든 해볼게",
    tip: "지금은 몰라도 알아내서 해결하겠다는 뜻. 'figure it out'이 단골.",
    examples: [
      { en: "I'll figure out what to wear later.", ko: "뭐 입을지는 이따 정할게." },
      { en: "Don't stress, I'll figure out something.", ko: "걱정 마, 내가 어떻게든 해볼게." }
    ]
  },

  // ───────────── 의견/대화 ─────────────
  {
    id: "pat_061", category: "의견/대화",
    pattern: "I feel like + 문장",
    meaning: "왠지 ~인 것 같아",
    tip: "'I think'보다 부드러운 의견. 미국 젊은 층 입버릇 수준이에요.",
    examples: [
      { en: "I feel like this place is overrated.", ko: "여기 좀 과대평가된 것 같아." },
      { en: "I feel like we've met before.", ko: "우리 왠지 본 적 있는 것 같아." }
    ]
  },
  {
    id: "pat_062", category: "의견/대화",
    pattern: "Not gonna lie, ~",
    meaning: "솔직히 말해서 ~",
    tip: "글로는 'ngl'. 솔직 후기 꺼내기 전에 붙여요.",
    examples: [
      { en: "Not gonna lie, I cried at the end.", ko: "솔직히 마지막에 나 울었어." },
      { en: "Not gonna lie, this is really good.", ko: "솔직히 이거 진짜 맛있다." }
    ]
  },
  {
    id: "pat_063", category: "의견/대화",
    pattern: "The thing is, ~",
    meaning: "그게 말이지, ~",
    tip: "진짜 문제나 속사정을 꺼내기 직전에 뜸 들이는 말이에요.",
    examples: [
      { en: "The thing is, I already made plans.", ko: "그게 말이지, 나 선약이 있어." },
      { en: "I'd love to, but the thing is, I'm broke.", ko: "그러고 싶은데, 문제는 내가 거지라는 거야." }
    ]
  },
  {
    id: "pat_064", category: "의견/대화",
    pattern: "It depends on ~",
    meaning: "~에 따라 달라",
    tip: "바로 답하기 애매할 때. 그냥 'It depends.'만 해도 돼요.",
    examples: [
      { en: "It depends on the weather.", ko: "날씨 봐서." },
      { en: "It depends on how tired I am.", ko: "얼마나 피곤한지에 따라 달라." }
    ]
  },
  {
    id: "pat_065", category: "의견/대화",
    pattern: "I'm not sure if ~",
    meaning: "~인지 잘 모르겠어",
    tip: "'I don't know'보다 덜 무뚝뚝해요. 조심스러운 거절에도 써요.",
    examples: [
      { en: "I'm not sure if I can make it.", ko: "갈 수 있을지 잘 모르겠어." },
      { en: "I'm not sure if this looks good on me.", ko: "이게 나한테 어울리는지 모르겠어." }
    ]
  },
  {
    id: "pat_066", category: "의견/대화",
    pattern: "It turns out ~",
    meaning: "알고 보니 ~더라",
    tip: "썰 풀 때 반전 직전에 쓰는 필수 연결어예요.",
    examples: [
      { en: "It turns out he was lying.", ko: "알고 보니 걔가 거짓말한 거였어." },
      { en: "It turns out the store was closed.", ko: "알고 보니 가게가 문 닫았더라." }
    ]
  },
  {
    id: "pat_067", category: "의견/대화",
    pattern: "That's why ~",
    meaning: "그래서 ~한 거야",
    tip: "이유를 먼저 말한 뒤 결론을 '그러니까'로 묶어줘요.",
    examples: [
      { en: "That's why I don't drink coffee at night.", ko: "그래서 내가 밤에 커피를 안 마시는 거야." },
      { en: "That's why I told you to bring a jacket.", ko: "그러니까 내가 겉옷 챙기라고 했잖아." }
    ]
  },
  {
    id: "pat_068", category: "의견/대화",
    pattern: "What I mean is ~",
    meaning: "내 말은 ~라는 거야",
    tip: "오해가 생긴 것 같을 때 바로 고쳐 말하는 표현이에요.",
    examples: [
      { en: "What I mean is, you deserve better.", ko: "내 말은, 넌 더 좋은 대접 받을 자격이 있다는 거야." },
      { en: "What I mean is, we don't have to rush.", ko: "그러니까 내 말은, 서두를 필요 없다고." }
    ]
  },
  {
    id: "pat_069", category: "의견/대화",
    pattern: "If you ask me, ~",
    meaning: "내 생각을 말하자면 ~",
    tip: "안 물어봤어도 '내 의견은 말이야' 하고 끼어들 때 써요.",
    examples: [
      { en: "If you ask me, he's not worth it.", ko: "내가 보기엔 걘 그럴 가치 없어." },
      { en: "If you ask me, the first one looks better.", ko: "내 눈엔 첫 번째 게 더 나아." }
    ]
  },
  {
    id: "pat_070", category: "의견/대화",
    pattern: "I get what you mean, but ~",
    meaning: "무슨 말인지는 알겠는데 ~",
    tip: "먼저 공감하고 반박하는 안전한 순서. 싸움이 덜 나요.",
    examples: [
      { en: "I get what you mean, but it's too risky.", ko: "무슨 말인지 알겠는데, 너무 위험해." },
      { en: "I get what you mean, but I still want it.", ko: "알겠는데, 그래도 갖고 싶어." }
    ]
  },
  {
    id: "pat_071", category: "의견/대화",
    pattern: "It's not like ~",
    meaning: "~인 것도 아니잖아",
    tip: "별일 아니라고 변명하거나 따질 때. 'like'를 살짝 끌어 말해요.",
    examples: [
      { en: "It's not like I did it on purpose.", ko: "내가 일부러 그런 것도 아니잖아." },
      { en: "It's not like we're in a hurry.", ko: "우리가 급한 것도 아니고." }
    ]
  },
  {
    id: "pat_072", category: "의견/대화",
    pattern: "No wonder ~",
    meaning: "어쩐지 ~하더라",
    tip: "이유를 알게 된 순간 '그래서 그랬구나!' 하는 리액션이에요.",
    examples: [
      { en: "No wonder you're so tired.", ko: "어쩐지 너 엄청 피곤해 보이더라." },
      { en: "No wonder it's so cheap.", ko: "어쩐지 싸더라." }
    ]
  },
  {
    id: "pat_073", category: "의견/대화",
    pattern: "I was like, ~",
    meaning: "내가 완전 ~ 이랬잖아",
    tip: "그때 내 반응이나 속마음을 실감 나게 재연하는 썰 필수템.",
    examples: [
      { en: "I was like, \"Are you serious?\"", ko: "내가 완전 '진심이야?' 이랬잖아." },
      { en: "I saw the price and I was like, no way.", ko: "가격 보고 완전 '말도 안 돼' 했어." }
    ]
  },
  {
    id: "pat_074", category: "의견/대화",
    pattern: "Guess what? ~",
    meaning: "있잖아, 대박! ~",
    tip: "빅뉴스 터뜨리기 전 시선 끌기. 상대는 보통 'What?' 해줘요.",
    examples: [
      { en: "Guess what? I got the job!", ko: "있잖아, 나 합격했어!" },
      { en: "Guess what? I ran into my ex today.", ko: "대박 사건, 나 오늘 전 애인 마주쳤어." }
    ]
  },
  {
    id: "pat_075", category: "의견/대화",
    pattern: "You know how ~?",
    meaning: "~인 거 알지?",
    tip: "본론 전에 공통 배경을 깔아주는 말. 진짜 질문은 아니에요.",
    examples: [
      { en: "You know how I hate mornings?", ko: "나 아침 싫어하는 거 알지?" },
      { en: "You know how she's always late?", ko: "걔 맨날 늦는 거 알지?" }
    ]
  },
  {
    id: "pat_076", category: "의견/대화",
    pattern: "The best part is ~",
    meaning: "제일 좋은 건 ~라는 거야",
    tip: "제품 후기, 여행 브이로그의 하이라이트 멘트예요.",
    examples: [
      { en: "The best part is it's only ten bucks.", ko: "제일 좋은 건 만 원 조금 넘는다는 거야." },
      { en: "The best part is you can do it at home.", ko: "최고인 건 집에서 할 수 있다는 거." }
    ]
  },
  {
    id: "pat_077", category: "의견/대화",
    pattern: "I'm pretty sure ~",
    meaning: "~일걸, 거의 확실해",
    tip: "100%는 아니지만 꽤 자신 있을 때. pretty는 '꽤'예요.",
    examples: [
      { en: "I'm pretty sure I locked the door.", ko: "나 문 잠갔을걸." },
      { en: "I'm pretty sure it's closed on Mondays.", ko: "거기 월요일엔 쉴 거야, 아마." }
    ]
  },
  {
    id: "pat_078", category: "의견/대화",
    pattern: "I guess ~",
    meaning: "~인가 봐 / ~인 것 같네",
    tip: "내키지 않지만 인정하거나 추측할 때 힘 빼고 써요.",
    examples: [
      { en: "I guess I'm not going anywhere today.", ko: "오늘은 아무 데도 못 가겠네." },
      { en: "I guess you're right.", ko: "네 말이 맞나 보다." }
    ]
  },
  {
    id: "pat_079", category: "의견/대화",
    pattern: "I don't blame you for ~ing",
    meaning: "네가 ~한 거 이해해",
    tip: "'그럴 만해' 하고 친구 편 들어줄 때 딱 좋아요.",
    examples: [
      { en: "I don't blame you for being upset.", ko: "네가 화난 거 충분히 이해해." },
      { en: "I don't blame you for skipping it.", ko: "네가 빠진 것도 무리는 아니지." }
    ]
  },
  {
    id: "pat_080", category: "의견/대화",
    pattern: "Speaking of ~,",
    meaning: "~ 얘기가 나와서 말인데",
    tip: "대화 주제를 자연스럽게 옮기는 가장 쉬운 연결고리예요.",
    examples: [
      { en: "Speaking of food, are you hungry?", ko: "음식 얘기 나와서 말인데, 배 안 고파?" },
      { en: "Speaking of work, did your boss calm down?", ko: "회사 얘기 나온 김에, 너희 팀장 좀 잠잠해졌어?" }
    ]
  },

  // ───────────── 요청/상황/질문 ─────────────
  {
    id: "pat_081", category: "요청/상황/질문",
    pattern: "Can I get ~?",
    meaning: "~ 주세요",
    tip: "카페·식당 주문의 표준. 교과서의 'May I have'보다 훨씬 흔해요.",
    examples: [
      { en: "Can I get an iced latte with oat milk?", ko: "아이스 라테 오트밀크로 주세요." },
      { en: "Can I get the check, please?", ko: "계산서 좀 주세요." }
    ]
  },
  {
    id: "pat_082", category: "요청/상황/질문",
    pattern: "Do you mind if I ~?",
    meaning: "제가 ~해도 괜찮을까요?",
    tip: "괜찮다는 대답은 'No, go ahead.' Yes라고 하면 싫다는 뜻!",
    examples: [
      { en: "Do you mind if I sit here?", ko: "여기 앉아도 괜찮아요?" },
      { en: "Do you mind if I open the window?", ko: "창문 좀 열어도 될까?" }
    ]
  },
  {
    id: "pat_083", category: "요청/상황/질문",
    pattern: "Can you do me a favor and ~?",
    meaning: "부탁 하나만, ~ 좀 해줄래?",
    tip: "부탁을 예고하고 바로 내용까지 붙이는 실전형이에요.",
    examples: [
      { en: "Can you do me a favor and grab my charger?", ko: "부탁인데 내 충전기 좀 가져다줄래?" },
      { en: "Can you do me a favor and feed the cat?", ko: "미안한데 고양이 밥 좀 줄 수 있어?" }
    ]
  },
  {
    id: "pat_084", category: "요청/상황/질문",
    pattern: "How do I ~?",
    meaning: "~ 어떻게 해?",
    tip: "방법을 물을 때 가장 직관적. 길 찾기에도 그대로 써요.",
    examples: [
      { en: "How do I turn this thing off?", ko: "이거 어떻게 꺼?" },
      { en: "How do I get to the subway from here?", ko: "여기서 지하철역 어떻게 가요?" }
    ]
  },
  {
    id: "pat_085", category: "요청/상황/질문",
    pattern: "Do you happen to ~?",
    meaning: "혹시 ~해요?",
    tip: "happen to 하나로 '혹시'의 조심스러움이 생겨요.",
    examples: [
      { en: "Do you happen to have a charger?", ko: "혹시 충전기 있어?" },
      { en: "Do you happen to know her number?", ko: "혹시 걔 번호 알아?" }
    ]
  },
  {
    id: "pat_086", category: "요청/상황/질문",
    pattern: "Is it okay if ~?",
    meaning: "~해도 괜찮아?",
    tip: "허락을 구하는 가장 편한 말. 'Is it cool if ~?'도 많이 써요.",
    examples: [
      { en: "Is it okay if I bring a friend?", ko: "친구 한 명 데려가도 돼?" },
      { en: "Is it okay if we do it tomorrow?", ko: "그거 내일 해도 괜찮아?" }
    ]
  },
  {
    id: "pat_087", category: "요청/상황/질문",
    pattern: "What's the deal with ~?",
    meaning: "~는 대체 뭐야?",
    tip: "이상하거나 궁금한 상황의 속사정을 캐물을 때 써요.",
    examples: [
      { en: "What's the deal with those two?", ko: "쟤네 둘은 대체 무슨 사이야?" },
      { en: "What's the deal with all these boxes?", ko: "이 상자들은 다 뭐야?" }
    ]
  },
  {
    id: "pat_088", category: "요청/상황/질문",
    pattern: "How come ~?",
    meaning: "어째서 ~야?",
    tip: "Why보다 부드럽고 구어적. 뒤는 평서문 어순이에요.",
    examples: [
      { en: "How come you didn't tell me?", ko: "왜 나한테 말 안 했어?" },
      { en: "How come you're home so early?", ko: "어쩐 일로 이렇게 일찍 왔어?" }
    ]
  },
  {
    id: "pat_089", category: "요청/상황/질문",
    pattern: "Are you up for ~?",
    meaning: "~ 할 생각 있어?",
    tip: "가볍게 같이 하자고 떠보는 말. 거절해도 부담이 적어요.",
    examples: [
      { en: "Are you up for a movie tonight?", ko: "오늘 밤에 영화 한 편 어때?" },
      { en: "Are you up for grabbing drinks after work?", ko: "퇴근하고 한잔할래?" }
    ]
  },
  {
    id: "pat_090", category: "요청/상황/질문",
    pattern: "Let me know if ~",
    meaning: "~면 알려줘",
    tip: "대화 마무리에 붙이면 배려 있게 들려요.",
    examples: [
      { en: "Let me know if you need a ride.", ko: "태워줘야 하면 말해." },
      { en: "Let me know if anything changes.", ko: "뭐 바뀌면 알려줘." }
    ]
  },
  {
    id: "pat_091", category: "요청/상황/질문",
    pattern: "I was wondering if ~",
    meaning: "혹시 ~할 수 있을까 해서",
    tip: "과거형이지만 지금 하는 부탁. 조심스럽게 운 뗄 때 좋아요.",
    examples: [
      { en: "I was wondering if you could help me move.", ko: "혹시 이사 좀 도와줄 수 있나 해서." },
      { en: "I was wondering if you're free on Saturday.", ko: "토요일에 시간 있나 궁금해서." }
    ]
  },
  {
    id: "pat_092", category: "요청/상황/질문",
    pattern: "What are you up to ~?",
    meaning: "~ 뭐 해?",
    tip: "'What are you doing?'보다 편한 안부. 약속 잡기 전 떡밥.",
    examples: [
      { en: "What are you up to this weekend?", ko: "이번 주말에 뭐 해?" },
      { en: "Hey, what are you up to right now?", ko: "야, 지금 뭐 해?" }
    ]
  },
  {
    id: "pat_093", category: "요청/상황/질문",
    pattern: "How about ~?",
    meaning: "~는 어때?",
    tip: "대안을 툭 던질 때. 뒤에 명사나 -ing가 와요.",
    examples: [
      { en: "How about Friday instead?", ko: "대신 금요일은 어때?" },
      { en: "How about ordering chicken?", ko: "치킨 시키는 거 어때?" }
    ]
  },
  {
    id: "pat_094", category: "요청/상황/질문",
    pattern: "Any chance you could ~?",
    meaning: "혹시 ~해줄 수 있어?",
    tip: "'안 되면 말고' 느낌을 줘서 부탁하는 부담이 확 줄어요.",
    examples: [
      { en: "Any chance you could cover my shift?", ko: "혹시 내 근무 대신 서줄 수 있어?" },
      { en: "Any chance you could send me that photo?", ko: "그 사진 혹시 보내줄 수 있어?" }
    ]
  },
  {
    id: "pat_095", category: "요청/상황/질문",
    pattern: "Have you ever ~?",
    meaning: "~해본 적 있어?",
    tip: "뒤에는 과거분사. 대화를 여는 질문으로 최고예요.",
    examples: [
      { en: "Have you ever tried mint chocolate?", ko: "민트초코 먹어본 적 있어?" },
      { en: "Have you ever been to New York?", ko: "뉴욕 가본 적 있어?" }
    ]
  },
  {
    id: "pat_096", category: "요청/상황/질문",
    pattern: "What if ~?",
    meaning: "~면 어떡해? / ~하면 어때?",
    tip: "걱정과 제안 둘 다 가능. 억양과 맥락으로 구분해요.",
    examples: [
      { en: "What if it rains?", ko: "비 오면 어떡해?" },
      { en: "What if we just stay in?", ko: "우리 그냥 집에 있으면 어때?" }
    ]
  },
  {
    id: "pat_097", category: "요청/상황/질문",
    pattern: "Is there any way to ~?",
    meaning: "~할 방법 없을까?",
    tip: "환불·변경처럼 안 될 것 같은 걸 정중하게 물을 때 유용해요.",
    examples: [
      { en: "Is there any way to cancel this order?", ko: "이 주문 취소할 방법 없을까요?" },
      { en: "Is there any way to make it less spicy?", ko: "덜 맵게 해주실 수 있어요?" }
    ]
  },
  {
    id: "pat_098", category: "요청/상황/질문",
    pattern: "Do you want me to ~?",
    meaning: "내가 ~해줄까?",
    tip: "도움 제안의 기본. 편하게는 'Want me to ~?'로 줄여요.",
    examples: [
      { en: "Do you want me to pick you up?", ko: "내가 데리러 갈까?" },
      { en: "Do you want me to take a picture for you?", ko: "사진 찍어드릴까요?" }
    ]
  },
  {
    id: "pat_099", category: "요청/상황/질문",
    pattern: "Make sure you ~",
    meaning: "꼭 ~해",
    tip: "당부의 말. 유튜버의 'Make sure you subscribe'로 익숙하죠.",
    examples: [
      { en: "Make sure you bring your ID.", ko: "신분증 꼭 챙겨." },
      { en: "Make sure you try the garlic bread.", ko: "마늘빵은 꼭 먹어봐." }
    ]
  },
  {
    id: "pat_100", category: "요청/상황/질문",
    pattern: "There's something wrong with ~",
    meaning: "~가 좀 이상해",
    tip: "고장·오류를 설명할 때. 원인을 몰라도 바로 쓸 수 있어요.",
    examples: [
      { en: "There's something wrong with my phone.", ko: "내 폰이 좀 이상해." },
      { en: "I think there's something wrong with my order.", ko: "주문이 잘못 나온 것 같은데요." }
    ]
  }
];
