import React, { Suspense } from 'react'
import UserTable from './UserTable'
import Link from 'next/link';

// 关键：searchParams 是 Promise 类型，需先 await 解包
interface Props {
  searchParams: Promise<{ sortOrder?: string }>; // 改为 Promise 类型，sortOrder 可选
}

const UsersPage = async ({ searchParams }: Props) => {
  // 解包 searchParams（Next.js 16+ 必须步骤）
  const parsedParams = await searchParams;
  // 设置默认值，避免无参数时报错
  const sortOrder = parsedParams?.sortOrder || 'name';

  return (
    <>
      <h1>User</h1>
            <Link href='/users/new' className='btn btn-neutral'>New</Link>
      <Suspense fallback={<div className="loading loading-spinner loading-md"></div>}>
        <UserTable sortOrder={sortOrder} />
      </Suspense>
      
    </>
  )
}

export default UsersPage