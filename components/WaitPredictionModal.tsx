'use client'

import { useState, useEffect } from 'react'
import './WaitPredictionModal.css'

interface WaitPredictionModalProps {
  onClose: () => void
  onSwitchToReserve?: () => void
}

export default function WaitPredictionModal({ onClose, onSwitchToReserve }: WaitPredictionModalProps) {
  const [congestion, setCongestion] = useState<'low' | 'medium' | 'high'>('low')
  const [queueCount, setQueueCount] = useState(3)
  const [estimatedWait, setEstimatedWait] = useState(5)
  const [nextPlayTime, setNextPlayTime] = useState('')
  const [isLocked, setIsLocked] = useState(false)

  useEffect(() => {
    updateTimes()
  }, [congestion, queueCount])

  const updateTimes = () => {
    const now = new Date()
    const minutes = now.getMinutes()
    const nextMinute = minutes + estimatedWait
    const hours = now.getHours() + Math.floor(nextMinute / 60)
    const finalMinutes = nextMinute % 60
    const nextTime = `${String(hours).padStart(2, '0')}:${String(finalMinutes).padStart(2, '0')}`
    setNextPlayTime(nextTime)
  }

  const handleCongestionChange = (level: 'low' | 'medium' | 'high') => {
    setCongestion(level)
    const queueMap = { low: 3, medium: 8, high: 15 }
    const waitMap = { low: 5, medium: 12, high: 25 }
    setQueueCount(queueMap[level])
    setEstimatedWait(waitMap[level])
  }

  const handleFakePayment = () => {
    setIsLocked(true)
    setTimeout(() => {
      alert('支付成功！已锁定位置 ✅')
    }, 500)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <h2>现在下单：预计等待 & 下一次播放</h2>
        
        <div className="congestion-selector">
          <span>拥挤程度：</span>
          <button 
            className={congestion === 'low' ? 'active' : ''}
            onClick={() => handleCongestionChange('low')}
          >
            低
          </button>
          <button 
            className={congestion === 'medium' ? 'active' : ''}
            onClick={() => handleCongestionChange('medium')}
          >
            中
          </button>
          <button 
            className={congestion === 'high' ? 'active' : ''}
            onClick={() => handleCongestionChange('high')}
          >
            高
          </button>
        </div>

        <div className="prediction-display">
          <div className="prediction-item">
            <span className="label">预计等待：</span>
            <span className="value">{estimatedWait} 分钟</span>
          </div>
          <div className="prediction-item">
            <span className="label">下一次播放：</span>
            <span className="value">{nextPlayTime}</span>
          </div>
          <div className="prediction-item">
            <span className="label">前方：</span>
            <span className="value">{queueCount} 单</span>
          </div>
          <div className="prediction-item highlight">
            <span className="label">支付后锁位：</span>
            <span className="value">{isLocked ? '✅ 已锁定' : '未支付不占位'}</span>
          </div>
        </div>

        <div className="action-buttons">
          <button 
            className="payment-btn"
            onClick={handleFakePayment}
            disabled={isLocked}
          >
            {isLocked ? '✅ 已支付锁定' : '假支付：支付后锁位'}
          </button>
          {onSwitchToReserve && (
            <button 
              className="reserve-btn"
              onClick={onSwitchToReserve}
            >
              等太久？一键改预约
            </button>
          )}
        </div>

        <div className="fallback-actions">
          <p>兜底动作：</p>
          <ul>
            <li>等太久？一键改预约</li>
            <li>不会做？一键模板</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
