type Source = { name: string; url: string; read: (answer: any) => unknown }; // eslint-disable-line @typescript-eslint/no-explicit-any

/** Откуда берём цену Monero в долларах, по очереди. Годятся только сервисы без ключа, которые отвечают браузеру (CORS). Названы в политике конфиденциальности, раздел 3.2 */
const SOURCES: Source[] = [
  { name: "CoinGecko", url: "https://api.coingecko.com/api/v3/simple/price?ids=monero&vs_currencies=usd", read: (a) => a.monero.usd },
  { name: "Kraken", url: "https://api.kraken.com/0/public/Ticker?pair=XMRUSD", read: (a) => a.result.XXMRZUSD.c[0] },
  { name: "CoinPaprika", url: "https://api.coinpaprika.com/v1/tickers/xmr-monero", read: (a) => a.quotes.USD.price },
  { name: "CoinLore", url: "https://api.coinlore.net/api/ticker/?id=28", read: (a) => a[0].price_usd },
];
/** Адреса для Content-Security-Policy */
export const RATE_HOSTS = SOURCES.map(({ url }) => new URL(url).origin).join(" ");

const PATIENCE = 1200, LIMIT = 8000;
export type Price = { price: number; from: string };

async function ask({ name, url, read }: Source, signal: AbortSignal): Promise<Price> {
  const answer = await fetch(url, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", signal });
  const price = answer.ok ? Number(read(await answer.json())) : 0;
  if (!(price > 0 && price < Infinity)) throw new Error(name);
  return { price, from: name };
}

/** Первый пришедший курс. Следующий источник подключается сразу после ошибки или через PATIENCE мс молчания, прежний при этом ещё ждём */
export function getPrice() {
  return new Promise<Price>((done, fail) => {
    const stop = new AbortController();
    let next = 0, failed = 0, timer: ReturnType<typeof setTimeout>;
    const end = () => { clearTimeout(timer); clearTimeout(limit); stop.abort(); };
    const limit = setTimeout(() => { end(); fail(new Error("rate")); }, LIMIT);
    const start = () => {
      clearTimeout(timer);
      if (next >= SOURCES.length || stop.signal.aborted) return;
      const mine = ++next;
      timer = setTimeout(start, PATIENCE);
      ask(SOURCES[mine - 1], stop.signal).then((price) => { end(); done(price); }, () => {
        if (stop.signal.aborted) return;
        if (++failed === SOURCES.length) { end(); fail(new Error("rate")); }
        else if (mine === next) start();
      });
    };
    start();
  });
}
