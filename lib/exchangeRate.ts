type ApiResponse = {
  result: string;
  time_next_update_unix: number;
  rates: { KWD: number };
};

let cached: { kwdPerUsd: number; expiresAt: number } | null = null;

/** Gets how many Kuwaiti dinars one US dollar buys. The rate changes daily, so it is reused until then. */
export async function fetchKwdPerUsd(signal: AbortSignal): Promise<number> {
  if (cached && Date.now() < cached.expiresAt) return cached.kwdPerUsd;

  const response = await fetch("https://open.er-api.com/v6/latest/USD", { signal });
  if (!response.ok) throw new Error(`Exchange rate request failed: ${response.status}`);

  const body: ApiResponse = await response.json();
  const kwdPerUsd = body.rates?.KWD;
  if (body.result !== "success" || !(kwdPerUsd > 0)) throw new Error("No exchange rate returned");

  cached = { kwdPerUsd, expiresAt: body.time_next_update_unix * 1000 };
  return kwdPerUsd;
}
