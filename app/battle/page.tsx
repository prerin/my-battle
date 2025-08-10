import BattleClient from './battle-client';

// サーバーコンポーネント（デフォルト）
export default async function BattlePage({
  searchParams,
}: {
  searchParams: Promise<{ m1?: string; m2?: string }>;
}) {
  const params = await searchParams;
  const m1Name = params.m1 ?? "";
  const m2Name = params.m2 ?? "";

  return <BattleClient m1Name={m1Name} m2Name={m2Name} />;
}
