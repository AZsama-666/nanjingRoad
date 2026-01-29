'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import './flow-viewer.css'
import WaitPredictionModal from '@/components/WaitPredictionModal'
import ScheduleSelector from '@/components/ScheduleSelector'
import QueueCountdown from '@/components/QueueCountdown'

interface FlowNode {
  id: string
  label: string
  type: 'trigger' | 'decision' | 'action' | 'state' | 'risk'
  x: number
  y: number
  details: {
    userVoice: string
    concerns: string[]
    solutions: string[]
    interactive?: 'wait-prediction' | 'schedule-selector' | 'countdown'
    metrics?: string[]
  }
}

interface FlowPath {
  id: string
  title: string
  summary: string
  nodes: FlowNode[]
}

const flowPaths: Record<string, FlowPath> = {
  p1: {
    id: 'p1',
    title: '预谋表白/求婚（预约主线）',
    summary: '突出"特定时间点准点上墙"的需求与锁档机制',
    nodes: [
      {
        id: 'n1',
        label: '看到案例/种草',
        type: 'trigger',
        x: 100,
        y: 100,
        details: {
          userVoice: '看到别人表白成功，我也想试试',
          concerns: ['什么时候能上墙', '会不会错过时间', '内容怎么做'],
          solutions: ['提供成功案例展示', '档期选择器', '模板库']
        }
      },
      {
        id: 'n2',
        label: '选择表白模板',
        type: 'action',
        x: 300,
        y: 100,
        details: {
          userVoice: '我不会设计，需要现成的模板',
          concerns: ['模板是否好看', '能否自定义', '是否免费'],
          solutions: ['提供多种精美模板', '支持文字/图片自定义', '模板免费使用']
        }
      },
      {
        id: 'n3',
        label: '选择日期&精确时间档',
        type: 'decision',
        x: 500,
        y: 100,
        details: {
          userVoice: '我要的是那个时刻，不是大概',
          concerns: ['能否锁定具体时间', '会不会被挤掉', '准点保障'],
          solutions: ['档期选择器精确到分钟', '支付后锁档', '准点保障/补偿机制'],
          interactive: 'schedule-selector',
          metrics: ['降低流失', '提升转化']
        }
      },
      {
        id: 'n4',
        label: '内容预审',
        type: 'state',
        x: 700,
        y: 100,
        details: {
          userVoice: '内容会不会被拒绝',
          concerns: ['审核标准', '审核时间', '被拒怎么办'],
          solutions: ['明确审核标准', '快速审核（Mock）', '支持修改重提']
        }
      },
      {
        id: 'n5',
        label: '支付成功：锁定档期',
        type: 'action',
        x: 900,
        y: 100,
        details: {
          userVoice: '支付后真的能锁定吗',
          concerns: ['锁档是否可靠', '支付安全', '退款政策'],
          solutions: ['支付后立即锁档', '安全支付通道', '支持退款']
        }
      },
      {
        id: 'n6',
        label: '到点播放&回执',
        type: 'state',
        x: 1100,
        y: 100,
        details: {
          userVoice: '播放时我在现场，需要记录这一刻',
          concerns: ['是否准时播放', '如何获取回执', '能否分享'],
          solutions: ['准点播放保障', '自动生成回执', '支持分享到社交平台'],
          metrics: ['提升分享']
        }
      }
    ]
  },
  p2: {
    id: 'p2',
    title: '路过冲动下单（即时主线）',
    summary: '突出"首屏弹窗就告诉预计等待/下一次播放"的确定性',
    nodes: [
      {
        id: 'n1',
        label: '现场看到大屏',
        type: 'trigger',
        x: 100,
        y: 100,
        details: {
          userVoice: '哇，这个好有意思，我也想上墙',
          concerns: ['现在下单要等多久', '会不会等很久', '值不值得等'],
          solutions: ['首屏弹窗显示等待时间', '实时队列状态', '等待预测']
        }
      },
      {
        id: 'n2',
        label: '首屏弹窗：预计等待&下一次播放',
        type: 'decision',
        x: 300,
        y: 100,
        details: {
          userVoice: '现在下单：预计 X 分钟后上墙（下一次 HH:MM）',
          concerns: ['预计等待是否准确', '前方有多少单', '支付后是否锁位'],
          solutions: ['实时计算预计等待', '显示前方队列数', '支付后锁位（未支付不占位）'],
          interactive: 'wait-prediction',
          metrics: ['降低流失', '提升转化']
        }
      },
      {
        id: 'n3',
        label: '一键模板：一句话+预览',
        type: 'action',
        x: 500,
        y: 100,
        details: {
          userVoice: '不会做？一键模板',
          concerns: ['模板是否简单', '能否快速完成', '预览效果'],
          solutions: ['提供一句话模板', '快速编辑', '实时预览']
        }
      },
      {
        id: 'n4',
        label: '假支付成功：进入队列',
        type: 'action',
        x: 700,
        y: 100,
        details: {
          userVoice: '支付后真的能上墙吗',
          concerns: ['支付安全', '是否真的锁位', '能否退款'],
          solutions: ['安全支付', '支付后立即锁位', '支持退款']
        }
      },
      {
        id: 'n5',
        label: '排队倒计时',
        type: 'state',
        x: 900,
        y: 100,
        details: {
          userVoice: '还要等多久，我该准备什么',
          concerns: ['倒计时是否准确', '何时到最佳拍摄点', '会不会错过'],
          solutions: ['实时倒计时', '2分钟前提醒', '播放提醒'],
          interactive: 'countdown',
          metrics: ['提升转化']
        }
      },
      {
        id: 'n6',
        label: '播放完成：回执&分享',
        type: 'state',
        x: 1100,
        y: 100,
        details: {
          userVoice: '我要分享这个时刻',
          concerns: ['如何获取回执', '回执质量', '分享便利性'],
          solutions: ['自动生成回执', '高清回执', '一键分享'],
          metrics: ['提升分享']
        }
      }
    ]
  },
  p3: {
    id: 'p3',
    title: '路过但不想等（即时→预约切换）',
    summary: '展示"等太久不流失"的产品兜底策略',
    nodes: [
      {
        id: 'n1',
        label: '首屏弹窗看到等待太久',
        type: 'decision',
        x: 100,
        y: 100,
        details: {
          userVoice: '等太久？一键改预约',
          concerns: ['等待时间太长', '不想等', '但愿意晚点回来'],
          solutions: ['显示等待时间', '一键改预约按钮', '预约档期选择'],
          interactive: 'wait-prediction'
        }
      },
      {
        id: 'n2',
        label: '一键改预约',
        type: 'decision',
        x: 300,
        y: 100,
        details: {
          userVoice: '我不想等，但愿意晚点回来',
          concerns: ['改预约是否方便', '能否选择好时间', '是否收费'],
          solutions: ['一键切换预约', '档期选择器', '预约不额外收费'],
          interactive: 'schedule-selector',
          metrics: ['降低流失']
        }
      },
      {
        id: 'n3',
        label: '到点提醒&回执',
        type: 'state',
        x: 500,
        y: 100,
        details: {
          userVoice: '不到场也有回执',
          concerns: ['如何获取提醒', '回执质量', '能否分享'],
          solutions: ['30/10/2分钟提醒', '自动生成回执', '支持分享'],
          metrics: ['提升分享']
        }
      }
    ]
  },
  p4: {
    id: 'p4',
    title: '粉丝应援（组织型）',
    summary: '展示"众筹名额 + 每个人都有参与凭证"',
    nodes: [
      {
        id: 'n1',
        label: '站子/KOL 发起',
        type: 'trigger',
        x: 100,
        y: 100,
        details: {
          userVoice: '我们要为偶像应援',
          concerns: ['如何发起', '能否众筹', '如何管理'],
          solutions: ['发起应援活动', '众筹机制', '名额管理']
        }
      },
      {
        id: 'n2',
        label: '粉丝购买名额',
        type: 'action',
        x: 300,
        y: 100,
        details: {
          userVoice: '我也要参与，购买名额',
          concerns: ['剩余名额', '进度如何', '是否公平'],
          solutions: ['显示剩余名额/进度', '实时更新', '公平分配']
        }
      },
      {
        id: 'n3',
        label: '锁定应援窗口',
        type: 'decision',
        x: 500,
        y: 100,
        details: {
          userVoice: '锁定应援时间窗口',
          concerns: ['能否锁定', '时间是否合适', '是否可靠'],
          solutions: ['档期选择器', '锁定机制', '准点保障'],
          interactive: 'schedule-selector'
        }
      },
      {
        id: 'n4',
        label: '播放&回执分发',
        type: 'state',
        x: 700,
        y: 100,
        details: {
          userVoice: '每个参与者拿到"我也上过墙"的凭证',
          concerns: ['如何分发', '回执质量', '能否分享'],
          solutions: ['自动分发回执', '高清回执', '支持分享'],
          metrics: ['提升分享']
        }
      }
    ]
  },
  p5: {
    id: 'p5',
    title: '游客打卡（轻模板即时）',
    summary: '展示"轻模板 + 纪念卡/地标水印"',
    nodes: [
      {
        id: 'n1',
        label: '游客路过想打卡',
        type: 'trigger',
        x: 100,
        y: 100,
        details: {
          userVoice: '来南京路旅游，想打卡留念',
          concerns: ['如何快速打卡', '等待时间', '纪念价值'],
          solutions: ['轻模板快速完成', '等待预测', '纪念卡生成']
        }
      },
      {
        id: 'n2',
        label: '显示预计等待&下一次播放',
        type: 'decision',
        x: 300,
        y: 100,
        details: {
          userVoice: '现在下单多久能上墙',
          concerns: ['等待时间', '是否值得等', '能否预约'],
          solutions: ['等待预测弹窗', '实时状态', '支持改预约'],
          interactive: 'wait-prediction'
        }
      },
      {
        id: 'n3',
        label: '选择旅行打卡模板',
        type: 'action',
        x: 500,
        y: 100,
        details: {
          userVoice: '选择旅行打卡模板（中英切换）',
          concerns: ['模板是否好看', '能否中英切换', '是否简单'],
          solutions: ['提供旅行模板', '支持中英切换', '一键使用']
        }
      },
      {
        id: 'n4',
        label: '播放&生成纪念卡',
        type: 'state',
        x: 700,
        y: 100,
        details: {
          userVoice: '生成纪念卡/地标水印',
          concerns: ['纪念卡质量', '地标水印', '能否分享'],
          solutions: ['高清纪念卡', '地标水印', '支持分享'],
          metrics: ['提升分享']
        }
      }
    ]
  },
  p6: {
    id: 'p6',
    title: '大屏捉迷藏活动（线上线下联动）',
    summary: '展示"活动页也要有等待预测 → 引导下单转化"',
    nodes: [
      {
        id: 'n1',
        label: '大屏出题线索/暗号',
        type: 'trigger',
        x: 100,
        y: 100,
        details: {
          userVoice: '大屏上出现了线索，我要参与',
          concerns: ['如何参与', '线索在哪里', '如何核销'],
          solutions: ['大屏显示线索', '扫码参与', '线下核销']
        }
      },
      {
        id: 'n2',
        label: '线下找到点位扫码核销',
        type: 'action',
        x: 300,
        y: 100,
        details: {
          userVoice: '找到点位，扫码核销',
          concerns: ['如何核销', '是否成功', '能否领奖'],
          solutions: ['扫码核销', '实时反馈', '自动领奖']
        }
      },
      {
        id: 'n3',
        label: '领奖：券/赠送上墙秒数',
        type: 'action',
        x: 500,
        y: 100,
        details: {
          userVoice: '领到奖励，想上墙',
          concerns: ['奖励如何使用', '上墙等待时间', '是否值得'],
          solutions: ['奖励说明', '等待预测', '引导下单']
        }
      },
      {
        id: 'n4',
        label: '活动页引导：现在下单多久能上墙',
        type: 'decision',
        x: 700,
        y: 100,
        details: {
          userVoice: '活动页引导：现在下单多久能上墙',
          concerns: ['等待时间', '是否立即下单', '能否预约'],
          solutions: ['等待预测弹窗', '实时状态', '支持改预约'],
          interactive: 'wait-prediction',
          metrics: ['提升转化']
        }
      },
      {
        id: 'n5',
        label: '播放&获奖者上墙滚动',
        type: 'state',
        x: 900,
        y: 100,
        details: {
          userVoice: '看到自己上墙了',
          concerns: ['是否播放', '回执质量', '能否分享'],
          solutions: ['准时播放', '高清回执', '支持分享'],
          metrics: ['提升分享']
        }
      }
    ]
  }
}

export default function FlowViewer() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathId = searchParams.get('id') || 'p1'
  const flowPath = flowPaths[pathId] || flowPaths.p1
  
  const [selectedNode, setSelectedNode] = useState<FlowNode | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState<'wait-prediction' | 'schedule-selector' | 'countdown' | null>(null)

  const handleNodeClick = (node: FlowNode) => {
    setSelectedNode(node)
    if (node.details.interactive) {
      setModalType(node.details.interactive)
      setShowModal(true)
    }
  }

  const getNodeColor = (type: string) => {
    switch (type) {
      case 'trigger': return '#52c41a'
      case 'decision': return '#1890ff'
      case 'action': return '#fa8c16'
      case 'state': return '#722ed1'
      case 'risk': return '#f5222d'
      default: return '#666'
    }
  }

  return (
    <div className="flow-viewer-container">
      <div className="flow-viewer-header">
        <button className="back-btn" onClick={() => router.push('/path-map')}>
          ← 返回路径地图
        </button>
        <div className="header-content">
          <h1>{flowPath.title}</h1>
          <p className="summary">{flowPath.summary}</p>
        </div>
      </div>

      <div className="flow-viewer-content">
        <div className="flow-diagram">
          <svg width="100%" height="200" viewBox="0 0 1200 200" className="flow-svg">
            {flowPath.nodes.map((node, index) => {
              const nextNode = flowPath.nodes[index + 1]
              return (
                <g key={node.id}>
                  {nextNode && (
                    <line
                      x1={node.x + 60}
                      y1={node.y + 30}
                      x2={nextNode.x}
                      y2={nextNode.y + 30}
                      stroke="#ccc"
                      strokeWidth="2"
                      markerEnd="url(#arrowhead)"
                    />
                  )}
                  <rect
                    x={node.x}
                    y={node.y}
                    width="120"
                    height="60"
                    rx="8"
                    fill={getNodeColor(node.type)}
                    stroke="#fff"
                    strokeWidth="2"
                    className="flow-node"
                    onClick={() => handleNodeClick(node)}
                    style={{ cursor: 'pointer' }}
                  />
                  <text
                    x={node.x + 60}
                    y={node.y + 40}
                    textAnchor="middle"
                    fill="white"
                    fontSize="12"
                    fontWeight="500"
                    pointerEvents="none"
                  >
                    {node.label}
                  </text>
                </g>
              )
            })}
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 10 3, 0 6" fill="#ccc" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="node-details-panel">
          {selectedNode ? (
            <div className="details-content">
              <div className="node-header">
                <h2>{selectedNode.label}</h2>
                <span className={`node-type type-${selectedNode.type}`}>
                  {selectedNode.type === 'trigger' && '触发'}
                  {selectedNode.type === 'decision' && '决策'}
                  {selectedNode.type === 'action' && '动作'}
                  {selectedNode.type === 'state' && '状态'}
                  {selectedNode.type === 'risk' && '风控'}
                </span>
              </div>

              <div className="detail-section">
                <h3>用户一句话心声</h3>
                <p className="user-voice">{selectedNode.details.userVoice}</p>
              </div>

              <div className="detail-section">
                <h3>用户关注点</h3>
                <ul>
                  {selectedNode.details.concerns.map((concern, idx) => (
                    <li key={idx}>{concern}</li>
                  ))}
                </ul>
              </div>

              <div className="detail-section">
                <h3>我们的机制/界面怎么解决</h3>
                <ul>
                  {selectedNode.details.solutions.map((solution, idx) => (
                    <li key={idx}>{solution}</li>
                  ))}
                </ul>
              </div>

              {selectedNode.details.interactive && (
                <div className="detail-section">
                  <button
                    className="interactive-btn"
                    onClick={() => {
                      setModalType(selectedNode.details.interactive!)
                      setShowModal(true)
                    }}
                  >
                    体验交互组件 →
                  </button>
                </div>
              )}

              {selectedNode.details.metrics && (
                <div className="detail-section">
                  <h3>指标意义</h3>
                  <div className="metrics">
                    {selectedNode.details.metrics.map((metric, idx) => (
                      <span key={idx} className="metric-tag">{metric}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="no-selection">
              <p>点击左侧节点查看详情</p>
            </div>
          )}
        </div>
      </div>

      {showModal && modalType === 'wait-prediction' && (
        <WaitPredictionModal
          onClose={() => setShowModal(false)}
          onSwitchToReserve={() => {
            setShowModal(false)
            router.push('/flow-viewer?id=p3')
          }}
        />
      )}

      {showModal && modalType === 'schedule-selector' && (
        <ScheduleSelector onClose={() => setShowModal(false)} />
      )}

      {showModal && modalType === 'countdown' && (
        <QueueCountdown onClose={() => setShowModal(false)} />
      )}
    </div>
  )
}
