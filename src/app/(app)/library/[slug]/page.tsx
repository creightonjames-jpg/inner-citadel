import { PASSAGES } from "@/lib/content";
import { PassageDetail } from "./PassageDetail";

export function generateStaticParams() {
  return PASSAGES.map((p) => ({ slug: p.id }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PassageDetail slug={slug} />;
}
