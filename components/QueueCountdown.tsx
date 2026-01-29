'use client'

import { useState, useEffect } from 'react'
import './QueueCountdown.css'

interface QueueCountdownProps {
  onClose: () => void
}

export default function QueueCountdown({ onClose }: QueueCountdownProps) {
  const [estimatedWait, setEstimatedWait] = useState(5) // 分钟
  const [remainingSeconds, setRemainingSeconds] = useState(estimatedWait * 60)
  const [nextPlayTime, setNextPlayTime] = useState('')
  const [showReminder, setShowReminder] = useState(false)

  useEffect(() => {
    // 初始化预计播放时间
    const now = new Date()
    const minutes = now.getMinutes()
    const nextMinute = minutes + estimatedWait
    const hours = now.getHours() + Math.floor(nextMinute / 60)
    const finalMinutes = nextMinute % 60
    const nextTime = `${String(hours).padStart(2, '0')}:${String(finalMinutes).padStart(2, '0')}`
    setNextPlayTime(nextTime)
    setRemainingSeconds(estimatedWait * 60)
  }, [estimatedWait])

  useEffect(() => {
    if (remainingSeconds <= 0) return

    const timer = setInterval(() => {
      setRemainingSeconds(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [remainingSeconds])

  useEffect(() => {
    // 当剩余时间≤2分钟时显示提醒
    if (remainingSeconds <= 120 && remainingSeconds > 0) {
      setShowReminder(true)
    } else {
      setShowReminder(false)
    }
  }, [remainingSeconds])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  const handlePlayReminder = () => {
    alert('播放提醒已发送 ✅\n请到最佳拍摄点准备')
  }

  const handleReceipt = () => {
    alert('回执已生成 ✅\n可以分享到社交平台')
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="countdown-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <h2>排队倒计时</h2>
        <p className="subtitle">播放提醒 / 回执</p>

        <div className="countdown-display">
          <div className="time-display">
            <div className="time-label">剩余时间</div>
            <div className="time-value">{formatTime(remainingSeconds)}</div>
          </div>
          <div className="next-play">
            <span className="label">预计播放：</span>
            <span className="value">{nextPlayTime}</span>
          </div>
        </div>

        {showReminder && (
          <div className="reminder-banner">
            <span>⚠️ 剩余时间 ≤ 2分钟，请到最佳拍摄点准备</span>
          </div>
        )}

        {remainingSeconds === 0 && (
          <div className="play-complete">
            <div className="complete-icon">✅</div>
            <h3>播放完成</h3>
            <p>您的视频已成功播放</p>
          </div>
        )}

        <div className="action-buttons">
          <button 
            className="reminder-btn"
            onClick={handlePlayReminder}
            disabled={remainingSeconds === 0}
          >
            发送播放提醒
          </button>
          <button 
            className="receipt-btn"
            onClick={handleReceipt}
            disabled={remainingSeconds > 0}
          >
            生成回执
          </button>
        </div>

        <div className="info-section">
          <h4>功能说明：</h4>
          <ul>
            <li>实时倒计时显示剩余等待时间</li>
            <li>预计播放时间实时更新</li>
            <li>2分钟前自动提醒到最佳拍摄点</li>
            <li>播放完成后可生成回执并分享</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
