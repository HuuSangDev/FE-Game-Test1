import React, { useState, useEffect } from "react";
function Node({ id, x, y, status, onComplete, isPlaying }) {
  const [localCountDown, setLocalCountDown] = useState(3.0); //o day set 3 giay sau moi lan click

  useEffect(() => {
    let interval;
    // THÊM ĐIỀU KIỆN: Chỉ đếm ngược khi trạng thái là fading VÀ game đang chơi
    if (status === "fading" && isPlaying) {
      interval = setInterval(() => {
        setLocalCountDown((prev) => {
          if (prev <= 0.1) {
            clearInterval(interval);
            onComplete(id);
            return 0;
          }
          return prev - 0.1;
        });
      }, 100);
    }

    // Khi isPlaying chuyển thành false, useEffect này sẽ trigger return và dọn dẹp interval, làm thời gian dừng ngay lập tức.
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [status, id, onComplete, isPlaying]); // Nhớ thêm isPlaying vào mảng phụ thuộc

  if (status === "removed") {
    return null;
  }

  return (
    <div
      data-id={id}
      className={`node ${status == "fading" ? "fading" : ""}`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        zIndex: 20000 - id,
        animationPlayState: isPlaying ? "running" : "paused",
      }}
    >
      <div className="node-content">
        <span className="node-number">{id}</span>
        {status === "fading" && (
          <span className="node-timer">{localCountDown.toFixed(1)}s</span>
        )}
      </div>
    </div>
  );
}

export default React.memo(Node);
