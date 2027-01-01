import type { PressId } from "../press";
import type { Locale } from "./locales";

// Блок «Предай огласке»: он одинаковый во всех инструкциях и стоит последним. Организации и адреса лежат в lib/press.ts
export type PressKind = "leak" | "deepfake" | "threat" | "doxxing" | "ban";
type Step = [title: string, how: string];
type Text = {
  title: string;
  why: string;
  /** Полный отчёт, расследователи, СМИ, НКО и профсоюзы, комментарий */
  steps: [Step, Step, Step, Step, Step];
  /** Второй шаг для блокировки аккаунта */
  ban: string;
  send: string;
  sample: { report: string; pitch: string; support: string };
  about: Record<PressId, string>;
  /** Тема письма и первая фраза */
  facts: Record<PressKind, [subject: string, fact: string]>;
  report: string;
  pitch: [subject: string, body: string];
  support: [subject: string, body: string];
};

const ru: Text = {
  title: "Предай огласке",
  why: "Когда о деле пишут, площадкам, банкам и следователям труднее промолчать. Журналисты сопоставляют такие истории, находят других пострадавших и тех, кто получает деньги. Пиши сразу после заявлений и жалоб, суда ждать не нужно.",
  steps: [
    ["Напиши полный отчёт", "Опиши по датам, что произошло, кто это сделал, сколько заработал, куда ты обращался и что ответили. Приложи ссылки, скриншоты и номера заявлений. Сами интимные записи никому не отправляй, на скриншотах закрой лицо и тело. Сделай две версии: полную для редакций и юристов и открытую, без личных данных и имени подозреваемого."],
    ["Напиши журналистам-расследователям", "Они разбирают преступные сети: кто владеет каналами, через чьи карты и кошельки идут деньги. Отправь короткое письмо всем, а полный отчёт — тем, кто ответит. Укажи, где ещё ты видел тех же людей, ботов и реквизиты."],
    ["Расскажи СМИ", "Технологические издания пишут о площадках, ЛГБТ-медиа — о правах сообщества, отраслевые — о пиратстве и условиях для авторов. Предложи готовую историю: что случилось, чем это доказано и кто не ответил на твои жалобы."],
    ["Подключи НКО и профсоюзы", "Отправь отчёт тем, кто защищает авторов, секс-работников, работников платформ и цифровые права. Попроси публично высказаться, написать площадке и властям, посоветовать юриста и журналиста."],
    ["Дай комментарий и дополняй отчёт", "До разговора письменно договорись об условиях: имя, лицо и голос не показывать, цитаты прислать тебе на проверку. Опубликуй открытую версию отчёта у себя и дополняй её: кто ответил, что удалили, чем закончилась проверка. Ссылки на статьи отправь полиции, площадке и суду, а отчёт пришли в Объединение."],
  ],
  ban: "Они изучают, как площадки обращаются с людьми и деньгами. Отправь короткое письмо всем, а полный отчёт — тем, кто ответит. Укажи, скольких ещё авторов заблокировали так же и сколько денег удержали.",
  send: "Прислать отчёт в GCN",
  sample: { report: "Образец полного отчёта", pitch: "Письмо в редакцию на русском", support: "Письмо в НКО и профсоюз на русском" },
  about: {
    occrp: "Расследует организованную преступность и коррупцию по всему миру.",
    icij: "Международный консорциум журналистов-расследователей.",
    investigateEurope: "Команда журналистов из разных стран Европы. Можно написать анонимно через Tor.",
    tbij: "Британское бюро журналистских расследований.",
    ftm: "Редакция из Нидерландов, расследует движение денег в Европе. Можно написать анонимно.",
    bellingcat: "Находит людей и сети по открытым данным.",
    insight: "Расследует организованную преступность в Латинской Америке. Пиши на английском или испанском.",
    gitoc: "Сеть экспертов по транснациональной преступности. Публикует исследования для властей и ООН.",
    aiForensics: "В 2026 году описала сети в Telegram, где торгуют интимными снимками без согласия.",
    media404: "Пишет о технологиях, дипфейках и adult-индустрии. Почта и Signal журналистов — на странице.",
    torrentfreak: "Пишет о пиратстве и авторском праве.",
    markup: "Изучает, как технологии и площадки вредят людям.",
    restOfWorld: "Пишет о технологиях за пределами западных стран.",
    bbc: "Принимает истории от людей из любой страны.",
    pinknews: "ЛГБТ-издание, Великобритания.",
    advocate: "ЛГБТ-издание, США.",
    xbiz: "Новости adult-индустрии.",
    fsc: "Ассоциация adult-индустрии США.",
    apag: "Профсоюз исполнителей adult-индустрии США.",
    eswa: "Объединяет организации секс-работников Европы и Центральной Азии.",
    uvw: "Британский профсоюз, в который принимают секс-работников.",
    uni: "Всемирное объединение профсоюзов сферы услуг, медиа и развлечений.",
    fairwork: "Оценивает условия труда на платформах. В 2025 году выпустил отчёт о секс-работе через платформы.",
    notYourPorn: "Помогает тем, чьи интимные записи опубликовали без согласия, и добивается новых законов.",
    eff: "Защищает свободу слова и частную жизнь в интернете.",
    foxglove: "Юристы, которые судятся с технологическими компаниями.",
    hrw: "Документирует нарушения прав человека по всему миру.",
    cisac: "Объединяет авторские общества разных стран.",
  },
  facts: {
    leak: ["торговля крадеными интимными записями", "Неизвестные украли мои интимные записи, опубликовали их без моего согласия и продают доступ."],
    deepfake: ["порнодипфейки с реальными людьми", "Неизвестные сделали порнодипфейк с моим лицом и опубликовали его без моего согласия."],
    threat: ["шантаж интимными записями", "У меня вымогают деньги и угрожают опубликовать мои интимные записи."],
    doxxing: ["травля и публикация личных данных", "Неизвестные опубликовали мои личные данные, чтобы навредить мне."],
    ban: ["площадка блокирует авторов и удерживает их деньги", "Площадка заблокировала мой аккаунт и лишила меня дохода."],
  },
  report: `ОТЧЁТ О ПРОИСШЕСТВИИ
Дата: [число, месяц, год]
Автор: [псевдоним], [страна]

1. Коротко
{fact} [Ещё два-три предложения о главном]

2. Что происходило
[Дата]: [событие и ссылка на доказательство]
[Дата]: [событие и ссылка на доказательство]

3. Кто участвует
[Ники, Telegram ID, сайты, компании и их роль. Отдельно: что знаю точно, что предполагаю]

4. Где опубликовано
[Ссылки, по одной на строку, с датой]

5. Деньги
[Цена доступа, число подписчиков, карты, счета, кошельки, удержанные суммы]

6. Куда я обращался(ась)
[Площадка, банк, хостинг, регулятор]: [дата], [ответ или «не ответили»]

7. Заявления о преступлении
[Орган, страна, дата, номер]

8. Последствия
[Потерянный доход, переезд, лечение, угрозы]

9. Чего я добиваюсь
[Удалить записи, заблокировать деньги, наказать виновных, изменить правила площадки]

10. Доказательства
[Список скриншотов, заверенных страниц, писем и документов]

11. Что можно публиковать
Можно: [перечисли]
Нельзя: моё имя, лицо, голос, адрес и интимные записи.`,
  pitch: ["Тема: История для расследования: {subject}", `Здравствуйте!

{fact} Такое происходит не только со мной: [сколько ещё людей, каналов или сайтов ты знаешь].

Что произошло: [три-четыре предложения с датами]
Кто участвует: [ники, ссылки, компании]
Деньги: [цены, суммы, число подписчиков, реквизиты]
Кто знал и не помог: [площадка, банк, хостинг, регулятор; дата обращения и ответ]
Заявление о преступлении: [страна, дата, номер]

У меня есть подробный отчёт по датам, скриншоты и ответы на жалобы. Готов(а) передать их и дать комментарий или интервью.

Условия: не публикуйте моё имя, лицо, голос и интимные записи. До публикации пришлите мне мои цитаты и подробности, по которым меня можно узнать.

Ко мне можно обращаться: [псевдоним]
Ответьте сюда: [отдельная почта или Signal]`],
  support: ["Тема: Просьба о поддержке: {subject}", `Здравствуйте!

{fact} Моя страна: [страна].

Что произошло: [три-четыре предложения с датами]
Куда я обращался(ась): [площадка, полиция, регулятор; дата и ответ]

Прошу вас:
1. Публично высказаться о таких случаях.
2. Написать площадке и властям в поддержку моих жалоб.
3. Посоветовать юриста и журналиста, которые ведут такие дела.
4. Сообщить, обращались ли к вам другие пострадавшие.

Пришлю подробный отчёт и доказательства. Не называйте моё имя без письменного согласия.

Ко мне можно обращаться: [псевдоним]
Ответьте сюда: [отдельная почта]`],
};

const en: Text = {
  title: "Go public",
  why: "Once a case is in the news, platforms, banks and investigators find it harder to stay silent. Journalists compare such stories and find other victims and the people who get the money. Write as soon as your reports and complaints are filed. You don’t have to wait for a court.",
  steps: [
    ["Write a full report", "Set out by date what happened, who did it, how much they made, whom you contacted and what they replied. Add links, screenshots and report numbers. Never send the intimate recordings themselves, and cover faces and bodies in screenshots. Make two versions: a full one for newsrooms and lawyers, and a public one without personal data or the suspect’s name."],
    ["Write to investigative journalists", "They take criminal networks apart: who owns the channels, whose cards and wallets the money goes through. Send a short letter to all of them and the full report to those who reply. Say where else you have seen the same people, bots and payment details."],
    ["Tell the media", "Tech outlets cover platforms, LGBTQ+ media cover the community’s rights, trade press covers piracy and creators’ conditions. Offer a ready story: what happened, what proves it and who ignored your complaints."],
    ["Bring in non-profits and unions", "Send the report to those who defend creators, sex workers, platform workers and digital rights. Ask them to speak out, write to the platform and the authorities, and recommend a lawyer and a journalist."],
    ["Give a comment and keep the report updated", "Before you talk, agree on the terms in writing: no name, face or voice, and your quotes sent to you for checking. Publish the public version of the report on your own pages and keep adding to it: who replied, what was removed, how the investigation ended. Send links to the articles to the police, the platform and the court, and send the report to GCN."],
  ],
  ban: "They look into how platforms treat people and money. Send a short letter to all of them and the full report to those who reply. Say how many other creators were banned the same way and how much money was withheld.",
  send: "Send the report to GCN",
  sample: { report: "Full report template", pitch: "Letter to a newsroom", support: "Letter to a non-profit or union" },
  about: {
    occrp: "Investigates organised crime and corruption worldwide.",
    icij: "The International Consortium of Investigative Journalists.",
    investigateEurope: "A team of journalists from different European countries. You can write anonymously through Tor.",
    tbij: "A British investigative newsroom.",
    ftm: "A newsroom from the Netherlands that follows money across Europe. You can write anonymously.",
    bellingcat: "Traces people and networks through open data.",
    insight: "Investigates organised crime in Latin America. Write in English or Spanish.",
    gitoc: "A network of experts on transnational crime. Publishes research for governments and the UN.",
    aiForensics: "In 2026 it exposed Telegram networks that trade intimate images without consent.",
    media404: "Covers technology, deepfakes and the adult industry. The page lists the reporters’ email and Signal.",
    torrentfreak: "Covers piracy and copyright.",
    markup: "Examines how technology and platforms harm people.",
    restOfWorld: "Covers technology outside the Western world.",
    bbc: "Takes stories from people in any country.",
    pinknews: "LGBTQ+ news, UK.",
    advocate: "LGBTQ+ news, US.",
    xbiz: "Adult industry news.",
    fsc: "The US adult industry association.",
    apag: "A US union of adult performers.",
    eswa: "Unites sex worker organisations in Europe and Central Asia.",
    uvw: "A British union that accepts sex workers.",
    uni: "A global federation of unions in services, media and entertainment.",
    fairwork: "Rates working conditions on platforms. In 2025 it published a report on platform sex work.",
    notYourPorn: "Supports people whose intimate recordings were published without consent and campaigns for new laws.",
    eff: "Defends free speech and privacy online.",
    foxglove: "Lawyers who take tech companies to court.",
    hrw: "Documents human rights abuses worldwide.",
    cisac: "Unites authors’ societies from different countries.",
  },
  facts: {
    leak: ["the trade in stolen intimate recordings", "Unknown people stole my intimate recordings, published them without my consent and sell access to them."],
    deepfake: ["sexual deepfakes of real people", "Unknown people made a sexual deepfake with my face and published it without my consent."],
    threat: ["blackmail with intimate recordings", "I am being blackmailed: they demand money and threaten to publish my intimate recordings."],
    doxxing: ["harassment and publication of personal data", "Unknown people published my personal data to harm me."],
    ban: ["a platform bans creators and keeps their money", "A platform banned my account and cut off my income."],
  },
  report: `INCIDENT REPORT
Date: [day, month, year]
Author: [pseudonym], [country]

1. In short
{fact} [Two or three more sentences on the main point]

2. Timeline
[Date]: [event and link to the evidence]
[Date]: [event and link to the evidence]

3. Who is involved
[Usernames, Telegram IDs, sites, companies and their role. Keep apart what I know and what I assume]

4. Where it is published
[Links, one per line, with dates]

5. Money
[Price of access, number of subscribers, cards, accounts, wallets, withheld amounts]

6. Whom I contacted
[Platform, bank, host, regulator]: [date], [reply, or “no reply”]

7. Crime reports
[Authority, country, date, number]

8. Harm
[Lost income, moving, treatment, threats]

9. What I want
[Recordings removed, money blocked, offenders punished, platform rules changed]

10. Evidence
[List of screenshots, certified pages, letters and documents]

11. What may be published
Yes: [list]
No: my name, face, voice, address and intimate recordings.`,
  pitch: ["Subject: Story tip: {subject}", `Hello,

{fact} I am not the only one: [how many other people, channels or sites you know of].

What happened: [three or four sentences with dates]
Who is involved: [usernames, links, companies]
Money: [prices, amounts, number of subscribers, payment details]
Who knew and did not help: [platform, bank, host, regulator; date of my complaint and the reply]
Crime report: [country, date, number]

I have a detailed report by date, screenshots and the replies to my complaints. I can share them and give a comment or an interview.

My terms: do not publish my name, face, voice or intimate recordings. Before publication, send me my quotes and any details that could identify me.

Name you can use: [pseudonym]
Reply to: [separate email or Signal]`],
  support: ["Subject: Request for support: {subject}", `Hello,

{fact} My country: [country].

What happened: [three or four sentences with dates]
Whom I contacted: [platform, police, regulator; date and reply]

I ask you to:
1. Speak out publicly about such cases.
2. Write to the platform and the authorities in support of my complaints.
3. Recommend a lawyer and a journalist who work on such cases.
4. Tell me whether other victims have contacted you.

I will send a detailed report and evidence. Do not use my name without my written consent.

Name you can use: [pseudonym]
Reply to: [separate email]`],
};

const es: Text = {
  title: "Hazlo público",
  why: "Cuando un caso sale en la prensa, a las plataformas, los bancos y los investigadores les cuesta más callar. Los periodistas comparan estas historias y encuentran a otras víctimas y a quienes cobran. Escribe en cuanto presentes tus denuncias y reclamaciones, no hace falta esperar al juicio.",
  steps: [
    ["Escribe un informe completo", "Explica por fechas qué pasó, quién lo hizo, cuánto ganó, a quién escribiste y qué te respondieron. Añade enlaces, capturas y números de denuncia. No envíes a nadie las grabaciones íntimas y tapa la cara y el cuerpo en las capturas. Haz dos versiones: una completa para redacciones y abogados y otra pública, sin datos personales ni el nombre del sospechoso."],
    ["Escribe a periodistas de investigación", "Ellos desmontan redes criminales: quién es dueño de los canales y por qué tarjetas y carteras pasa el dinero. Envía una carta breve a todos y el informe completo a quienes respondan. Indica dónde más has visto a las mismas personas, bots y datos de pago."],
    ["Cuéntalo a los medios", "Los medios de tecnología escriben sobre plataformas, los LGBT sobre los derechos de la comunidad y los del sector sobre piratería y condiciones de los creadores. Ofrece una historia lista: qué pasó, qué lo demuestra y quién ignoró tus reclamaciones."],
    ["Suma a ONG y sindicatos", "Envía el informe a quienes defienden a creadores, trabajadores sexuales, trabajadores de plataformas y derechos digitales. Pídeles que se pronuncien, que escriban a la plataforma y a las autoridades y que te recomienden abogado y periodista."],
    ["Da tu testimonio y actualiza el informe", "Antes de hablar, acuerda las condiciones por escrito: sin nombre, cara ni voz, y que te envíen tus citas para revisarlas. Publica la versión pública en tus perfiles y complétala: quién respondió, qué se eliminó, cómo acabó la investigación. Envía los enlaces de los artículos a la policía, a la plataforma y al juzgado, y el informe a GCN."],
  ],
  ban: "Ellos investigan cómo tratan las plataformas a las personas y el dinero. Envía una carta breve a todos y el informe completo a quienes respondan. Indica a cuántos creadores más bloquearon igual y cuánto dinero retuvieron.",
  send: "Enviar el informe a GCN",
  sample: { report: "Modelo de informe completo", pitch: "Carta a una redacción en español", support: "Carta a una ONG o sindicato en español" },
  about: {
    occrp: "Investiga el crimen organizado y la corrupción en todo el mundo.",
    icij: "Consorcio Internacional de Periodistas de Investigación.",
    investigateEurope: "Equipo de periodistas de varios países europeos. Puedes escribir de forma anónima con Tor.",
    tbij: "Redacción británica de periodismo de investigación.",
    ftm: "Redacción de los Países Bajos que sigue el dinero en Europa. Puedes escribir de forma anónima.",
    bellingcat: "Localiza personas y redes con datos abiertos.",
    insight: "Investiga el crimen organizado en América Latina. Escribe en español o inglés.",
    gitoc: "Red de expertos en crimen transnacional. Publica estudios para gobiernos y la ONU.",
    aiForensics: "En 2026 destapó redes de Telegram en España e Italia que comercian con imágenes íntimas sin consentimiento.",
    media404: "Escribe sobre tecnología, deepfakes e industria adulta. En la página están el correo y el Signal de sus periodistas.",
    torrentfreak: "Escribe sobre piratería y derechos de autor.",
    markup: "Analiza cómo la tecnología y las plataformas dañan a las personas.",
    restOfWorld: "Escribe sobre tecnología fuera del mundo occidental.",
    bbc: "Recibe historias de personas de cualquier país.",
    pinknews: "Medio LGBT, Reino Unido.",
    advocate: "Medio LGBT, Estados Unidos.",
    xbiz: "Noticias de la industria adulta.",
    fsc: "Asociación de la industria adulta de Estados Unidos.",
    apag: "Sindicato de intérpretes de la industria adulta de Estados Unidos.",
    eswa: "Reúne a organizaciones de trabajadores sexuales de Europa y Asia Central.",
    uvw: "Sindicato británico que admite a trabajadores sexuales.",
    uni: "Federación mundial de sindicatos de servicios, medios y entretenimiento.",
    fairwork: "Evalúa las condiciones de trabajo en plataformas. En 2025 publicó un informe sobre trabajo sexual en plataformas.",
    notYourPorn: "Apoya a personas cuyas grabaciones íntimas se publicaron sin consentimiento e impulsa nuevas leyes.",
    eff: "Defiende la libertad de expresión y la privacidad en internet.",
    foxglove: "Abogados que llevan a juicio a empresas tecnológicas.",
    hrw: "Documenta violaciones de derechos humanos en todo el mundo.",
    cisac: "Reúne a sociedades de autores de distintos países.",
  },
  facts: {
    leak: ["el comercio de grabaciones íntimas robadas", "Unos desconocidos robaron mis grabaciones íntimas, las publicaron sin mi consentimiento y venden el acceso."],
    deepfake: ["deepfakes sexuales de personas reales", "Unos desconocidos hicieron un deepfake sexual con mi cara y lo publicaron sin mi consentimiento."],
    threat: ["chantaje con grabaciones íntimas", "Me chantajean: exigen dinero y amenazan con publicar mis grabaciones íntimas."],
    doxxing: ["acoso y publicación de datos personales", "Unos desconocidos publicaron mis datos personales para hacerme daño."],
    ban: ["una plataforma bloquea a creadores y retiene su dinero", "Una plataforma bloqueó mi cuenta y me dejó sin ingresos."],
  },
  report: `INFORME DEL INCIDENTE
Fecha: [día, mes, año]
Autor: [seudónimo], [país]

1. Resumen
{fact} [Dos o tres frases más sobre lo principal]

2. Cronología
[Fecha]: [hecho y enlace a la prueba]
[Fecha]: [hecho y enlace a la prueba]

3. Quién participa
[Usuarios, ID de Telegram, sitios, empresas y su papel. Separa lo que sé de lo que supongo]

4. Dónde está publicado
[Enlaces, uno por línea, con fecha]

5. Dinero
[Precio del acceso, número de suscriptores, tarjetas, cuentas, carteras, importes retenidos]

6. A quién escribí
[Plataforma, banco, alojamiento, regulador]: [fecha], [respuesta o «sin respuesta»]

7. Denuncias
[Autoridad, país, fecha, número]

8. Daños
[Ingresos perdidos, mudanza, tratamiento, amenazas]

9. Qué pido
[Eliminar las grabaciones, bloquear el dinero, castigar a los culpables, cambiar las normas de la plataforma]

10. Pruebas
[Lista de capturas, páginas certificadas, cartas y documentos]

11. Qué se puede publicar
Sí: [enumera]
No: mi nombre, cara, voz, dirección ni grabaciones íntimas.`,
  pitch: ["Asunto: Propuesta de investigación: {subject}", `Hola:

{fact} No soy la única persona afectada: [cuántas personas, canales o sitios más conoces].

Qué pasó: [tres o cuatro frases con fechas]
Quién participa: [usuarios, enlaces, empresas]
Dinero: [precios, importes, número de suscriptores, datos de pago]
Quién lo sabía y no ayudó: [plataforma, banco, alojamiento, regulador; fecha de la reclamación y respuesta]
Denuncia: [país, fecha, número]

Tengo un informe detallado por fechas, capturas y las respuestas a mis reclamaciones. Puedo enviarlos y dar declaraciones o una entrevista.

Condiciones: no publiquen mi nombre, cara, voz ni grabaciones íntimas. Antes de publicar, envíenme mis citas y los detalles que permitan identificarme.

Pueden llamarme: [seudónimo]
Respondan a: [correo aparte o Signal]`],
  support: ["Asunto: Petición de apoyo: {subject}", `Hola:

{fact} Mi país: [país].

Qué pasó: [tres o cuatro frases con fechas]
A quién escribí: [plataforma, policía, regulador; fecha y respuesta]

Les pido que:
1. Se pronuncien públicamente sobre estos casos.
2. Escriban a la plataforma y a las autoridades en apoyo de mis reclamaciones.
3. Me recomienden un abogado y un periodista que lleven estos casos.
4. Me digan si les han escrito otras víctimas.

Enviaré un informe detallado y pruebas. No usen mi nombre sin mi consentimiento por escrito.

Pueden llamarme: [seudónimo]
Respondan a: [correo aparte]`],
};

const fr: Text = {
  title: "Rends l’affaire publique",
  why: "Quand la presse parle d’une affaire, les plateformes, les banques et les enquêteurs ont plus de mal à se taire. Les journalistes comparent ces histoires, retrouvent d’autres victimes et ceux qui touchent l’argent. Écris dès que tes plaintes et signalements sont envoyés, sans attendre le procès.",
  steps: [
    ["Rédige un rapport complet", "Raconte par dates ce qui s’est passé, qui l’a fait, combien il a gagné, à qui tu as écrit et ce qu’on t’a répondu. Ajoute les liens, les captures et les numéros de plainte. N’envoie à personne les enregistrements intimes, et masque visages et corps sur les captures. Fais deux versions : une complète pour les rédactions et les avocats, une publique sans données personnelles ni nom du suspect."],
    ["Écris à des journalistes d’investigation", "Ils démontent les réseaux criminels : à qui sont les canaux, par quelles cartes et quels portefeuilles passe l’argent. Envoie une lettre courte à tous, et le rapport complet à ceux qui répondent. Indique où tu as vu ailleurs les mêmes personnes, bots et coordonnées de paiement."],
    ["Parles-en aux médias", "Les médias tech couvrent les plateformes, les médias LGBT les droits de la communauté, la presse du secteur le piratage et les conditions des créateurs. Propose une histoire prête : ce qui s’est passé, ce qui le prouve et qui a ignoré tes plaintes."],
    ["Fais appel aux ONG et aux syndicats", "Envoie le rapport à ceux qui défendent les créateurs, les travailleurs du sexe, les travailleurs des plateformes et les droits numériques. Demande-leur de prendre position, d’écrire à la plateforme et aux autorités, et de te conseiller un avocat et un journaliste."],
    ["Témoigne et tiens le rapport à jour", "Avant de parler, fixe les conditions par écrit : ni nom, ni visage, ni voix, et tes citations envoyées pour relecture. Publie la version publique sur tes pages et complète-la : qui a répondu, ce qui a été supprimé, comment l’enquête s’est terminée. Envoie les liens des articles à la police, à la plateforme et au tribunal, et le rapport à GCN."],
  ],
  ban: "Ils enquêtent sur la façon dont les plateformes traitent les gens et l’argent. Envoie une lettre courte à tous, et le rapport complet à ceux qui répondent. Indique combien d’autres créateurs ont été bloqués de la même façon et combien d’argent a été retenu.",
  send: "Envoyer le rapport à GCN",
  sample: { report: "Modèle de rapport complet", pitch: "Lettre à une rédaction en français", support: "Lettre à une ONG ou un syndicat en français" },
  about: {
    occrp: "Enquête sur le crime organisé et la corruption dans le monde entier.",
    icij: "Consortium international des journalistes d’investigation.",
    investigateEurope: "Équipe de journalistes de plusieurs pays d’Europe. Tu peux écrire anonymement via Tor.",
    tbij: "Rédaction d’investigation britannique.",
    ftm: "Rédaction des Pays-Bas qui suit l’argent en Europe. Tu peux écrire anonymement.",
    bellingcat: "Retrouve des personnes et des réseaux grâce aux données ouvertes.",
    insight: "Enquête sur le crime organisé en Amérique latine. Écris en anglais ou en espagnol.",
    gitoc: "Réseau d’experts de la criminalité transnationale. Publie des études pour les États et l’ONU.",
    aiForensics: "En 2026, elle a révélé des réseaux Telegram qui échangent des images intimes sans consentement.",
    media404: "Écrit sur la tech, les deepfakes et l’industrie adulte. La page donne l’e-mail et le Signal des journalistes.",
    torrentfreak: "Écrit sur le piratage et le droit d’auteur.",
    markup: "Étudie comment la technologie et les plateformes nuisent aux gens.",
    restOfWorld: "Écrit sur la tech hors du monde occidental.",
    bbc: "Reçoit des témoignages de tous les pays.",
    pinknews: "Média LGBT, Royaume-Uni.",
    advocate: "Média LGBT, États-Unis.",
    xbiz: "Actualité de l’industrie adulte.",
    fsc: "Association de l’industrie adulte aux États-Unis.",
    apag: "Syndicat américain des interprètes de l’industrie adulte.",
    eswa: "Réunit les organisations de travailleurs du sexe d’Europe et d’Asie centrale.",
    uvw: "Syndicat britannique ouvert aux travailleurs du sexe.",
    uni: "Fédération mondiale de syndicats des services, des médias et du spectacle.",
    fairwork: "Évalue les conditions de travail sur les plateformes. En 2025, il a publié un rapport sur le travail du sexe en ligne.",
    notYourPorn: "Soutient les personnes dont les enregistrements intimes ont été publiés sans consentement et milite pour de nouvelles lois.",
    eff: "Défend la liberté d’expression et la vie privée en ligne.",
    foxglove: "Des juristes qui attaquent les entreprises tech en justice.",
    hrw: "Documente les violations des droits humains dans le monde entier.",
    cisac: "Réunit les sociétés d’auteurs de différents pays.",
  },
  facts: {
    leak: ["le commerce d’enregistrements intimes volés", "Des inconnus ont volé mes enregistrements intimes, les ont publiés sans mon consentement et en vendent l’accès."],
    deepfake: ["des deepfakes sexuels de personnes réelles", "Des inconnus ont fabriqué un deepfake sexuel avec mon visage et l’ont publié sans mon consentement."],
    threat: ["un chantage aux enregistrements intimes", "On me fait chanter : on exige de l’argent et on menace de publier mes enregistrements intimes."],
    doxxing: ["harcèlement et publication de données personnelles", "Des inconnus ont publié mes données personnelles pour me nuire."],
    ban: ["une plateforme bloque des créateurs et garde leur argent", "Une plateforme a bloqué mon compte et m’a privé(e) de revenus."],
  },
  report: `RAPPORT D’INCIDENT
Date : [jour, mois, année]
Auteur : [pseudonyme], [pays]

1. En bref
{fact} [Deux ou trois phrases de plus sur l’essentiel]

2. Chronologie
[Date] : [fait et lien vers la preuve]
[Date] : [fait et lien vers la preuve]

3. Qui est impliqué
[Pseudos, ID Telegram, sites, entreprises et leur rôle. Séparer ce que je sais de ce que je suppose]

4. Où c’est publié
[Liens, un par ligne, avec la date]

5. Argent
[Prix de l’accès, nombre d’abonnés, cartes, comptes, portefeuilles, sommes retenues]

6. À qui j’ai écrit
[Plateforme, banque, hébergeur, régulateur] : [date], [réponse ou « sans réponse »]

7. Plaintes pénales
[Autorité, pays, date, numéro]

8. Préjudice
[Revenus perdus, déménagement, soins, menaces]

9. Ce que je demande
[Supprimer les enregistrements, bloquer l’argent, punir les coupables, changer les règles de la plateforme]

10. Preuves
[Liste des captures, pages certifiées, lettres et documents]

11. Ce qui peut être publié
Oui : [liste]
Non : mon nom, mon visage, ma voix, mon adresse et mes enregistrements intimes.`,
  pitch: ["Objet : Sujet d’enquête : {subject}", `Bonjour,

{fact} Je ne suis pas un cas isolé : [combien d’autres personnes, canaux ou sites tu connais].

Ce qui s’est passé : [trois ou quatre phrases avec des dates]
Qui est impliqué : [pseudos, liens, entreprises]
Argent : [prix, montants, nombre d’abonnés, coordonnées de paiement]
Qui savait et n’a pas aidé : [plateforme, banque, hébergeur, régulateur ; date de la plainte et réponse]
Plainte pénale : [pays, date, numéro]

J’ai un rapport détaillé par dates, des captures et les réponses à mes plaintes. Je peux vous les transmettre et donner un commentaire ou une interview.

Mes conditions : ne publiez ni mon nom, ni mon visage, ni ma voix, ni mes enregistrements intimes. Avant publication, envoyez-moi mes citations et les détails qui permettraient de m’identifier.

Nom à utiliser : [pseudonyme]
Répondre à : [adresse séparée ou Signal]`],
  support: ["Objet : Demande de soutien : {subject}", `Bonjour,

{fact} Mon pays : [pays].

Ce qui s’est passé : [trois ou quatre phrases avec des dates]
À qui j’ai écrit : [plateforme, police, régulateur ; date et réponse]

Je vous demande de :
1. Prendre position publiquement sur ces affaires.
2. Écrire à la plateforme et aux autorités pour soutenir mes plaintes.
3. Me conseiller un avocat et un journaliste qui suivent ces affaires.
4. Me dire si d’autres victimes vous ont écrit.

J’enverrai un rapport détaillé et des preuves. N’utilisez pas mon nom sans mon accord écrit.

Nom à utiliser : [pseudonyme]
Répondre à : [adresse séparée]`],
};

const de: Text = {
  title: "Mach es öffentlich",
  why: "Sobald die Presse über einen Fall schreibt, können Plattformen, Banken und Ermittler schwerer schweigen. Journalisten vergleichen solche Fälle und finden weitere Betroffene und die, die das Geld bekommen. Schreib, sobald Anzeigen und Beschwerden raus sind. Auf das Gericht musst du nicht warten.",
  steps: [
    ["Schreib einen vollständigen Bericht", "Beschreib nach Datum, was passiert ist, wer es war, wie viel er verdient hat, wem du geschrieben hast und was die Antwort war. Füg Links, Screenshots und Aktenzeichen hinzu. Verschick nie die intimen Aufnahmen selbst und verdeck auf Screenshots Gesicht und Körper. Mach zwei Fassungen: eine vollständige für Redaktionen und Anwälte und eine öffentliche ohne persönliche Daten und ohne den Namen des Verdächtigen."],
    ["Schreib investigativen Journalisten", "Sie zerlegen kriminelle Netzwerke: wem die Kanäle gehören, über wessen Karten und Wallets das Geld läuft. Schick allen einen kurzen Brief und den vollständigen Bericht denen, die antworten. Schreib, wo du dieselben Personen, Bots und Zahlungsdaten noch gesehen hast."],
    ["Erzähl es den Medien", "Techmedien schreiben über Plattformen, LGBTQ-Medien über die Rechte der Community, Fachmedien über Piraterie und die Bedingungen für Creator. Biete eine fertige Geschichte an: was passiert ist, was es beweist und wer deine Beschwerden ignoriert hat."],
    ["Hol NGOs und Gewerkschaften dazu", "Schick den Bericht an Organisationen, die Creator, Sexarbeitende, Plattformbeschäftigte und digitale Rechte verteidigen. Bitte sie, sich öffentlich zu äußern, an Plattform und Behörden zu schreiben und dir Anwälte und Journalisten zu empfehlen."],
    ["Gib einen Kommentar und führ den Bericht weiter", "Vereinbare vor dem Gespräch schriftlich die Bedingungen: kein Name, kein Gesicht, keine Stimme, und deine Zitate bekommst du zur Prüfung. Veröffentliche die öffentliche Fassung auf deinen Seiten und ergänze sie: wer geantwortet hat, was gelöscht wurde, wie die Ermittlung ausging. Schick Links zu den Artikeln an Polizei, Plattform und Gericht und den Bericht an GCN."],
  ],
  ban: "Sie untersuchen, wie Plattformen mit Menschen und Geld umgehen. Schick allen einen kurzen Brief und den vollständigen Bericht denen, die antworten. Schreib, wie viele andere Creator genauso gesperrt wurden und wie viel Geld einbehalten wurde.",
  send: "Bericht an GCN schicken",
  sample: { report: "Vorlage für den vollständigen Bericht", pitch: "Brief an eine Redaktion auf Deutsch", support: "Brief an NGO oder Gewerkschaft auf Deutsch" },
  about: {
    occrp: "Recherchiert weltweit zu organisierter Kriminalität und Korruption.",
    icij: "Internationales Konsortium investigativer Journalisten.",
    investigateEurope: "Ein Team von Journalisten aus mehreren Ländern Europas. Du kannst anonym über Tor schreiben.",
    tbij: "Britische Redaktion für investigative Recherchen.",
    ftm: "Redaktion aus den Niederlanden, die dem Geld in Europa folgt. Du kannst anonym schreiben.",
    bellingcat: "Findet Personen und Netzwerke über offene Daten.",
    insight: "Recherchiert zu organisierter Kriminalität in Lateinamerika. Schreib auf Englisch oder Spanisch.",
    gitoc: "Netzwerk von Fachleuten für transnationale Kriminalität. Veröffentlicht Studien für Regierungen und die UN.",
    aiForensics: "Deckte 2026 Telegram-Netzwerke auf, die mit intimen Bildern ohne Zustimmung handeln.",
    media404: "Schreibt über Technik, Deepfakes und die Adult-Branche. Auf der Seite stehen E-Mail und Signal der Journalisten.",
    torrentfreak: "Schreibt über Piraterie und Urheberrecht.",
    markup: "Untersucht, wie Technik und Plattformen Menschen schaden.",
    restOfWorld: "Schreibt über Technik außerhalb der westlichen Welt.",
    bbc: "Nimmt Geschichten von Menschen aus allen Ländern an.",
    pinknews: "LGBTQ-Medium, Großbritannien.",
    advocate: "LGBTQ-Medium, USA.",
    xbiz: "Nachrichten aus der Adult-Branche.",
    fsc: "Verband der Adult-Branche in den USA.",
    apag: "US-Gewerkschaft der Darstellenden in der Adult-Branche.",
    eswa: "Vereint Organisationen von Sexarbeitenden in Europa und Zentralasien.",
    uvw: "Britische Gewerkschaft, die Sexarbeitende aufnimmt.",
    uni: "Weltweiter Gewerkschaftsbund für Dienstleistungen, Medien und Unterhaltung.",
    fairwork: "Bewertet Arbeitsbedingungen auf Plattformen. Veröffentlichte 2025 einen Bericht über Sexarbeit auf Plattformen.",
    notYourPorn: "Unterstützt Menschen, deren intime Aufnahmen ohne Zustimmung veröffentlicht wurden, und setzt sich für neue Gesetze ein.",
    eff: "Verteidigt Meinungsfreiheit und Privatsphäre im Netz.",
    foxglove: "Juristen, die Technologiekonzerne verklagen.",
    hrw: "Dokumentiert weltweit Menschenrechtsverletzungen.",
    cisac: "Vereint Verwertungsgesellschaften aus verschiedenen Ländern.",
  },
  facts: {
    leak: ["Handel mit gestohlenen intimen Aufnahmen", "Unbekannte haben meine intimen Aufnahmen gestohlen, ohne meine Zustimmung veröffentlicht und verkaufen den Zugang."],
    deepfake: ["sexuelle Deepfakes echter Menschen", "Unbekannte haben einen sexuellen Deepfake mit meinem Gesicht gemacht und ohne meine Zustimmung veröffentlicht."],
    threat: ["Erpressung mit intimen Aufnahmen", "Ich werde erpresst: Man verlangt Geld und droht, meine intimen Aufnahmen zu veröffentlichen."],
    doxxing: ["Hetze und Veröffentlichung persönlicher Daten", "Unbekannte haben meine persönlichen Daten veröffentlicht, um mir zu schaden."],
    ban: ["eine Plattform sperrt Creator und behält ihr Geld", "Eine Plattform hat mein Konto gesperrt und mir mein Einkommen genommen."],
  },
  report: `BERICHT ÜBER DEN VORFALL
Datum: [Tag, Monat, Jahr]
Verfasst von: [Pseudonym], [Land]

1. Kurz gesagt
{fact} [Zwei bis drei weitere Sätze zum Wichtigsten]

2. Ablauf
[Datum]: [Ereignis und Link zum Beweis]
[Datum]: [Ereignis und Link zum Beweis]

3. Wer beteiligt ist
[Benutzernamen, Telegram-IDs, Websites, Firmen und ihre Rolle. Trennen: was ich weiß, was ich vermute]

4. Wo es veröffentlicht ist
[Links, einer pro Zeile, mit Datum]

5. Geld
[Preis des Zugangs, Zahl der Abonnenten, Karten, Konten, Wallets, einbehaltene Beträge]

6. Wem ich geschrieben habe
[Plattform, Bank, Hoster, Aufsicht]: [Datum], [Antwort oder „keine Antwort“]

7. Strafanzeigen
[Behörde, Land, Datum, Aktenzeichen]

8. Folgen
[Verlorenes Einkommen, Umzug, Behandlung, Drohungen]

9. Was ich fordere
[Aufnahmen löschen, Geld sperren, Täter bestrafen, Regeln der Plattform ändern]

10. Beweise
[Liste der Screenshots, beglaubigten Seiten, Briefe und Dokumente]

11. Was veröffentlicht werden darf
Ja: [aufzählen]
Nein: mein Name, mein Gesicht, meine Stimme, meine Adresse und meine intimen Aufnahmen.`,
  pitch: ["Betreff: Recherchehinweis: {subject}", `Guten Tag,

{fact} Ich bin nicht allein betroffen: [wie viele weitere Personen, Kanäle oder Websites du kennst].

Was passiert ist: [drei bis vier Sätze mit Datum]
Wer beteiligt ist: [Benutzernamen, Links, Firmen]
Geld: [Preise, Beträge, Zahl der Abonnenten, Zahlungsdaten]
Wer davon wusste und nicht half: [Plattform, Bank, Hoster, Aufsicht; Datum der Beschwerde und Antwort]
Strafanzeige: [Land, Datum, Aktenzeichen]

Ich habe einen ausführlichen Bericht nach Datum, Screenshots und die Antworten auf meine Beschwerden. Ich kann sie weitergeben und einen Kommentar oder ein Interview geben.

Meine Bedingungen: Veröffentlichen Sie weder meinen Namen noch mein Gesicht, meine Stimme oder meine intimen Aufnahmen. Schicken Sie mir vor der Veröffentlichung meine Zitate und alle Details, an denen man mich erkennen könnte.

Name für die Anrede: [Pseudonym]
Antwort an: [eigene E-Mail-Adresse oder Signal]`],
  support: ["Betreff: Bitte um Unterstützung: {subject}", `Guten Tag,

{fact} Mein Land: [Land].

Was passiert ist: [drei bis vier Sätze mit Datum]
Wem ich geschrieben habe: [Plattform, Polizei, Aufsicht; Datum und Antwort]

Ich bitte Sie:
1. Äußern Sie sich öffentlich zu solchen Fällen.
2. Unterstützen Sie meine Beschwerden mit einem Schreiben an die Plattform und die Behörden.
3. Empfehlen Sie mir Anwälte und Journalisten, die solche Fälle bearbeiten.
4. Sagen Sie mir, ob sich weitere Betroffene bei Ihnen gemeldet haben.

Ich schicke Ihnen einen ausführlichen Bericht und Beweise. Nennen Sie meinen Namen nicht ohne meine schriftliche Zustimmung.

Name für die Anrede: [Pseudonym]
Antwort an: [eigene E-Mail-Adresse]`],
};

const it: Text = {
  title: "Rendi pubblico il caso",
  why: "Quando la stampa parla di un caso, per piattaforme, banche e inquirenti è più difficile tacere. I giornalisti confrontano queste storie e trovano altre vittime e chi incassa i soldi. Scrivi appena hai inviato denunce e reclami, non serve aspettare il tribunale.",
  steps: [
    ["Scrivi un rapporto completo", "Racconta per date cosa è successo, chi è stato, quanto ha guadagnato, a chi hai scritto e cosa ti hanno risposto. Aggiungi link, screenshot e numeri delle denunce. Non inviare a nessuno le registrazioni intime e copri volti e corpi negli screenshot. Prepara due versioni: una completa per redazioni e avvocati e una pubblica, senza dati personali né il nome del sospettato."],
    ["Scrivi ai giornalisti d’inchiesta", "Smontano le reti criminali: di chi sono i canali, su quali carte e wallet passano i soldi. Manda una lettera breve a tutti e il rapporto completo a chi risponde. Indica dove altro hai visto le stesse persone, gli stessi bot e gli stessi dati di pagamento."],
    ["Raccontalo ai media", "Le testate tech scrivono di piattaforme, quelle LGBT dei diritti della comunità, quelle di settore di pirateria e condizioni dei creator. Proponi una storia pronta: cosa è successo, cosa lo prova e chi ha ignorato i tuoi reclami."],
    ["Coinvolgi ONG e sindacati", "Manda il rapporto a chi difende creator, sex worker, lavoratori delle piattaforme e diritti digitali. Chiedi di prendere posizione, di scrivere alla piattaforma e alle autorità e di consigliarti un avvocato e un giornalista."],
    ["Rilascia un commento e aggiorna il rapporto", "Prima di parlare concorda le condizioni per iscritto: niente nome, volto o voce, e le tue citazioni inviate a te per la verifica. Pubblica la versione pubblica sulle tue pagine e aggiornala: chi ha risposto, cosa è stato rimosso, com’è finita l’indagine. Manda i link degli articoli alla polizia, alla piattaforma e al tribunale, e il rapporto a GCN."],
  ],
  ban: "Indagano su come le piattaforme trattano le persone e i soldi. Manda una lettera breve a tutti e il rapporto completo a chi risponde. Indica quanti altri creator sono stati bloccati allo stesso modo e quanti soldi sono stati trattenuti.",
  send: "Invia il rapporto a GCN",
  sample: { report: "Modello di rapporto completo", pitch: "Lettera a una redazione in italiano", support: "Lettera a una ONG o a un sindacato in italiano" },
  about: {
    occrp: "Indaga su criminalità organizzata e corruzione in tutto il mondo.",
    icij: "Consorzio internazionale dei giornalisti investigativi.",
    investigateEurope: "Una squadra di giornalisti di vari Paesi europei. Puoi scrivere in forma anonima con Tor.",
    tbij: "Redazione britannica di giornalismo d’inchiesta.",
    ftm: "Redazione dei Paesi Bassi che segue i soldi in Europa. Puoi scrivere in forma anonima.",
    bellingcat: "Rintraccia persone e reti con dati aperti.",
    insight: "Indaga sulla criminalità organizzata in America Latina. Scrivi in inglese o spagnolo.",
    gitoc: "Rete di esperti di criminalità transnazionale. Pubblica studi per i governi e l’ONU.",
    aiForensics: "Nel 2026 ha svelato reti Telegram in Italia e Spagna che scambiano immagini intime senza consenso.",
    media404: "Scrive di tecnologia, deepfake e industria adult. Nella pagina ci sono email e Signal dei giornalisti.",
    torrentfreak: "Scrive di pirateria e diritto d’autore.",
    markup: "Studia come tecnologia e piattaforme danneggiano le persone.",
    restOfWorld: "Scrive di tecnologia fuori dal mondo occidentale.",
    bbc: "Raccoglie storie di persone da ogni Paese.",
    pinknews: "Testata LGBT, Regno Unito.",
    advocate: "Testata LGBT, Stati Uniti.",
    xbiz: "Notizie dell’industria adult.",
    fsc: "Associazione dell’industria adult degli Stati Uniti.",
    apag: "Sindacato statunitense dei performer dell’industria adult.",
    eswa: "Riunisce le organizzazioni di sex worker di Europa e Asia centrale.",
    uvw: "Sindacato britannico aperto ai sex worker.",
    uni: "Federazione mondiale dei sindacati di servizi, media e spettacolo.",
    fairwork: "Valuta le condizioni di lavoro sulle piattaforme. Nel 2025 ha pubblicato un rapporto sul lavoro sessuale tramite piattaforme.",
    notYourPorn: "Sostiene chi ha subito la pubblicazione di registrazioni intime senza consenso e si batte per nuove leggi.",
    eff: "Difende libertà di parola e privacy online.",
    foxglove: "Legali che portano in tribunale le aziende tecnologiche.",
    hrw: "Documenta le violazioni dei diritti umani nel mondo.",
    cisac: "Riunisce le società degli autori di vari Paesi.",
  },
  facts: {
    leak: ["il commercio di registrazioni intime rubate", "Ignoti hanno rubato le mie registrazioni intime, le hanno pubblicate senza il mio consenso e ne vendono l’accesso."],
    deepfake: ["deepfake sessuali di persone reali", "Ignoti hanno creato un deepfake sessuale con il mio volto e lo hanno pubblicato senza il mio consenso."],
    threat: ["ricatto con registrazioni intime", "Mi ricattano: chiedono soldi e minacciano di pubblicare le mie registrazioni intime."],
    doxxing: ["molestie e pubblicazione di dati personali", "Ignoti hanno pubblicato i miei dati personali per danneggiarmi."],
    ban: ["una piattaforma blocca i creator e trattiene i loro soldi", "Una piattaforma ha bloccato il mio account e mi ha tolto il reddito."],
  },
  report: `RAPPORTO SULL’ACCADUTO
Data: [giorno, mese, anno]
Autore: [pseudonimo], [Paese]

1. In breve
{fact} [Altre due o tre frasi sull’essenziale]

2. Cronologia
[Data]: [fatto e link alla prova]
[Data]: [fatto e link alla prova]

3. Chi è coinvolto
[Username, ID Telegram, siti, aziende e il loro ruolo. Separare ciò che so da ciò che suppongo]

4. Dove è pubblicato
[Link, uno per riga, con la data]

5. Soldi
[Prezzo dell’accesso, numero di abbonati, carte, conti, wallet, somme trattenute]

6. A chi ho scritto
[Piattaforma, banca, hosting, autorità]: [data], [risposta o «nessuna risposta»]

7. Denunce
[Autorità, Paese, data, numero]

8. Danni
[Reddito perso, trasloco, cure, minacce]

9. Cosa chiedo
[Rimuovere le registrazioni, bloccare i soldi, punire i colpevoli, cambiare le regole della piattaforma]

10. Prove
[Elenco di screenshot, pagine certificate, lettere e documenti]

11. Cosa si può pubblicare
Sì: [elenco]
No: il mio nome, volto, voce, indirizzo e le registrazioni intime.`,
  pitch: ["Oggetto: Proposta di inchiesta: {subject}", `Buongiorno,

{fact} Non sono un caso isolato: [quante altre persone, canali o siti conosci].

Cosa è successo: [tre o quattro frasi con le date]
Chi è coinvolto: [username, link, aziende]
Soldi: [prezzi, importi, numero di abbonati, dati di pagamento]
Chi sapeva e non ha aiutato: [piattaforma, banca, hosting, autorità; data del reclamo e risposta]
Denuncia: [Paese, data, numero]

Ho un rapporto dettagliato per date, screenshot e le risposte ai miei reclami. Posso inviarli e rilasciare un commento o un’intervista.

Le mie condizioni: non pubblicate il mio nome, volto, voce né le registrazioni intime. Prima della pubblicazione inviatemi le mie citazioni e i dettagli che potrebbero farmi riconoscere.

Nome da usare: [pseudonimo]
Rispondete a: [email separata o Signal]`],
  support: ["Oggetto: Richiesta di sostegno: {subject}", `Buongiorno,

{fact} Il mio Paese: [Paese].

Cosa è successo: [tre o quattro frasi con le date]
A chi ho scritto: [piattaforma, polizia, autorità; data e risposta]

Vi chiedo di:
1. Prendere posizione pubblicamente su questi casi.
2. Scrivere alla piattaforma e alle autorità a sostegno dei miei reclami.
3. Consigliarmi un avvocato e un giornalista che seguono questi casi.
4. Dirmi se vi hanno scritto altre vittime.

Invierò un rapporto dettagliato e le prove. Non usate il mio nome senza il mio consenso scritto.

Nome da usare: [pseudonimo]
Rispondete a: [email separata]`],
};

const nl: Text = {
  title: "Maak het openbaar",
  why: "Zodra de pers over een zaak schrijft, kunnen platforms, banken en rechercheurs moeilijker zwijgen. Journalisten vergelijken zulke verhalen en vinden andere slachtoffers en de mensen die het geld krijgen. Schrijf zodra je aangiften en klachten zijn verstuurd. Je hoeft niet op de rechter te wachten.",
  steps: [
    ["Schrijf een volledig verslag", "Beschrijf per datum wat er gebeurde, wie het deed, hoeveel die verdiende, wie je aanschreef en wat het antwoord was. Voeg links, screenshots en aangiftenummers toe. Stuur de intieme opnamen zelf aan niemand en dek op screenshots gezicht en lichaam af. Maak twee versies: een volledige voor redacties en advocaten en een openbare zonder persoonsgegevens en zonder de naam van de verdachte."],
    ["Schrijf onderzoeksjournalisten", "Zij pluizen criminele netwerken uit: van wie de kanalen zijn en via welke kaarten en wallets het geld loopt. Stuur iedereen een korte brief en het volledige verslag aan wie antwoordt. Vermeld waar je dezelfde mensen, bots en betaalgegevens nog meer zag."],
    ["Vertel het de media", "Techmedia schrijven over platforms, lhbti-media over de rechten van de gemeenschap, vakmedia over piraterij en de positie van makers. Bied een kant-en-klaar verhaal aan: wat er gebeurde, wat het bewijst en wie je klachten negeerde."],
    ["Schakel ngo’s en vakbonden in", "Stuur het verslag naar wie opkomt voor makers, sekswerkers, platformwerkers en digitale rechten. Vraag hun zich uit te spreken, het platform en de autoriteiten te schrijven en een advocaat en een journalist aan te raden."],
    ["Geef commentaar en houd het verslag bij", "Leg vóór het gesprek de voorwaarden schriftelijk vast: geen naam, gezicht of stem, en je citaten krijg je ter controle. Zet de openbare versie op je eigen pagina’s en vul die aan: wie antwoordde, wat werd verwijderd, hoe het onderzoek afliep. Stuur links naar de artikelen aan de politie, het platform en de rechtbank, en het verslag aan GCN."],
  ],
  ban: "Zij onderzoeken hoe platforms met mensen en geld omgaan. Stuur iedereen een korte brief en het volledige verslag aan wie antwoordt. Vermeld hoeveel andere makers op dezelfde manier zijn geblokkeerd en hoeveel geld is ingehouden.",
  send: "Verslag naar GCN sturen",
  sample: { report: "Voorbeeld van een volledig verslag", pitch: "Brief aan een redactie in het Nederlands", support: "Brief aan een ngo of vakbond in het Nederlands" },
  about: {
    occrp: "Onderzoekt wereldwijd georganiseerde misdaad en corruptie.",
    icij: "Internationaal consortium van onderzoeksjournalisten.",
    investigateEurope: "Een team van journalisten uit verschillende Europese landen. Je kunt anoniem schrijven via Tor.",
    tbij: "Britse redactie voor onderzoeksjournalistiek.",
    ftm: "Nederlandse redactie die het geld volgt in Europa. Je kunt anoniem schrijven.",
    bellingcat: "Spoort mensen en netwerken op via open data.",
    insight: "Onderzoekt georganiseerde misdaad in Latijns-Amerika. Schrijf in het Engels of Spaans.",
    gitoc: "Netwerk van deskundigen op het gebied van grensoverschrijdende misdaad. Publiceert onderzoek voor overheden en de VN.",
    aiForensics: "Onthulde in 2026 Telegram-netwerken die intieme beelden zonder toestemming verhandelen.",
    media404: "Schrijft over technologie, deepfakes en de adultindustrie. Op de pagina staan e-mail en Signal van de journalisten.",
    torrentfreak: "Schrijft over piraterij en auteursrecht.",
    markup: "Onderzoekt hoe technologie en platforms mensen schaden.",
    restOfWorld: "Schrijft over technologie buiten de westerse wereld.",
    bbc: "Neemt verhalen aan van mensen uit elk land.",
    pinknews: "Lhbti-medium, Verenigd Koninkrijk.",
    advocate: "Lhbti-medium, Verenigde Staten.",
    xbiz: "Nieuws over de adultindustrie.",
    fsc: "Brancheorganisatie van de Amerikaanse adultindustrie.",
    apag: "Amerikaanse vakbond van performers in de adultindustrie.",
    eswa: "Verenigt organisaties van sekswerkers in Europa en Centraal-Azië.",
    uvw: "Britse vakbond waar sekswerkers lid van kunnen worden.",
    uni: "Wereldwijde federatie van vakbonden in dienstverlening, media en entertainment.",
    fairwork: "Beoordeelt arbeidsomstandigheden op platforms. Publiceerde in 2025 een rapport over sekswerk via platforms.",
    notYourPorn: "Steunt mensen van wie intieme opnamen zonder toestemming zijn gepubliceerd en strijdt voor nieuwe wetten.",
    eff: "Verdedigt vrije meningsuiting en privacy op internet.",
    foxglove: "Juristen die techbedrijven voor de rechter brengen.",
    hrw: "Documenteert wereldwijd schendingen van mensenrechten.",
    cisac: "Verenigt auteursrechtenorganisaties uit verschillende landen.",
  },
  facts: {
    leak: ["handel in gestolen intieme opnamen", "Onbekenden hebben mijn intieme opnamen gestolen, zonder mijn toestemming gepubliceerd en verkopen de toegang."],
    deepfake: ["seksuele deepfakes van echte mensen", "Onbekenden hebben een seksuele deepfake met mijn gezicht gemaakt en zonder mijn toestemming gepubliceerd."],
    threat: ["chantage met intieme opnamen", "Ik word gechanteerd: ze eisen geld en dreigen mijn intieme opnamen te publiceren."],
    doxxing: ["intimidatie en publicatie van persoonsgegevens", "Onbekenden hebben mijn persoonsgegevens gepubliceerd om mij te schaden."],
    ban: ["een platform blokkeert makers en houdt hun geld in", "Een platform heeft mijn account geblokkeerd en mij mijn inkomen ontnomen."],
  },
  report: `VERSLAG VAN HET INCIDENT
Datum: [dag, maand, jaar]
Auteur: [pseudoniem], [land]

1. In het kort
{fact} [Nog twee of drie zinnen over de kern]

2. Tijdlijn
[Datum]: [gebeurtenis en link naar het bewijs]
[Datum]: [gebeurtenis en link naar het bewijs]

3. Wie erbij betrokken is
[Gebruikersnamen, Telegram-ID’s, sites, bedrijven en hun rol. Scheid wat ik weet van wat ik vermoed]

4. Waar het is gepubliceerd
[Links, één per regel, met datum]

5. Geld
[Prijs van toegang, aantal abonnees, kaarten, rekeningen, wallets, ingehouden bedragen]

6. Wie ik heb aangeschreven
[Platform, bank, host, toezichthouder]: [datum], [antwoord of ‘geen antwoord’]

7. Aangiften
[Instantie, land, datum, nummer]

8. Gevolgen
[Gemist inkomen, verhuizing, behandeling, bedreigingen]

9. Wat ik wil
[Opnamen verwijderen, geld blokkeren, daders straffen, regels van het platform veranderen]

10. Bewijs
[Lijst van screenshots, gewaarmerkte pagina’s, brieven en documenten]

11. Wat gepubliceerd mag worden
Wel: [opsomming]
Niet: mijn naam, gezicht, stem, adres en intieme opnamen.`,
  pitch: ["Onderwerp: Tip voor onderzoek: {subject}", `Hallo,

{fact} Ik ben niet de enige: [hoeveel andere mensen, kanalen of sites je kent].

Wat er gebeurde: [drie of vier zinnen met data]
Wie erbij betrokken is: [gebruikersnamen, links, bedrijven]
Geld: [prijzen, bedragen, aantal abonnees, betaalgegevens]
Wie het wist en niet hielp: [platform, bank, host, toezichthouder; datum van de klacht en antwoord]
Aangifte: [land, datum, nummer]

Ik heb een uitgebreid verslag per datum, screenshots en de antwoorden op mijn klachten. Ik kan ze delen en commentaar of een interview geven.

Mijn voorwaarden: publiceer mijn naam, gezicht, stem en intieme opnamen niet. Stuur mij vóór publicatie mijn citaten en details waaraan ik herkenbaar ben.

Te gebruiken naam: [pseudoniem]
Antwoord naar: [apart e-mailadres of Signal]`],
  support: ["Onderwerp: Verzoek om steun: {subject}", `Hallo,

{fact} Mijn land: [land].

Wat er gebeurde: [drie of vier zinnen met data]
Wie ik heb aangeschreven: [platform, politie, toezichthouder; datum en antwoord]

Ik vraag jullie:
1. Spreek je publiekelijk uit over zulke zaken.
2. Schrijf het platform en de autoriteiten om mijn klachten te steunen.
3. Raad mij een advocaat en een journalist aan die zulke zaken behandelen.
4. Laat mij weten of andere slachtoffers jullie hebben benaderd.

Ik stuur een uitgebreid verslag en bewijs. Gebruik mijn naam niet zonder mijn schriftelijke toestemming.

Te gebruiken naam: [pseudoniem]
Antwoord naar: [apart e-mailadres]`],
};

const pt: Text = {
  title: "Torne o caso público",
  why: "Quando a imprensa fala de um caso, fica mais difícil para plataformas, bancos e investigadores ficarem calados. Jornalistas comparam essas histórias e encontram outras vítimas e quem recebe o dinheiro. Escreva assim que enviar as denúncias e reclamações, não é preciso esperar a Justiça.",
  steps: [
    ["Escreva um relatório completo", "Conte por datas o que aconteceu, quem fez, quanto ganhou, para quem você escreveu e o que responderam. Inclua links, capturas e números de ocorrência. Não envie as gravações íntimas a ninguém e cubra rosto e corpo nas capturas. Faça duas versões: uma completa, para redações e advogados, e uma pública, sem dados pessoais nem o nome do suspeito."],
    ["Escreva a jornalistas investigativos", "Eles desmontam redes criminosas: quem é dono dos canais e por quais cartões e carteiras passa o dinheiro. Envie uma carta curta a todos e o relatório completo a quem responder. Diga onde mais você viu as mesmas pessoas, bots e dados de pagamento."],
    ["Conte à mídia", "Veículos de tecnologia escrevem sobre plataformas, a mídia LGBT sobre os direitos da comunidade e a imprensa do setor sobre pirataria e condições dos criadores. Ofereça uma história pronta: o que aconteceu, o que prova isso e quem ignorou suas reclamações."],
    ["Acione ONGs e sindicatos", "Envie o relatório a quem defende criadores, trabalhadores sexuais, trabalhadores de plataformas e direitos digitais. Peça que se manifestem, escrevam à plataforma e às autoridades e indiquem um advogado e um jornalista."],
    ["Dê um depoimento e atualize o relatório", "Antes de falar, combine as condições por escrito: sem nome, rosto ou voz, e suas citações enviadas a você para conferir. Publique a versão pública nas suas páginas e complete com o tempo: quem respondeu, o que foi removido, como terminou a investigação. Envie os links das matérias à polícia, à plataforma e à Justiça, e o relatório à GCN."],
  ],
  ban: "Eles investigam como as plataformas tratam pessoas e dinheiro. Envie uma carta curta a todos e o relatório completo a quem responder. Diga quantos outros criadores foram bloqueados do mesmo jeito e quanto dinheiro foi retido.",
  send: "Enviar o relatório à GCN",
  sample: { report: "Modelo de relatório completo", pitch: "Carta a uma redação em português", support: "Carta a uma ONG ou sindicato em português" },
  about: {
    occrp: "Investiga crime organizado e corrupção no mundo todo.",
    icij: "Consórcio Internacional de Jornalistas Investigativos.",
    investigateEurope: "Equipe de jornalistas de vários países da Europa. Você pode escrever anonimamente pelo Tor.",
    tbij: "Redação britânica de jornalismo investigativo.",
    ftm: "Redação dos Países Baixos que segue o dinheiro na Europa. Você pode escrever anonimamente.",
    bellingcat: "Localiza pessoas e redes com dados abertos.",
    insight: "Investiga o crime organizado na América Latina. Escreva em inglês ou espanhol.",
    gitoc: "Rede de especialistas em crime transnacional. Publica estudos para governos e a ONU.",
    aiForensics: "Em 2026, revelou redes no Telegram que negociam imagens íntimas sem consentimento.",
    media404: "Escreve sobre tecnologia, deepfakes e indústria adulta. A página traz o e-mail e o Signal dos jornalistas.",
    torrentfreak: "Escreve sobre pirataria e direitos autorais.",
    markup: "Estuda como a tecnologia e as plataformas prejudicam as pessoas.",
    restOfWorld: "Escreve sobre tecnologia fora do mundo ocidental.",
    bbc: "Recebe histórias de pessoas de qualquer país.",
    pinknews: "Veículo LGBT, Reino Unido.",
    advocate: "Veículo LGBT, Estados Unidos.",
    xbiz: "Notícias da indústria adulta.",
    fsc: "Associação da indústria adulta dos Estados Unidos.",
    apag: "Sindicato de artistas da indústria adulta dos Estados Unidos.",
    eswa: "Reúne organizações de trabalhadores sexuais da Europa e da Ásia Central.",
    uvw: "Sindicato britânico que aceita trabalhadores sexuais.",
    uni: "Federação mundial de sindicatos de serviços, mídia e entretenimento.",
    fairwork: "Avalia as condições de trabalho nas plataformas. Em 2025, publicou um relatório sobre trabalho sexual em plataformas.",
    notYourPorn: "Apoia pessoas que tiveram gravações íntimas publicadas sem consentimento e luta por novas leis.",
    eff: "Defende a liberdade de expressão e a privacidade na internet.",
    foxglove: "Advogados que processam empresas de tecnologia.",
    hrw: "Documenta violações de direitos humanos no mundo todo.",
    cisac: "Reúne sociedades de autores de vários países.",
  },
  facts: {
    leak: ["o comércio de gravações íntimas roubadas", "Desconhecidos roubaram minhas gravações íntimas, publicaram sem meu consentimento e vendem o acesso."],
    deepfake: ["deepfakes sexuais de pessoas reais", "Desconhecidos fizeram um deepfake sexual com meu rosto e publicaram sem meu consentimento."],
    threat: ["chantagem com gravações íntimas", "Estou sofrendo chantagem: exigem dinheiro e ameaçam publicar minhas gravações íntimas."],
    doxxing: ["perseguição e publicação de dados pessoais", "Desconhecidos publicaram meus dados pessoais para me prejudicar."],
    ban: ["uma plataforma bloqueia criadores e retém o dinheiro deles", "Uma plataforma bloqueou minha conta e me deixou sem renda."],
  },
  report: `RELATÓRIO DO INCIDENTE
Data: [dia, mês, ano]
Autor: [pseudônimo], [país]

1. Resumo
{fact} [Mais duas ou três frases sobre o principal]

2. Linha do tempo
[Data]: [fato e link para a prova]
[Data]: [fato e link para a prova]

3. Quem participa
[Nomes de usuário, IDs do Telegram, sites, empresas e o papel de cada um. Separe o que sei do que suponho]

4. Onde está publicado
[Links, um por linha, com data]

5. Dinheiro
[Preço do acesso, número de assinantes, cartões, contas, carteiras, valores retidos]

6. Para quem escrevi
[Plataforma, banco, hospedagem, regulador]: [data], [resposta ou “sem resposta”]

7. Denúncias criminais
[Órgão, país, data, número]

8. Danos
[Renda perdida, mudança, tratamento, ameaças]

9. O que eu peço
[Remover as gravações, bloquear o dinheiro, punir os culpados, mudar as regras da plataforma]

10. Provas
[Lista de capturas, páginas certificadas, cartas e documentos]

11. O que pode ser publicado
Sim: [liste]
Não: meu nome, rosto, voz, endereço e gravações íntimas.`,
  pitch: ["Assunto: Sugestão de investigação: {subject}", `Olá,

{fact} Não sou um caso isolado: [quantas outras pessoas, canais ou sites você conhece].

O que aconteceu: [três ou quatro frases com datas]
Quem participa: [nomes de usuário, links, empresas]
Dinheiro: [preços, valores, número de assinantes, dados de pagamento]
Quem sabia e não ajudou: [plataforma, banco, hospedagem, regulador; data da reclamação e resposta]
Denúncia criminal: [país, data, número]

Tenho um relatório detalhado por datas, capturas e as respostas às minhas reclamações. Posso enviar tudo e dar um depoimento ou entrevista.

Minhas condições: não publiquem meu nome, rosto, voz nem gravações íntimas. Antes de publicar, me enviem minhas citações e os detalhes que possam me identificar.

Podem me chamar de: [pseudônimo]
Respondam para: [e-mail separado ou Signal]`],
  support: ["Assunto: Pedido de apoio: {subject}", `Olá,

{fact} Meu país: [país].

O que aconteceu: [três ou quatro frases com datas]
Para quem escrevi: [plataforma, polícia, regulador; data e resposta]

Peço que vocês:
1. Se manifestem publicamente sobre casos assim.
2. Escrevam à plataforma e às autoridades em apoio às minhas reclamações.
3. Indiquem um advogado e um jornalista que trabalhem com esses casos.
4. Me digam se outras vítimas procuraram vocês.

Enviarei um relatório detalhado e provas. Não usem meu nome sem meu consentimento por escrito.

Podem me chamar de: [pseudônimo]
Respondam para: [e-mail separado]`],
};

export const PRESS_TEXT: Record<Locale, Text> = { en, es, fr, de, it, nl, pt, ru };

/** Тексты блока для одной ситуации: шаги и готовые письма */
export function press(lang: Locale, kind: PressKind) {
  const t = PRESS_TEXT[lang];
  const fill = (from: Text, s: string) => s.replace("{subject}", from.facts[kind][0]).replace("{fact}", from.facts[kind][1]);
  const letters = (from: Text) => ({ report: fill(from, from.report), pitch: fill(from, from.pitch.join("\n\n")), support: fill(from, from.support.join("\n\n")) });
  const steps = t.steps.map(([title, how], i): Step => [title, i === 1 && kind === "ban" ? t.ban : how]);
  return { t, steps, own: letters(t), en: letters(en) };
}
