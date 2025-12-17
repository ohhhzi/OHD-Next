import { notFound } from 'next/navigation';

// 确保 Props 类型匹配目录参数
interface Props {
  params: { id: string };
}

export default async function UserDetailPage({ params }: Props) {
  // 等待参数解析
  const resolvedParams = await params;
  const userId = Number(resolvedParams.id);
  
  if (userId > 10) notFound();
  return <div>UserDetailPage {userId}</div>;
}