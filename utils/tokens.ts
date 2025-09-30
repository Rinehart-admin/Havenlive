// utils/tokens.ts
export const TOKEN_RATE = 1; // $1 = 1 token

export function usdToTokens(usd: number): number {
  return usd / TOKEN_RATE;
}

export function tokensToUsd(tokens: number): number {
  return tokens * TOKEN_RATE;
}
