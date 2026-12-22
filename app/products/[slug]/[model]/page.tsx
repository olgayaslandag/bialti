import { notFound } from 'next/navigation';
import { PRODUCT_GROUPS } from '@/lib/data';
import { ModelSpecClient } from '@/components/ModelSpecClient';

export function generateStaticParams() {
  return PRODUCT_GROUPS.flatMap((group) =>
    group.models.map((model) => ({
      slug: group.slug,
      model: model.slug,
    }))
  );
}

export default async function ProductModelDetailPage({
  params,
}: {
  params: Promise<{ slug: string; model: string }>;
}) {
  const { slug, model: modelSlug } = await params;
  const group = PRODUCT_GROUPS.find((g) => g.slug === slug);
  if (!group) notFound();

  const model = group.models.find((m) => m.slug === modelSlug);
  if (!model) notFound();

  return <ModelSpecClient group={group} model={model} />;
}
