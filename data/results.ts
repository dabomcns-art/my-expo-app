export interface Translation {
  ko: string;
  en: string;
}

export interface MBTIResult {
  mbti: string;
  title: Translation;
  description: Translation;
  traits: Translation[];
  goodMatch: string;
  badMatch: string;
  image: string;
}

export const mbtiResults: Record<string, MBTIResult> = {
  ISTJ: {
    mbti: "ISTJ",
    title: { ko: "조직적인 실무자 (The Inspector)", en: "The Inspector" },
    description: { ko: "조용하고 실용적이며, 체계적이고 목표 지향적입니다. 구체적인 사실을 바탕으로 논리적인 결정을 내리며, 체계적인 환경에서 정보를 가장 잘 습득합니다.", en: "Quiet, practical, and highly organized. You make logical decisions based on concrete facts and thrive in structured environments." },
    traits: [{ ko: "체계적", en: "Systematic" }, { ko: "사실 중심", en: "Fact-oriented" }, { ko: "책임감", en: "Responsible" }, { ko: "실용적 논리", en: "Practical Logic" }],
    goodMatch: "ESFP, ESTP", badMatch: "INFP, ENFP",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ISTJ&backgroundColor=b6e3f4"
  },
  ISFJ: {
    mbti: "ISFJ",
    title: { ko: "헌신적인 수호자 (The Protector)", en: "The Protector" },
    description: { ko: "겸손하고 성실하며, 타인의 감정을 세심하게 살핍니다. 과거의 경험을 바탕으로 현실적인 도움을 주는 것을 선호합니다.", en: "Humble, sincere, and keenly observant of others' feelings. You prefer providing practical help based on past experiences." },
    traits: [{ ko: "세심한 관찰자", en: "Keen Observer" }, { ko: "헌신적", en: "Dedicated" }, { ko: "관계 중시", en: "Relationship-focused" }, { ko: "경험 기반", en: "Experience-based" }],
    goodMatch: "ESFP, ESTP", badMatch: "INFP, ENFP",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ISFJ&backgroundColor=ffdfbf"
  },
  INFJ: {
    mbti: "INFJ",
    title: { ko: "통찰력 있는 조언자 (The Advocate)", en: "The Advocate" },
    description: { ko: "풍부한 상상력과 깊은 통찰력을 지녔으며, 타인의 동기를 이해하는 데 탁월합니다.", en: "Imaginative and deeply insightful, excelling at understanding people's motives." },
    traits: [{ ko: "이상주의", en: "Idealistic" }, { ko: "통찰력", en: "Insightful" }, { ko: "이타적", en: "Altruistic" }, { ko: "미래 지향적", en: "Future-oriented" }],
    goodMatch: "ENFP, ENTP", badMatch: "ISTP, ESTP",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=INFJ&backgroundColor=c0aede"
  },
  INTJ: {
    mbti: "INTJ",
    title: { ko: "전략적인 설계자 (The Architect)", en: "The Architect" },
    description: { ko: "논리적이고 객관적이며, 복잡한 시스템이나 이론적 패턴을 분석하는 데 뛰어납니다.", en: "Logical and objective, excelling at analyzing complex systems and theoretical patterns." },
    traits: [{ ko: "전략적 사고", en: "Strategic Thinking" }, { ko: "분석적", en: "Analytical" }, { ko: "독립적", en: "Independent" }, { ko: "개념적 이해", en: "Conceptual Understanding" }],
    goodMatch: "ENFP, ENTP", badMatch: "ISFJ, ESFJ",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=INTJ&backgroundColor=b6e3f4"
  },
  ISTP: {
    mbti: "ISTP",
    title: { ko: "객관적인 탐험가 (The Crafter)", en: "The Crafter" },
    description: { ko: "독립적이고 관찰력이 뛰어나며, 상황에 대한 뛰어난 적응력을 갖추고 있습니다.", en: "Highly independent and observant with excellent adaptability." },
    traits: [{ ko: "적응력", en: "Adaptability" }, { ko: "객관적 관찰", en: "Objective Observation" }, { ko: "문제 해결", en: "Problem Solving" }, { ko: "행동 지향", en: "Action-oriented" }],
    goodMatch: "ESTJ, ENTJ", badMatch: "INFP, ENFP",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ISTP&backgroundColor=d1d4f9"
  },
  ISFP: {
    mbti: "ISFP",
    title: { ko: "따뜻한 예술가 (The Artist)", en: "The Artist" },
    description: { ko: "현재의 순간을 즐기며, 자발적이고 유연한 태도를 지녔습니다.", en: "You live in the moment with a spontaneous and flexible attitude." },
    traits: [{ ko: "유연성", en: "Flexibility" }, { ko: "미적 감각", en: "Aesthetic Sense" }, { ko: "온화함", en: "Gentle" }, { ko: "경험 중심", en: "Experience-centric" }],
    goodMatch: "ENFJ, ESFJ", badMatch: "INFP, ENFP",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ISFP&backgroundColor=ffd5dc"
  },
  INFP: {
    mbti: "INFP",
    title: { ko: "창의적인 중재자 (The Mediator)", en: "The Mediator" },
    description: { ko: "자신의 가치관과 이상을 중요하게 여기며, 타인의 성장을 돕는 데 깊은 의미를 둡니다.", en: "You deeply value your ideals and find great meaning in helping others grow." },
    traits: [{ ko: "가치 지향", en: "Value-oriented" }, { ko: "독창성", en: "Originality" }, { ko: "공감 능력", en: "Empathy" }, { ko: "의미 추구", en: "Meaning-seeking" }],
    goodMatch: "ENFJ, ENTJ", badMatch: "ISTJ, ESTJ",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=INFP&backgroundColor=ffdfbf"
  },
  INTP: {
    mbti: "INTP",
    title: { ko: "논리적인 사색가 (The Thinker)", en: "The Thinker" },
    description: { ko: "복잡한 원리와 시스템을 이해하려는 지적 호기심이 강합니다.", en: "Driven by intellectual curiosity to understand complex principles and systems." },
    traits: [{ ko: "지적 호기심", en: "Intellectual Curiosity" }, { ko: "논리적 분석", en: "Logical Analysis" }, { ko: "비판적 사고", en: "Critical Thinking" }, { ko: "시스템적 이해", en: "Systematic Understanding" }],
    goodMatch: "ENTJ, ESTJ", badMatch: "ESFJ, ISFJ",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=INTP&backgroundColor=c0aede"
  },
  ESTP: {
    mbti: "ESTP",
    title: { ko: "역동적인 활동가 (The Persuader)", en: "The Persuader" },
    description: { ko: "에너지가 넘치고 상황 판단이 빠르며, 즉각적으로 문제를 해결합니다.", en: "Energetic and quick to assess situations, solving problems immediately." },
    traits: [{ ko: "역동성", en: "Dynamic" }, { ko: "순발력", en: "Resourcefulness" }, { ko: "현실 파악", en: "Reality Awareness" }, { ko: "실행력", en: "Execution" }],
    goodMatch: "ISTJ, ISFJ", badMatch: "INFP, ENFP",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ESTP&backgroundColor=d1d4f9"
  },
  ESFP: {
    mbti: "ESFP",
    title: { ko: "열정적인 분위기 메이커 (The Performer)", en: "The Performer" },
    description: { ko: "사교적이고 현재의 즐거움을 중시하며, 사람들과의 상호작용을 통해 에너지를 얻습니다.", en: "Social and focused on present enjoyment, gaining energy through interaction." },
    traits: [{ ko: "사교성", en: "Sociability" }, { ko: "낙천주의", en: "Optimism" }, { ko: "활동적", en: "Active" }, { ko: "실용적 참여", en: "Practical Participation" }],
    goodMatch: "ISFJ, ISTJ", badMatch: "INFP, ENFP",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ESFP&backgroundColor=ffd5dc"
  },
  ENFP: {
    mbti: "ENFP",
    title: { ko: "창의적인 열정가 (The Champion)", en: "The Champion" },
    description: { ko: "혁신적인 아이디어와 사람에 대한 깊은 열정을 지녔습니다.", en: "You possess deep passion for people and innovative ideas." },
    traits: [{ ko: "혁신성", en: "Innovativeness" }, { ko: "열정", en: "Passion" }, { ko: "의사소통", en: "Communication" }, { ko: "창의적 비전", en: "Creative Vision" }],
    goodMatch: "INFJ, INTJ", badMatch: "ISTJ, ESTJ",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ENFP&backgroundColor=ffdfbf"
  },
  ENTP: {
    mbti: "ENTP",
    title: { ko: "혁신적인 탐구자 (The Debater)", en: "The Debater" },
    description: { ko: "창의적인 문제 해결사로, 복잡한 문제에 대한 새로운 해결책을 찾는 것을 즐깁니다.", en: "A creative problem-solver who enjoys finding novel solutions to complex issues." },
    traits: [{ ko: "창의적 문제해결", en: "Creative Problem Solving" }, { ko: "지적 도전", en: "Intellectual Challenge" }, { ko: "다각적 관점", en: "Multi-perspective" }, { ko: "개방성", en: "Open-mindedness" }],
    goodMatch: "INFJ, INTJ", badMatch: "ISFJ, ESFJ",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ENTP&backgroundColor=c0aede"
  },
  ESTJ: {
    mbti: "ESTJ",
    title: { ko: "체계적인 관리자 (The Director)", en: "The Director" },
    description: { ko: "논리적이고 체계적이며, 규칙과 효율성을 중시합니다.", en: "Logical, systematic, and focused on rules and efficiency." },
    traits: [{ ko: "체계성", en: "Systematic" }, { ko: "효율성", en: "Efficiency" }, { ko: "결단력", en: "Decisiveness" }, { ko: "논리적 실행", en: "Logical Execution" }],
    goodMatch: "ISTP, INTP", badMatch: "INFP, ENFP",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ESTJ&backgroundColor=b6e3f4"
  },
  ESFJ: {
    mbti: "ESFJ",
    title: { ko: "친선적인 협력자 (The Caregiver)", en: "The Caregiver" },
    description: { ko: "타인의 감정과 요구에 매우 민감하며, 조화로운 협력을 이끌어냅니다.", en: "Highly sensitive to others' emotions and needs, fostering harmonious cooperation." },
    traits: [{ ko: "책임감", en: "Responsibility" }, { ko: "공감 능력", en: "Empathy" }, { ko: "조화 중시", en: "Harmony-focused" }, { ko: "협력", en: "Cooperation" }],
    goodMatch: "ISFP, ISTP", badMatch: "INTP, ENTP",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ESFJ&backgroundColor=ffdfbf"
  },
  ENFJ: {
    mbti: "ENFJ",
    title: { ko: "영향력 있는 리더 (The Giver)", en: "The Giver" },
    description: { ko: "따뜻하고 이타적이며, 타인의 잠재력을 끌어내는 데 탁월합니다.", en: "Warm and altruistic, excelling at bringing out others' potential." },
    traits: [{ ko: "리더십", en: "Leadership" }, { ko: "이타심", en: "Altruism" }, { ko: "인간 중심", en: "People-centric" }, { ko: "설득력", en: "Persuasiveness" }],
    goodMatch: "INFP, ISFP", badMatch: "ISTP, ESTP",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ENFJ&backgroundColor=ffd5dc"
  },
  ENTJ: {
    mbti: "ENTJ",
    title: { ko: "전략적인 지휘관 (The Commander)", en: "The Commander" },
    description: { ko: "거시적인 안목으로 장기적인 계획을 수립하고 효율적으로 문제를 해결합니다.", en: "Creates long-term plans with a macro perspective to efficiently solve problems." },
    traits: [{ ko: "전략적 기획", en: "Strategic Planning" }, { ko: "목표 지향", en: "Goal-oriented" }, { ko: "효율성", en: "Efficiency" }, { ko: "논리적 판단", en: "Logical Judgment" }],
    goodMatch: "INTP, ISTP", badMatch: "ISFJ, ESFJ",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ENTJ&backgroundColor=c0aede"
  }
};
