import { GUIDES } from "@/lib/content";
import { GuideDetail } from "./GuideDetail";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <GuideDetail slug={slug} />;
}
