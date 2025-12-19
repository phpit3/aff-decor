import { FeedDetailPage } from '@/components/FeedDetailPage';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <FeedDetailPage postId={id} />;
}
