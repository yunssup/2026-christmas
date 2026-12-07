// ==========================
// 설정 파일 — 여기만 채우면 돼요!
// ==========================

// 1) Firebase 웹 앱 설정값
//    Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹) → "SDK 설정 및 구성"에서 복사해 붙여 넣으세요.
//    databaseURL 이 비어 있으면 "혼자 테스트 모드"로 동작해요.
//    (같은 컴퓨터·같은 브라우저의 탭끼리만 연동, 휴대폰과는 연동 안 됨)
export const firebaseConfig = {
  apiKey: "AIzaSyCjD0xJkyFPDq6uURE3i8XnoGTLJJNj__o",
  authDomain: "christmas-game-d4c5c.firebaseapp.com",
  databaseURL: "https://christmas-game-d4c5c-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "christmas-game-d4c5c",
  storageBucket: "christmas-game-d4c5c.firebasestorage.app",
  messagingSenderId: "996814890455",
  appId: "1:996814890455:web:139307c72d363f5a9e9792"
};

// 2) 게임 방 이름 — 캠프마다 바꾸면 지난 캠프 기록과 섞이지 않아요.
export const GAME_ID = "christmas-2026";

// 3) 팀 비밀번호 (선택)
//    다른 팀이 우리 팀 칸에 입력하지 못하게 하려면 숫자를 적어 주세요.
//    예) { 1: "1225", 2: "0716", 3: "3388", 4: "5821", 5: "9043", 6: "2614" }
//    null 이면 비밀번호 없이 바로 들어가요.
export const TEAM_PINS = null;

// 4) 라운드 입력 시간 (초) — 이 시간이 지나면 팀 입력이 자동으로 마감돼요.
export const ROUND_SECONDS = 300;
