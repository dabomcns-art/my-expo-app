export type Indicator = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export interface Translation {
  ko: string;
  en: string;
}

export interface Answer {
  text: Translation;
  type: Indicator;
}

export interface Question {
  id: number;
  question: Translation;
  answers: Answer[];
}

export const questions: Question[] = [
  {
    id: 1,
    question: { ko: "에너지를 재충전하기 위해 당신이 선호하는 방식은 무엇인가요?", en: "How do you prefer to recharge your energy?" },
    answers: [
      { text: { ko: "사람들과 어울리고 외부 활동을 하며 활력을 얻는다.", en: "I gain vitality by mingling with people and engaging in external activities." }, type: "E" },
      { text: { ko: "혼자만의 시간을 가지며 조용히 생각하고 휴식한다.", en: "I relax and think quietly by having time alone." }, type: "I" }
    ]
  },
  {
    id: 2,
    question: { ko: "새로운 프로젝트를 시작할 때 당신의 행동 방식은?", en: "When starting a new project, what is your approach?" },
    answers: [
      { text: { ko: "일단 실행에 옮기고, 행동하면서 배우고 수정해 나간다.", en: "I jump into action first, learning and adjusting as I go." }, type: "E" },
      { text: { ko: "충분히 고민하고 계획을 세운 뒤에 행동으로 옮긴다.", en: "I take action only after thorough reflection and planning." }, type: "I" }
    ]
  },
  {
    id: 3,
    question: { ko: "복잡한 문제에 직면했을 때 당신은 어떻게 해결하나요?", en: "How do you handle a complex problem?" },
    answers: [
      { text: { ko: "다른 사람들과 대화하고 논의하면서 생각을 정리한다.", en: "I organize my thoughts by talking and discussing with others." }, type: "E" },
      { text: { ko: "내면으로 집중하여 혼자서 깊게 분석하고 해답을 찾는다.", en: "I focus inward, analyzing deeply on my own to find the answer." }, type: "I" }
    ]
  },
  {
    id: 4,
    question: { ko: "새로운 정보를 받아들일 때, 당신이 더 신뢰하는 것은?", en: "When taking in new information, what do you trust more?" },
    answers: [
      { text: { ko: "직접 관찰할 수 있는 구체적인 사실과 세부 데이터.", en: "Concrete facts and detailed data that I can observe directly." }, type: "S" },
      { text: { ko: "숨겨진 의미, 전체적인 흐름, 그리고 미래의 가능성.", en: "Hidden meanings, overall patterns, and future possibilities." }, type: "N" }
    ]
  },
  {
    id: 5,
    question: { ko: "업무나 학습 시 당신이 더 선호하는 방식은?", en: "What is your preferred method of working or learning?" },
    answers: [
      { text: { ko: "명확한 순서와 실용적인 예시를 바탕으로 한 단계별 접근.", en: "A step-by-step approach based on clear sequences and practical examples." }, type: "S" },
      { text: { ko: "기존의 틀을 벗어난 이론적이고 창의적인 아이디어 탐구.", en: "Exploring theoretical and creative ideas outside the conventional framework." }, type: "N" }
    ]
  },
  {
    id: 6,
    question: { ko: "누군가 당신에게 상황을 설명할 때, 당신이 듣고 싶은 방식은?", en: "When someone explains a situation to you, how do you prefer to hear it?" },
    answers: [
      { text: { ko: "실제 일어난 사실을 정확하고 현실적으로 전달해주길 바란다.", en: "I want them to convey the actual facts accurately and realistically." }, type: "S" },
      { text: { ko: "사건의 배경이나 비유를 곁들여 큰 그림을 설명해주길 바란다.", en: "I prefer they explain the big picture, using background context or metaphors." }, type: "N" }
    ]
  },
  {
    id: 7,
    question: { ko: "중요한 결정을 내릴 때, 당신의 주된 판단 기준은?", en: "When making an important decision, what is your primary criterion?" },
    answers: [
      { text: { ko: "객관적인 논리와 인과 관계에 따른 합리성.", en: "Rationality based on objective logic and cause-and-effect relationships." }, type: "T" },
      { text: { ko: "관련된 사람들의 감정과 조화, 그리고 도덕적 가치.", en: "The emotions and harmony of the people involved, and moral values." }, type: "F" }
    ]
  },
  {
    id: 8,
    question: { ko: "친구가 업무적 실수로 힘들어할 때, 당신의 반응은?", en: "When a friend is struggling due to a mistake at work, what is your reaction?" },
    answers: [
      { text: { ko: "상황을 분석하여 문제의 원인과 실질적인 해결책을 제시한다.", en: "I analyze the situation to find the cause and offer practical solutions." }, type: "T" },
      { text: { ko: "상대방의 입장에서 감정에 깊이 공감하며 따뜻하게 위로한다.", en: "I deeply empathize with their feelings and offer warm comfort." }, type: "F" }
    ]
  },
  {
    id: 9,
    question: { ko: "타인을 평가할 때 당신이 더 높게 가치를 두는 덕목은?", en: "When evaluating others, which virtue do you value more highly?" },
    answers: [
      { text: { ko: "공정하고 일관된 원칙을 지키는 태도.", en: "Adherence to fair and consistent principles." }, type: "T" },
      { text: { ko: "상황에 맞게 이해하고 배려하는 유연한 태도.", en: "A flexible attitude of understanding and consideration adapted to the situation." }, type: "F" }
    ]
  },
  {
    id: 10,
    question: { ko: "일상 생활에서 당신의 라이프스타일은 어떠한가요?", en: "What is your lifestyle like in daily life?" },
    answers: [
      { text: { ko: "계획을 세우고 일정에 맞춰 체계적으로 움직이는 것을 선호한다.", en: "I prefer making plans and moving systematically according to a schedule." }, type: "J" },
      { text: { ko: "상황에 따라 유연하게 대처하며, 선택의 가능성을 열어둔다.", en: "I act flexibly depending on the situation and keep my options open." }, type: "P" }
    ]
  },
  {
    id: 11,
    question: { ko: "여행을 떠나기 전, 당신의 준비 방식은?", en: "How do you prepare before going on a trip?" },
    answers: [
      { text: { ko: "동선과 예산을 미리 확정하여 불확실성을 최소화한다.", en: "I finalize the route and budget in advance to minimize uncertainty." }, type: "J" },
      { text: { ko: "대략적인 목적지만 정하고, 그때의 기분에 따라 자유롭게 결정한다.", en: "I set a rough destination and make spontaneous decisions based on my mood." }, type: "P" }
    ]
  },
  {
    id: 12,
    question: { ko: "업무의 마감 기한이 주어졌을 때, 당신의 작업 방식은?", en: "Given a deadline for a task, what is your working style?" },
    answers: [
      { text: { ko: "마감일 훨씬 전부터 꾸준히 분배하여 여유롭게 마무리한다.", en: "I distribute the work steadily and finish leisurely well before the deadline." }, type: "J" },
      { text: { ko: "마감일이 다가올 때 솟아나는 집중력으로 몰아서 단기간에 완성한다.", en: "I use the burst of focus near the deadline to complete it in a short time." }, type: "P" }
    ]
  }
];
