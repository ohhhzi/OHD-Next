// app/proxy.ts
import { NextResponse, type NextRequest } from 'next/server'

// 替代原 ProxyHandler：直接用 NextRequest 明确 request 类型
const proxyHandler = async (request: NextRequest) => {
  const { nextUrl } = request

  // 匹配 /users/:id* 路由（等价于原 matcher）
  if (/^\/users\/.+/.test(nextUrl.pathname)) {
    return NextResponse.next()
  }

  // 其他路由正常放行
  return NextResponse.next()
}

export default proxyHandler