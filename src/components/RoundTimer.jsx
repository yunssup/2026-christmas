import React from "react";
import styled, { css, keyframes } from "styled-components";
import { formatClock } from "../sync/gameStore";
import { ROUND_SECONDS } from "../gameConfig";

// ==========================
// 라운드 입력 타이머 표시 (큰 화면 · 팀 휴대폰 공용)
// ==========================

const RoundTimer = ({ started, timeUp, remainingMs, size = "normal" }) => {
  const total = ROUND_SECONDS * 1000;
  const ratio = started ? remainingMs / total : 1;
  const tone = timeUp ? "over" : remainingMs <= 10000 ? "hurry" : remainingMs <= 60000 ? "warn" : "ok";

  return (
    <Box $tone={tone} $size={size} role="timer" aria-live="off">
      <Row>
        <span className="label">
          {timeUp ? "⏰ 입력 마감" : started ? "⏱ 남은 시간" : "⏳ 입력 시간"}
        </span>
        <strong className="clock">{timeUp ? "0:00" : formatClock(remainingMs)}</strong>
      </Row>
      <Bar aria-hidden="true">
        <i style={{ width: `${Math.max(0, Math.min(1, ratio)) * 100}%` }} />
      </Bar>
    </Box>
  );
};

export default RoundTimer;

const pulse = keyframes`
  50% { transform: scale(1.06); }
`;

const tones = {
  ok: css`
    --tc: var(--pine-700);
    --tb: #e8f4ee;
    --tl: var(--pine-500);
  `,
  warn: css`
    --tc: #b36b00;
    --tb: #fff4df;
    --tl: var(--gold-500);
  `,
  hurry: css`
    --tc: #c62828;
    --tb: #fdecec;
    --tl: #c62828;
  `,
  over: css`
    --tc: #c62828;
    --tb: #fdecec;
    --tl: #c62828;
  `
};

const Box = styled.div`
  ${({ $tone }) => tones[$tone]}
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: ${({ $size }) => ($size === "large" ? "10px 16px" : "10px 14px")};
  border-radius: 14px;
  border: 2px solid var(--tl);
  background: var(--tb);
  color: var(--tc);

  .label {
    font-size: ${({ $size }) => ($size === "large" ? "clamp(14px, 2vh, 18px)" : "14px")};
  }
  .clock {
    font-family: "경기천년바탕_Regular", serif;
    font-size: ${({ $size }) => ($size === "large" ? "clamp(30px, 5.5vh, 52px)" : "30px")};
    line-height: 1;
    font-variant-numeric: tabular-nums;
    ${({ $tone }) =>
      $tone === "hurry" &&
      css`
        animation: ${pulse} 1s ease-in-out infinite;
      `}
  }

  @media (prefers-reduced-motion: reduce) {
    .clock {
      animation: none;
    }
  }
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const Bar = styled.div`
  height: 8px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.08);
  overflow: hidden;

  i {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--tl);
    transition: width 0.25s linear;
  }
`;
