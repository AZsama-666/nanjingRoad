'use client'

import { useState } from 'react'
import './ScheduleSelector.css'

interface ScheduleSelectorProps {
  onClose: () => void
}

export default function ScheduleSelector({ onClose }: ScheduleSelectorProps) {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [isLocked, setIsLocked] = useState(false)

  // 生成未来24小时的时间档（每20分钟一个）
  const generateTimeSlots = () => {
    const slots: Array<{ time: string; available: boolean }> = []
    const now = new Date()
    const currentHour = now.getHours()
    const currentMinute = now.getMinutes()

    for (let hour = currentHour; hour < currentHour + 24; hour++) {
      for (let minute = 0; minute < 60; minute += 20) {
        if (hour === currentHour && minute < currentMinute) continue
        
        const hour24 = hour % 24
        const timeStr = `${String(hour24).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
        
        // 模拟部分时段已满（随机）
        const available = Math.random() > 0.3
        
        slots.push({ time: timeStr, available })
        if (slots.length >= 36) break // 限制显示数量
      }
      if (slots.length >= 36) break
    }
    
    return slots
  }

  const timeSlots = generateTimeSlots()

  const handleSlotClick = (time: string, available: boolean) => {
    if (!available) return
    setSelectedSlot(time)
  }

  const handleLock = () => {
    if (selectedSlot) {
      setIsLocked(true)
      setTimeout(() => {
        alert(`锁档成功 ✅\n已锁定 ${selectedSlot} 档期`)
      }, 500)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="schedule-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <h2>选择日期 & 精确时间档</h2>
        <p className="subtitle">我要的是那个时刻，不是大概</p>

        <div className="schedule-grid">
          {timeSlots.map((slot, idx) => (
            <button
              key={idx}
              className={`time-slot ${!slot.available ? 'unavailable' : ''} ${selectedSlot === slot.time ? 'selected' : ''}`}
              onClick={() => handleSlotClick(slot.time, slot.available)}
              disabled={!slot.available}
            >
              {slot.time}
              {!slot.available && <span className="full-badge">已满</span>}
            </button>
          ))}
        </div>

        {selectedSlot && !isLocked && (
          <div className="lock-section">
            <p>已选择：<strong>{selectedSlot}</strong></p>
            <button className="lock-btn" onClick={handleLock}>
              锁定档期
            </button>
          </div>
        )}

        {isLocked && selectedSlot && (
          <div className="lock-success">
            <div className="success-icon">✅</div>
            <h3>锁档成功</h3>
            <p>已锁定 <strong>{selectedSlot}</strong> 档期</p>
            <div className="reminder-info">
              <h4>提醒机制：</h4>
              <ul>
                <li>30分钟前提醒</li>
                <li>10分钟前提醒</li>
                <li>2分钟前提醒</li>
              </ul>
            </div>
            <div className="guarantee-info">
              <h4>准点保障：</h4>
              <p>如未准点播放，将提供补偿机制</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
