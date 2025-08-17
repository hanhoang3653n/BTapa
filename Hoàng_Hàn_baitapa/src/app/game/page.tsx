"use client";




import React, { useState, useRef, useEffect } from "react";
import { ChopinLoginButton } from "../ChopinLoginButton";
import "../globals.css";

type Timer = {
  id: number;
  label: string;
  seconds: number;
  running: boolean;
};

function format(sec: number) {
  const m = Math.floor(sec / 60).toString().padStart(2, "0");
  const s = (sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function MultiTimerApp() {
  const [timers, setTimers] = useState<Timer[]>([]);
  const [input, setInput] = useState("");
  const [duration, setDuration] = useState(60);
  const nextId = useRef(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(ts => ts.map(t => t.running && t.seconds > 0 ? { ...t, seconds: t.seconds - 1 } : t));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  function addTimer(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || duration <= 0) return;
    setTimers([...timers, { id: nextId.current++, label: input.trim(), seconds: duration, running: false }]);
    setInput("");
    setDuration(60);
  }

  function toggleTimer(id: number) {
    setTimers(ts => ts.map(t => t.id === id ? { ...t, running: !t.running } : t));
  }

  function resetTimer(id: number) {
    setTimers(ts => ts.map(t => t.id === id ? { ...t, seconds: duration, running: false } : t));
  }

  function removeTimer(id: number) {
    setTimers(ts => ts.filter(t => t.id !== id));
  }

  return (
    <div className="timer-app-root">
      <div className="timer-app-header">
        <h1>⏳ Multi-Timer Neon</h1>
        <div className="timer-login-wrap">
          <ChopinLoginButton />
        </div>
      </div>
      <form onSubmit={addTimer} className="timer-form">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Tên mốc..."
          className="timer-input"
        />
        <input
          type="number"
          min={1}
          value={duration}
          onChange={e => setDuration(Number(e.target.value))}
          className="timer-duration"
        />
        <span>giây</span>
        <button type="submit" className="timer-btn add">Thêm</button>
      </form>
      <div className="timer-list-grid">
        {timers.length === 0 && <div className="timer-empty">Chưa có mốc nào</div>}
        {timers.map(t => (
          <div key={t.id} className={`timer-card${t.seconds === 0 ? " finished" : ""}`}>
            <div className="timer-circle">
              <span>{format(t.seconds)}</span>
            </div>
            <div className="timer-label">{t.label}</div>
            <div className="timer-actions">
              <button onClick={() => toggleTimer(t.id)} className="timer-btn start">
                {t.running ? "⏸" : t.seconds === 0 ? "✔" : "▶"}
              </button>
              <button onClick={() => resetTimer(t.id)} className="timer-btn reset">↺</button>
              <button onClick={() => removeTimer(t.id)} className="timer-btn remove">✖</button>
            </div>
          </div>
        ))}
      </div>
      <div className="timer-guide">
        <b>Hướng dẫn:</b> Tạo nhiều mốc đếm ngược, mỗi mốc là một card neon, có thể bắt đầu/dừng/đặt lại/xóa riêng biệt.
      </div>
      <style jsx>{`
        .timer-app-root {
          max-width: 900px;
          margin: 40px auto;
          background: linear-gradient(135deg,#1a237e 0%,#00e5ff 100%);
          border-radius: 30px;
          box-shadow: 0 8px 40px rgba(0,0,0,0.18);
          padding: 36px 24px 32px 24px;
        }
        .timer-app-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }
        .timer-app-header h1 {
          font-size: 2.2rem;
          color: #fff;
          letter-spacing: 2px;
          text-shadow: 0 2px 12px #00e5ff, 0 0px 2px #fff;
        }
        .timer-login-wrap {
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 2px 12px #00e5ff44;
          padding: 8px 18px;
        }
        .timer-form {
          display: flex;
          gap: 10px;
          margin-bottom: 28px;
          justify-content: center;
        }
        .timer-input {
          flex: 2;
          padding: 10px;
          border-radius: 10px;
          border: none;
          font-size: 1.1rem;
          background: #e3f2fd;
        }
        .timer-duration {
          width: 70px;
          padding: 10px;
          border-radius: 10px;
          border: none;
          font-size: 1.1rem;
          background: #e3f2fd;
        }
        .timer-btn.add {
          background: linear-gradient(90deg,#00e5ff,#00b8d4);
          color: #fff;
          border: none;
          border-radius: 10px;
          padding: 10px 20px;
          font-size: 1.1rem;
          font-weight: bold;
          cursor: pointer;
          box-shadow: 0 2px 8px #00e5ff44;
        }
        .timer-list-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px,1fr));
          gap: 28px;
          margin-bottom: 28px;
        }
        .timer-card {
          background: linear-gradient(135deg,#fff,#e1f5fe 80%);
          border-radius: 22px;
          box-shadow: 0 2px 18px #00e5ff33, 0 0 0 4px #00e5ff22;
          padding: 24px 18px 18px 18px;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          transition: box-shadow 0.2s;
        }
        .timer-card.finished {
          background: linear-gradient(135deg,#ffe082,#fffde7 80%);
          box-shadow: 0 2px 18px #ffd60055, 0 0 0 4px #ffd60022;
        }
        .timer-circle {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background: linear-gradient(135deg,#00e5ff 60%,#fff 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.1rem;
          color: #1a237e;
          font-family: monospace;
          font-weight: bold;
          margin-bottom: 12px;
          box-shadow: 0 2px 12px #00e5ff55;
        }
        .timer-card.finished .timer-circle {
          background: linear-gradient(135deg,#ffd600 60%,#fff 100%);
          color: #b28900;
        }
        .timer-label {
          font-size: 1.1rem;
          color: #1565c0;
          font-weight: 500;
          margin-bottom: 10px;
          text-align: center;
        }
        .timer-actions {
          display: flex;
          gap: 10px;
        }
        .timer-btn {
          background: #fff;
          color: #00b8d4;
          border: 2px solid #00e5ff;
          border-radius: 50%;
          width: 38px;
          height: 38px;
          font-size: 1.2rem;
          cursor: pointer;
          box-shadow: 0 1px 4px #00e5ff22;
          transition: background 0.2s, color 0.2s;
        }
        .timer-btn.start {
          background: #00e5ff;
          color: #fff;
        }
        .timer-btn.reset {
          background: #fffde7;
          color: #ffd600;
          border: 2px solid #ffd600;
        }
        .timer-btn.remove {
          background: #ff1744;
          color: #fff;
          border: 2px solid #ff1744;
        }
        .timer-empty {
          text-align: center;
          color: #fff;
          margin: 18px 0;
          font-size: 1.2rem;
        }
        .timer-guide {
          font-size: 1.1rem;
          color: #fff;
          margin-top: 18px;
          text-align: center;
          text-shadow: 0 1px 8px #00e5ff99;
        }
      `}</style>
    </div>
  );
}