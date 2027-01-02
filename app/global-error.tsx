"use client";

import { useEffect, useState } from "react";
import { isLocale, type Locale } from "@/lib/i18n/locales";

const KEY = "reloaded";
const PAUSE = 30_000;

// Файл попадает в браузер на каждой странице, поэтому словари сюда не импортируем
const TEXTS: Record<Locale, [title: string, text: string, reload: string, home: string]> = {
  en: ["The page didn’t load", "Check your connection and reload the page.", "Reload", "Go to home page"],
  es: ["La página no se ha cargado", "Comprueba la conexión y vuelve a cargar la página.", "Recargar", "Ir al inicio"],
  fr: ["La page ne s’est pas chargée", "Vérifie ta connexion et recharge la page.", "Recharger", "Retour à l’accueil"],
  de: ["Die Seite wurde nicht geladen", "Prüfe deine Verbindung und lade die Seite neu.", "Neu laden", "Zur Startseite"],
  it: ["La pagina non si è caricata", "Controlla la connessione e ricarica la pagina.", "Ricarica", "Vai alla home"],
  nl: ["De pagina is niet geladen", "Controleer je verbinding en laad de pagina opnieuw.", "Opnieuw laden", "Naar de startpagina"],
  pt: ["A página não carregou", "Verifique sua conexão e recarregue a página.", "Recarregar", "Ir para o início"],
  ru: ["Страница не загрузилась", "Проверьте интернет и обновите страницу.", "Обновить", "На главную"],
};

/** Можно ли перезагрузить страницу самим. Второй раз подряд нельзя, иначе она будет перезагружаться без конца */
function firstTime() {
  try {
    const last = Number(sessionStorage.getItem(KEY));
    sessionStorage.setItem(KEY, String(Date.now()));
    return Date.now() - last > PAUSE;
  } catch {
    return false; // хранилище закрыто, запомнить попытку негде
  }
}

/**
 * Скрипт страницы не загрузился: оборвалась связь или вышла новая версия сайта, а вкладка открыта со старой.
 * Обычно хватает перезагрузки, поэтому сначала делаем её сами. Не помогло — показываем экран с кнопкой.
 */
export default function GlobalError() {
  const [lang, setLang] = useState<Locale | null>(null);
  useEffect(() => {
    if (firstTime()) return location.reload();
    const found = location.pathname.split("/")[1];
    setLang(isLocale(found) ? found : "en");
  }, []);
  const t = lang && TEXTS[lang];
  const button = { font: "inherit", fontWeight: 700, padding: ".8em 1.4em", border: 0, cursor: "pointer", textDecoration: "none" };
  return (
    <html lang={lang ?? "en"} style={{ background: "#000", colorScheme: "dark" }}>
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeContent: "center", padding: "1.5rem", background: "#000", color: "#fff", font: "1.1rem/1.5 system-ui, sans-serif" }}>
        <title>GCN</title>
        {t && (
          <main>
            <h1 style={{ margin: 0, font: "700 2rem/1.2 system-ui, sans-serif" }}>{t[0]}</h1>
            <p>{t[1]}</p>
            <p style={{ display: "flex", flexWrap: "wrap", gap: ".75rem" }}>
              <button type="button" style={{ ...button, background: "#fff", color: "#000" }} onClick={() => location.reload()}>{t[2]}</button>
              <a href={`/${lang}/`} style={{ ...button, background: "#2c1a5e", color: "#fff" }}>{t[3]}</a>
            </p>
          </main>
        )}
      </body>
    </html>
  );
}
