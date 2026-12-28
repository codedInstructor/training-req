"use client";

import type { Dictionary } from "@/lib/dictionaries/en";
import { fetchKwdPerUsd } from "@/lib/exchangeRate";
import { formatConvertedPrice } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import { convert, type Price } from "@/lib/money";
import { useRemoteData } from "@/lib/useRemoteData";
import { InfoCard } from "./InfoCard";

type Props = { price: Price; locale: Locale; labels: Dictionary["conversion"] };

/** Shows a KWD price in USD, or a USD price in KWD. */
export function ConvertedPriceCard({ price, locale, labels }: Props) {
  const { data: kwdPerUsd, failed, retry } = useRemoteData(fetchKwdPerUsd);

  return (
    <InfoCard failed={failed} labels={labels} onRetry={retry}>
      {kwdPerUsd && (
        <>
          <p className="wrap-anywhere">
            {labels.about}{" "}
            <bdi className="font-medium">
              {formatConvertedPrice(convert(price, kwdPerUsd), locale)}
            </bdi>
          </p>
          {/* The free exchange rate service requires this link. */}
          <a
            href="https://www.exchangerate-api.com"
            target="_blank"
            rel="noreferrer"
            className="mt-1 inline-block text-sm text-muted underline underline-offset-4"
          >
            {labels.source}
          </a>
        </>
      )}
    </InfoCard>
  );
}
