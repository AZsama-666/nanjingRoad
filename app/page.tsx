'use client'

import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import './home.css'

export default function Home() {
  const router = useRouter()
  const [mockState, setMockState] = useState({
    queueCount: 3,
    estimatedWait: 5,
    nextPlayTime: '14:30',
    congestion: 'low' as 'low' | 'medium' | 'high'
  })

  useEffect(() => {
    // 初始化时间
    const updateTime = () => {
      const now = new Date()
      const minutes = now.getMinutes()
      const nextMinute = minutes + mockState.estimatedWait
      const hours = now.getHours() + Math.floor(nextMinute / 60)
      const finalMinutes = nextMinute % 60
      const nextTime = `${String(hours).padStart(2, '0')}:${String(finalMinutes).padStart(2, '0')}`
      setMockState(prev => ({ ...prev, nextPlayTime: nextTime }))
    }
    updateTime()

    // 模拟实时更新
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [mockState.estimatedWait])

  const handleCongestionChange = (level: 'low' | 'medium' | 'high') => {
    const queueMap = { low: 3, medium: 8, high: 15 }
    const waitMap = { low: 5, medium: 12, high: 25 }
    
    const now = new Date()
    const minutes = now.getMinutes()
    const nextMinute = minutes + waitMap[level]
    const hours = now.getHours() + Math.floor(nextMinute / 60)
    const finalMinutes = nextMinute % 60
    const nextTime = `${String(hours).padStart(2, '0')}:${String(finalMinutes).padStart(2, '0')}`
    
    setMockState({
      queueCount: queueMap[level],
      estimatedWait: waitMap[level],
      nextPlayTime: nextTime,
      congestion: level
    })
  }

  return (
    <div className="home-container">
      <div className="home-hero">
        <div className="hero-content">
          <h1 className="hero-title">南京路大屏</h1>
          <h2 className="hero-subtitle">C 端产品化 Demo</h2>
          <p className="hero-tagline">扫码上墙 1 分钟，把你的情绪投到南京路。</p>
          <button 
            className="cta-button"
            onClick={() => router.push('/path-map')}
          >
            查看所有用户路径 →
          </button>
        </div>
      </div>

      <div className="status-card">
        <div className="status-header">
          <h2>实时状态</h2>
          <div className="congestion-control">
            <span>拥挤程度：</span>
            <button 
              className={mockState.congestion === 'low' ? 'active' : ''}
              onClick={() => handleCongestionChange('low')}
            >
              低
            </button>
            <button 
              className={mockState.congestion === 'medium' ? 'active' : ''}
              onClick={() => handleCongestionChange('medium')}
            >
              中
            </button>
            <button 
              className={mockState.congestion === 'high' ? 'active' : ''}
              onClick={() => handleCongestionChange('high')}
            >
              高
            </button>
          </div>
        </div>
        <div className="status-grid">
          <div className="status-item">
            <div className="status-icon">📋</div>
            <div className="status-info">
              <span className="label">当前队列</span>
              <span className="value">{mockState.queueCount} 单</span>
            </div>
          </div>
          <div className="status-item">
            <div className="status-icon">⏱️</div>
            <div className="status-info">
              <span className="label">预计等待</span>
              <span className="value">{mockState.estimatedWait} 分钟</span>
            </div>
          </div>
          <div className="status-item">
            <div className="status-icon">⏰</div>
            <div className="status-info">
              <span className="label">下一次播放</span>
              <span className="value">{mockState.nextPlayTime}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="entrances">
        <h2 className="section-title">四大入口</h2>
        <div className="entrance-grid">
          <button 
            className="entrance-card instant"
            onClick={() => router.push('/path-map?type=instant')}
          >
            <div className="entrance-icon">⚡</div>
            <h3>现在就上墙</h3>
            <p className="entrance-tag">即时</p>
            <div className="entrance-desc">路过冲动，立即下单</div>
            <div className="entrance-arrow">→</div>
          </button>
          
          <button 
            className="entrance-card reserve"
            onClick={() => router.push('/path-map?type=reserve')}
          >
            <div className="entrance-icon">📅</div>
            <h3>预约上墙</h3>
            <p className="entrance-tag">预谋</p>
            <div className="entrance-desc">锁定特定时间点</div>
            <div className="entrance-arrow">→</div>
          </button>
          
          <button 
            className="entrance-card template"
            onClick={() => router.push('/path-map?type=template')}
          >
            <div className="entrance-icon">🎨</div>
            <h3>主题模板</h3>
            <p className="entrance-tag">应援/打卡/梗</p>
            <div className="entrance-desc">一键使用模板</div>
            <div className="entrance-arrow">→</div>
          </button>
          
          <button 
            className="entrance-card activity"
            onClick={() => router.push('/path-map?type=activity')}
          >
            <div className="entrance-icon">🎯</div>
            <h3>活动玩法</h3>
            <p className="entrance-tag">捉迷藏</p>
            <div className="entrance-desc">线上线下联动</div>
            <div className="entrance-arrow">→</div>
          </button>
        </div>
      </div>

      <div className="key-messages">
        <div className="message-card primary">
          <div className="message-icon">💡</div>
          <p>现在下单：预计 <strong>{mockState.estimatedWait}</strong> 分钟后上墙（下一次 <strong>{mockState.nextPlayTime}</strong>）</p>
        </div>
        <div className="message-card secondary">
          <div className="message-icon">🔄</div>
          <p>等太久？一键改预约，锁定今晚黄金档。</p>
        </div>
      </div>

      <div className="quick-links">
        <button 
          className="quick-link-btn"
          onClick={() => router.push('/path-map')}
        >
          <span>📊</span>
          <span>查看所有路径</span>
        </button>
        <button 
          className="quick-link-btn"
          onClick={() => router.push('/flow-viewer?id=p2')}
        >
          <span>🚀</span>
          <span>体验即时下单流程</span>
        </button>
        <button 
          className="quick-link-btn"
          onClick={() => router.push('/flow-viewer?id=p1')}
        >
          <span>💝</span>
          <span>体验预约流程</span>
        </button>
      </div>
    </div>
  )
}
