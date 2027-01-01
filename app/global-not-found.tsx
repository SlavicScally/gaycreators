import type { Metadata } from "next";
import Lost from "@/components/Lost";
import Ribbon from "@/components/Ribbon";
import { LOST } from "@/lib/i18n/detect";
import de from "@/lib/i18n/de";
import en from "@/lib/i18n/en";
import es from "@/lib/i18n/es";
import fr from "@/lib/i18n/fr";
import it from "@/lib/i18n/it";
import nl from "@/lib/i18n/nl";
import pt from "@/lib/i18n/pt";
import ru from "@/lib/i18n/ru";
import { Csp, fonts } from "./shell";

export { viewport } from "./shell";

export const metadata: Metadata = { title: "GCN", referrer: "no-referrer" };

// Файл 404 один на весь сайт, поэтому берёт с собой свои строки на всех языках
const pick = ({ notFound, exit, exitUrl, nav }: typeof ru) => ({ notFound, exit, exitUrl, home: nav.home });
const texts = {
  en: pick(en), es: pick(es), fr: pick(fr), de: pick(de), it: pick(it), nl: pick(nl), pt: pick(pt), ru: pick(ru),
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fonts} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <Csp />
        <script dangerouslySetInnerHTML={{ __html: LOST }} />
      </head>
      <body>
        <Ribbon />
        <Lost texts={texts} />
      </body>
    </html>
  );
}
