// ==========================
// 큰 화면 · 팀 입력 화면이 같이 쓰는 기본 데이터
// (수익률은 정답이라 여기 두지 않아요 → src/data/rates.js)
// ==========================

export const emotions = [
  "탐욕", "사랑", "질투", "믿음",
  "분노", "용기", "나태", "희망",
  "슬픔", "절제", "두려움", "화합"
];

export const teams = [1, 2, 3, 4, 5, 6];

export const TOTAL_ROUNDS = 10;
export const START_MONEY = 1000000;

export const newsByRound = {
  1: "이동 중이던 한 인물, 갑작스러운 사고 이후 입장을 바꾸다.",
  2: "예상치 못한 소식과 남자의 결정.",
  3: "왕궁에 전달된 한 건의 청원과 최종 결과.",
  4: "생계를 위협받던 한 가정, 낯선 방문객에게 남은 식량을 제공한 뒤 뜻밖의 변화를 맞이하다.",
  5: "식량 지원을 요청하러 온 방문객들 앞에서 고위 관리가 갑자기 눈물을 쏟다.",
  6: "해외에서 찾아온 방문객들의 질문 하나에 최고 권력자가 비밀리에 움직이기 시작하다.",
  7: "지역의 부유한 인물, 예상치 못한 방문객을 만난 뒤 재산 처분 계획을 발표하다.",
  8: "오랫동안 침묵하던 남성, 짧은 글을 남긴 직후 다시 입을 열다.",
  9: "한 여인에게 전달된 뜻밖의 소식.",
  10: "늦은 밤 전달된 소식에 사람들이 일터를 벗어나 한 장소로 향하다."
};

// 숫자 포맷
export const formatNumber = (value) => {
  if (value === null || value === undefined || value === "") return "";
  const num = Number(value);
  if (isNaN(num)) return "";
  return num.toLocaleString();
};

// 입력칸 문자열 → 숫자 (숫자가 아니면 null)
export const parseAmount = (value) => {
  const raw = String(value).replace(/,/g, "");
  if (raw === "") return 0;
  if (!/^\d+$/.test(raw)) return null;
  return Number(raw);
};

export const teamKey = (team) => `team${team}`;
export const roundKey = (round) => `r${round}`;

export const sumAmounts = (amounts = {}) =>
  Object.values(amounts).reduce((sum, v) => sum + Number(v || 0), 0);
