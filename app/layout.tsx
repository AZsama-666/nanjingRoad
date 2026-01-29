import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '南京路大屏 C 端产品化 Demo',
  description: '展示不同 C 端用户如何下单上墙的前端演示页',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
