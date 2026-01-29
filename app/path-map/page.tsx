'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import './path-map.css'

interface Path {
  id: string
  title: string
  userType: string
  keyPoints: string[]
  mechanisms: string[]
  category: 'reserve' | 'instant' | 'activity' | 'template' | 'business'
}

const paths: Path[] = [
  {
    id: 'p1',
    title: '预谋表白/求婚（预约主线）',
    userType: '预谋型用户：我要的是那个时刻，不是大概',
    keyPoints: ['特定时间点准点上墙', '锁档机制', '提醒机制（30/10/2分钟）'],
    mechanisms: ['锁档', '档期选择', '准点保障', '提醒机制'],
    category: 'reserve'
  },
  {
    id: 'p2',
    title: '路过冲动下单（即时主线）',
    userType: '路过型用户：看到大屏就想立即上墙',
    keyPoints: ['首屏弹窗显示预计等待', '下一次播放时间', '支付后锁位'],
    mechanisms: ['等待预测', '即时反馈', '锁位机制'],
    category: 'instant'
  },
  {
    id: 'p3',
    title: '路过但不想等（即时→预约切换）',
    userType: '犹豫型用户：等太久不流失',
    keyPoints: ['等太久一键改预约', '不到场也有回执', '降低流失'],
    mechanisms: ['等待预测', '一键改预约', '回执机制'],
    category: 'instant'
  },
  {
    id: 'p4',
    title: '粉丝应援（组织型）',
    userType: '组织型用户：众筹名额，每个人都有参与凭证',
    keyPoints: ['站子/KOL发起', '粉丝购买名额', '回执分发'],
    mechanisms: ['众筹机制', '档期选择', '回执分发'],
    category: 'activity'
  },
  {
    id: 'p5',
    title: '游客打卡（轻模板即时）',
    userType: '游客型用户：轻模板+纪念卡/地标水印',
    keyPoints: ['旅行打卡模板', '中英切换', '生成纪念卡'],
    mechanisms: ['模板选择', '等待预测', '纪念卡生成'],
    category: 'template'
  },
  {
    id: 'p6',
    title: '大屏捉迷藏活动（线上线下联动）',
    userType: '活动型用户：活动页也要有等待预测→引导下单转化',
    keyPoints: ['大屏出题线索', '线下扫码核销', '活动页引导下单'],
    mechanisms: ['活动联动', '等待预测', '转化引导'],
    category: 'activity'
  }
]

const categories = {
  reserve: { name: 'A 预约上墙（预谋型）', color: '#1890ff' },
  instant: { name: 'B 即时上墙（路过型）', color: '#52c41a' },
  activity: { name: 'C 事件联动（活动驱动）', color: '#fa8c16' },
  template: { name: 'D 内容供给侧（模板/创作者）', color: '#722ed1' },
  business: { name: 'E 轻商单', color: '#eb2f96' }
}

export default function PathMap() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const filterType = searchParams.get('type')

  const filteredPaths = filterType 
    ? paths.filter(p => {
        if (filterType === 'instant') return p.category === 'instant'
        if (filterType === 'reserve') return p.category === 'reserve'
        if (filterType === 'template') return p.category === 'template'
        if (filterType === 'activity') return p.category === 'activity'
        return true
      })
    : paths

  const groupedPaths = filteredPaths.reduce((acc, path) => {
    if (!acc[path.category]) {
      acc[path.category] = []
    }
    acc[path.category].push(path)
    return acc
  }, {} as Record<string, Path[]>)

  return (
    <div className="path-map-container">
      <div className="path-map-header">
        <button className="back-btn" onClick={() => router.push('/')}>
          ← 返回首页
        </button>
        <h1>用户路径地图</h1>
        <p className="subtitle">展示我们覆盖了哪些用户路径</p>
      </div>

      <div className="path-map-content">
        {Object.entries(groupedPaths).map(([category, categoryPaths]) => (
          <div key={category} className="path-group">
            <div 
              className="group-header"
              style={{ borderLeftColor: categories[category as keyof typeof categories]?.color }}
            >
              <h2>{categories[category as keyof typeof categories]?.name}</h2>
            </div>
            <div className="path-cards">
              {categoryPaths.map(path => (
                <div 
                  key={path.id}
                  className="path-card"
                  onClick={() => router.push(`/flow-viewer?id=${path.id}`)}
                >
                  <h3>{path.title}</h3>
                  <p className="user-type">{path.userType}</p>
                  <div className="key-points">
                    <strong>核心关注点：</strong>
                    <ul>
                      {path.keyPoints.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mechanisms">
                    {path.mechanisms.map((mech, idx) => (
                      <span key={idx} className="mechanism-tag">{mech}</span>
                    ))}
                  </div>
                  <div className="view-flow-btn">查看流程图 →</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
