// Все внешние адреса и настройки сайта в одном месте
export const site = {
  name: "Gay Creator Network",
  /** Адрес сайта без косой черты в конце */
  url: "https://gaycreators.org",
  channel: "https://t.me/GayCreators",
  /** Telegram ID канала. В отличие от названия и ссылки, его нельзя подделать */
  channelId: "5915492149",
  /** Личные сообщения канала: сюда уходят заявки */
  direct: "https://t.me/GayCreators?direct",
  /** ID Google Analytics вида G-XXXXXXX. Пока пусто, аналитика не загружается совсем. */
  gaId: "G-CZS5M3C1BE",
  /** Коды подтверждения сайта из Google Search Console, Яндекс Вебмастера и Bing Webmaster Tools */
  verify: { google: "hmpylq47WyAUzevmiT5zAXToiodk7FD6EtsSjkBz4IM", yandex: "", bing: "" },
};

/** Почтовые ящики на gaycreators.org для блока «Официальные контакты» в подвале. Подписи к ним — org.mail в словарях */
export const MAIL = ["contact", "members", "compliance", "partnerships", "press", "legal", "chair"].map((box) => `${box}@gaycreators.org`);

/** Сюда приходят заявки на вступление по почте */
export const APPLY_MAIL = MAIL[1];
