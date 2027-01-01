import { useRef, useState } from "react";

/** Копирует текст из поля. Если браузер запретил, выделяет его, чтобы человек скопировал сам */
export function useCopy() {
  const box = useRef<HTMLTextAreaElement>(null);
  const [sent, setSent] = useState<"" | "ok" | "manual">("");
  // Ссылка рядом открывает Telegram сама, а копирование успевает стартовать в том же нажатии
  const copy = (text: string) => {
    const fallback = () => {
      const el = box.current;
      if (!el) return setSent("manual");
      el.focus({ preventScroll: true });
      el.select();
      setSent(document.execCommand("copy") ? "ok" : "manual");
    };
    if (!navigator.clipboard) return fallback();
    navigator.clipboard.writeText(text).then(() => setSent("ok"), fallback);
  };
  return { box, sent, setSent, copy };
}
