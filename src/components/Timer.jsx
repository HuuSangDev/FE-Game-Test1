import React, { useState, useEffect, useRef } from "react";

function Timer({ isPlaying, resetTrigger }) {
  const [time, setTime] = useState(0);
  const startTimeRef = useRef(null);
  const animationRef = useRef(null);

  // Effect 1: Quản lý việc Reset đồng hồ
  useEffect(() => {
    setTime(0);
    // Nếu vừa bấm Play/Restart, cập nhật mốc thời gian NGAY LẬP TỨC
    if (isPlaying) {
      startTimeRef.current = Date.now();
    } else {
      startTimeRef.current = null;
    }
  }, [resetTrigger, isPlaying]); // Thêm isPlaying vào mảng phụ thuộc

  // Effect 2: Quản lý vòng lặp đếm giờ
  useEffect(() => {
    if (isPlaying) {
      // Đảm bảo luôn có mốc thời gian trước khi chạy
      if (!startTimeRef.current) {
        startTimeRef.current = Date.now() - time * 1000;
      }

      const updateTime = () => {
        // TẤM KHIÊN BẢO VỆ: Chỉ tính toán nếu startTimeRef KHÔNG phải là null
        if (startTimeRef.current !== null) {
          setTime((Date.now() - startTimeRef.current) / 1000);
          animationRef.current = requestAnimationFrame(updateTime);
        }
      };

      animationRef.current = requestAnimationFrame(updateTime);
    } else {
      // Dừng vòng lặp khi Game Over / Thắng
      cancelAnimationFrame(animationRef.current);
    }

    return () => cancelAnimationFrame(animationRef.current);
  }, [isPlaying]);

  return <span>{time.toFixed(1)}s</span>;
}

export default React.memo(Timer);
