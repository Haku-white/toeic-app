/**
 * 学習セッション（語彙SRSレビュー・文法ドリル・総合問題）の出題データを取得するuseQuery向けの共通オプション。
 *
 * QueryClientの既定（staleTime 0・refetchOnWindowFocus true・gcTime 5分）のままだと、セッションの途中で
 * タブ/アプリに戻っただけで出題リストが取り直され、次のような不具合が起きていた（DESIGN.md 更新履歴 2026-12-23参照）。
 * - 文法ドリル/総合問題: シャッフルし直され、回答済みの状態(selectedIndex)のまま別の問題が表示される
 * - 語彙SRSレビュー: 復習済みのカードが期日リストから抜けてcurrentIndexがずれ、カードを飛ばす
 * - 再訪問時: キャッシュに残った前回のリストが先に表示され、復習済みのカードを再評価できてしまう
 *
 * そこで、セッション中は一度取得したリストを固定し(staleTime: Infinity・再取得なし)、画面を離れたら
 * キャッシュを即破棄して(gcTime: 0)、次のセッションは必ず最新のデータから始める。
 * 全体のQueryClient既定は変えず、セッション用クエリだけに適用する。
 */
export const SESSION_QUERY_OPTIONS = {
  staleTime: Infinity,
  gcTime: 0,
  refetchOnWindowFocus: false,
  refetchOnReconnect: false,
} as const
