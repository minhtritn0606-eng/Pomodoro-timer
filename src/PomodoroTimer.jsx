import React, { useEffect, useState, useRef } from "react";
import { LocalNotifications } from "@capacitor/local-notifications";
import { Haptics, ImpactStyle } from "@capacitor/haptics";

const WORK_TIME = 20;
const BREAK_TIME = 5 * 60;

const sounds = [
  { name: "Chuông nhẹ", file: "/sounds/bell.mp3" },
  { name: "Đồng hồ báo thức", file: "/sounds/alarm.mp3" },
];

export default function PomodoroTimer() {
  const [timeLeft, setTimeLeft] = useState(WORK_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [isWork, setIsWork] = useState(true);
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("pomodoro-history");
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedSound, setSelectedSound] = useState(sounds[0].file);
  const timerRef = useRef(null);

  useEffect(() => {
    requestPermission();
  }, []);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleSessionEnd();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning, isWork]);

  const requestPermission = async () => {
    await LocalNotifications.requestPermissions();
  };

  const handleSessionEnd = async () => {
    // Rung điện thoại
    await Haptics.impact({ style: ImpactStyle.Heavy });

    // Gửi thông báo
    await LocalNotifications.schedule({
      notifications: [
        {
          title: "Pomodoro",
          body: isWork
            ? "Hết giờ làm việc! Bắt đầu nghỉ ngơi ☕"
            : "Hết giờ nghỉ! Quay lại làm việc 👨‍💻",
          id: Date.now(),
          schedule: { at: new Date(Date.now() + 500) },
        },
      ],
    });

    // Phát âm báo
    const audio = new Audio(selectedSound);
    audio.play();

    // Lưu lịch sử
    const newSession = {
      type: isWork ? "Work" : "Break",
      duration: isWork ? "25:00" : "05:00",
      finishedAt: new Date().toLocaleString(),
    };
    const updatedHistory = [newSession, ...history];
    setHistory(updatedHistory);
    localStorage.setItem("pomodoro-history", JSON.stringify(updatedHistory));

    // Tự động chuyển phiên
    const nextIsWork = !isWork;
    setIsWork(nextIsWork);
    setTimeLeft(nextIsWork ? WORK_TIME : BREAK_TIME);
    setIsRunning(true);
  };

  const toggleTimer = () => setIsRunning(!isRunning);
  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(isWork ? WORK_TIME : BREAK_TIME);
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // CSS Inline Styles
  const styles = {
    container: {
      minHeight: "100vh",
      padding: "40px 20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      background: isWork
        ? "linear-gradient(135deg, #ff6b6b, #f06595)"
        : "linear-gradient(135deg, #38d9a9, #12b886)",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      transition: "background 0.5s",
    },
    title: {
      fontSize: "48px",
      marginBottom: "10px",
      textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
    },
    subtitle: {
      fontSize: "24px",
      marginBottom: "30px",
    },
    timerCard: {
      background: "rgba(255,255,255,0.1)",
      padding: "30px 50px",
      borderRadius: "20px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
      marginBottom: "20px",
    },
    timeText: {
      fontSize: "64px",
      margin: "0",
    },
    controls: {
      display: "flex",
      gap: "15px",
      marginBottom: "40px",
    },
    button: {
      color: "#fff",
      padding: "12px 28px",
      border: "none",
      borderRadius: "25px",
      fontSize: "18px",
      cursor: "pointer",
      transition: "all 0.3s",
    },
    soundSelect: {
      padding: "8px 12px",
      borderRadius: "12px",
      border: "none",
      outline: "none",
      fontSize: "16px",
      cursor: "pointer",
    },
    historyCard: {
      width: "100%",
      maxWidth: "500px",
      background: "rgba(255,255,255,0.1)",
      padding: "20px",
      borderRadius: "20px",
      boxShadow: "0 8px 15px rgba(0,0,0,0.2)",
    },
    historyItem: {
      background: "rgba(255,255,255,0.2)",
      marginBottom: "10px",
      padding: "10px 15px",
      borderRadius: "12px",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Pomodoro Timer</h1>
      <h2 style={styles.subtitle}>{isWork ? "💻 Làm việc" : "☕ Nghỉ ngơi"}</h2>

      <div style={styles.timerCard}>
        <h1 style={styles.timeText}>{formatTime(timeLeft)}</h1>
      </div>

      {/* Chọn âm báo */}
      <div style={{ marginBottom: "25px", display: "flex", alignItems: "center", gap: "10px" }}>
        <label>🔔 Âm báo: </label>
        <select
          value={selectedSound}
          onChange={(e) => setSelectedSound(e.target.value)}
          style={styles.soundSelect}
        >
          {sounds.map((s) => (
            <option key={s.file} value={s.file}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* Nút điều khiển */}
      <div style={styles.controls}>
        <button
          onClick={toggleTimer}
          style={{
            ...styles.button,
            background: isRunning ? "#f9ca24" : "#1e90ff",
          }}
        >
          {isRunning ? "⏸ Tạm dừng" : "▶ Bắt đầu"}
        </button>
        <button
          onClick={resetTimer}
          style={{
            ...styles.button,
            background: "#7f8c8d",
          }}
        >
          🔄 Reset
        </button>
      </div>

      {/* Lịch sử */}
      <div style={styles.historyCard}>
        <h3 style={{ marginBottom: "15px" }}>📜 Lịch sử phiên</h3>
        {history.length === 0 ? (
          <p>Chưa có phiên nào</p>
        ) : (
          <ul style={{ listStyle: "none", paddingLeft: 0 }}>
            {history.map((h, i) => (
              <li key={i} style={styles.historyItem}>
                <b>{h.type}</b> - {h.duration} ({h.finishedAt})
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
