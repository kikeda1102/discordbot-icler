/**
 * Markdown 関連のユーティリティ
 */

const PAIRED_BOLD_PATTERN = /(\*\*|__)(?=\S)([\s\S]*?\S)\1/g;
const LEFTOVER_ASTERISKS_PATTERN = /\*\*/g;

/**
 * 太字記法を取り除く。プッシュ通知では Markdown が描画されず、記号がそのまま表示されるため。
 * 本文全体に適用すると URL 内の __ が壊れるので、外部から受け取った値にだけ適用する。
 */
export const stripMarkdownBold = (text: string): string =>
  text
    .replace(PAIRED_BOLD_PATTERN, "$2")
    .replace(LEFTOVER_ASTERISKS_PATTERN, "");
