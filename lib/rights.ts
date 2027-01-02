import type { Locale } from "./i18n/locales";
import type { Right } from "./i18n/rights";

/** Статья закона: какое право даёт, как называется, где оригинал. Остальное необязательно: самое строгое наказание, срок удаления, размер компенсации */
export type Article = { right: Right; ref: string; url: string; years?: number; days?: number; life?: true; hours?: number; sum?: string };

const a = (right: Right, ref: string, url: string, more: Omit<Article, "right" | "ref" | "url"> = {}): Article => ({ right, ref, url, ...more });

const usc = (title: number, section: string) => `https://www.law.cornell.edu/uscode/text/${title}/${section}`;
const uk = (act: string) => `https://www.legislation.gov.uk/ukpga/${act}`;
const ca = (act: string, section: string) => `https://laws-lois.justice.gc.ca/eng/acts/${act}/section-${section}.html`;
const de = (path: string) => `https://www.gesetze-im-internet.de/${path}.html`;
const at = (path: string) => `https://www.jusline.at/gesetz/${path}`;
const fr = (id: string) => `https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI${id}`;
const FR_PENAL = "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006070719/";
const FR_CIVIL = "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006070721/";
const boe = (id: string) => `https://www.boe.es/buscar/act.php?id=BOE-A-${id}`;
const it = (path: string) => `https://www.brocardi.it/${path}.html`;
const nl = (law: string, article: string) => `https://wetten.overheid.nl/jci1.3:c:${law}&artikel=${article}`;
const pt = (article: string) => `https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=109&tabela=leis&ficha=1&pagina=1&so_miolo=&artigo_id=109A${article}`;
const pl = (path: string) => `https://lexlege.pl/${path}/`;
const ie = (path: string) => `https://www.irishstatutebook.ie/eli/${path}/enacted/en/html`;
const br = (path: string) => `https://www.planalto.gov.br/ccivil_03/${path}.htm`;
const ar = (path: string) => `https://www.argentina.gob.ar/normativa/nacional/${path}/actualizacion`;
const cl = (id: number) => `https://www.bcn.cl/leychile/navegar?idNorma=${id}`;
const co = (path: string) => `http://www.secretariasenado.gov.co/senado/basedoc/${path}.html`;
const mx = (file: string) => `https://www.diputados.gob.mx/LeyesBiblio/pdf/${file}.pdf`;
const ru = (path: string) => `https://www.zakonrf.info/${path}/`;
const eu = (path: string) => `https://eur-lex.europa.eu/eli/${path}/oj`;
const ua = (article: string) => `https://kodeksy.com.ua/kriminal_nij_kodeks_ukraini/statja-${article}.htm`;
const uaCivil = (article: string) => `https://kodeksy.com.ua/tsivil_nij_kodeks_ukraini/statja-${article}.htm`;
const gt = (article: string) => `https://www.conceptosjuridicos.com/gt/articulos/codigo-penal-articulo-${article}/`;
const ro = (article: string) => `https://legeaz.net/noul-cod-penal/art-${article}`;
const gr = (article: string) => `https://www.taxheaven.gr/law/4619/2019/arthro/${article}`;
const si = (article: string) => `https://zakonodaja.com/zakon/kz-1/${article}`;
const nevo = (law: string) => `https://www.nevo.co.il/law_html/law01/${law}.htm`;
const jp = (law: string) => `https://laws.e-gov.go.jp/law/${law}`;
const kr = (law: string) => `https://www.law.go.kr/법령/${law}`;
const tw = (law: string) => `https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=${law}`;
const hk = (chapter: string) => `https://www.elegislation.gov.hk/hk/cap${chapter}`;
const sg = (act: string) => `https://sso.agc.gov.sg/Act/${act}`;
const ph = (path: string) => `https://lawphil.net/statutes/repacts/${path}.html`;
const nz = (act: string) => `https://www.legislation.govt.nz/act/public/${act}/latest/whole.html`;
const uy = (path: string) => `https://www.impo.com.uy/bases/${path}`;
const AU_CODE = "https://www.legislation.gov.au/C2004A04868/latest/text";
const BR_PENAL = br("decreto-lei/del2848compilado");
const AR_PENAL = ar("ley-11179-16546");
const AR_CIVIL = ar("ley-26994-235975");
const PT_COPYRIGHT = "https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=484&tabela=leis";
const KZ_PENAL = "https://adilet.zan.kz/rus/docs/K1400000226";
const KG_PENAL = "https://cbd.minjust.gov.kg/112309/edition/1235275/ru";
const MD_PENAL = "https://www.legis.md/cautare/getResults?doc_id=150609&lang=ro";
const GE_PENAL = "https://matsne.gov.ge/en/document/view/16426";
const AM_PENAL = "https://www.arlis.am/documentview.aspx?docid=153080";
const CH_PENAL = "https://www.fedlex.admin.ch/eli/cc/54/757_781_799/de";
const CH_COPYRIGHT = "https://www.fedlex.admin.ch/eli/cc/1993/1798_1798_1798/de";
const BE_PENAL = "https://www.etaamb.be/fr/loi-du-29-fevrier-2024_n2024002088.html";
const LU_PENAL = "https://legilux.public.lu/eli/etat/leg/code/penal";
const SE_PENAL = "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/brottsbalk-1962700_sfs-1962-700/";
const SE_COPYRIGHT = "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-1960729-om-upphovsratt-till-litterara-och_sfs-1960-729/";
const NO_PENAL = "https://lovdata.no/dokument/NL/lov/2005-05-20-28";
const NO_COPYRIGHT = "https://lovdata.no/dokument/NL/lov/2018-06-15-40";
const DK_PENAL = "https://danskelove.dk/straffeloven";
const FI_PENAL = "https://www.finlex.fi/fi/lainsaadanto/1889/39-001";
const IS_PENAL = "https://www.althingi.is/lagas/nuna/1940019.html";
const EE_PENAL = "https://www.riigiteataja.ee/akt/KarS";
const LV_PENAL = "https://likumi.lv/ta/id/88966-kriminallikums";
const LT_PENAL = "https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/TAIS.111555/asr";
const CZ_PENAL = "https://www.zakonyprolidi.cz/cs/2009-40";
const SK_PENAL = "https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2005/300/";
const HU_PENAL = "https://net.jogtar.hu/jogszabaly?docid=a1200100.tv";
const BG_PENAL = "https://lex.bg/laws/ldoc/1589654529";
const MT_PENAL = "https://legislation.mt/eli/cap/9/eng/pdf";
const HR_PENAL = "https://www.zakon.hr/z/98/kazneni-zakon";
const RS_PENAL = "https://www.paragraf.rs/propisi/krivicni-zakonik-2019.html";
const ME_PENAL = "https://www.paragraf.me/propisi-crnegore/krivicni-zakonik-crne-gore.html";
const AL_PENAL = "https://euralius.eu/index.php/en/library/albanian-legislation?task=download.send&id=11&catid=10&m=0";
const TR_PENAL = "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5237.pdf";
const IN_IT = "https://www.indiacode.nic.in/bitstream/123456789/13116/1/it_act_2000_updated.pdf";
const IN_PENAL = "https://www.indiacode.nic.in/bitstream/123456789/20062/1/a202345.pdf";
const PH_PENAL = "https://lawphil.net/statutes/acts/act1930/act_3815_1930.html";
const TH_PENAL = "https://www.thailandlawonline.com/laws-in-thailand/thailand-criminal-law-text-translation";
const VN_PENAL = "https://www.wipo.int/wipolex/en/legislation/details/17225";
const ZA_CYBER = "https://www.gov.za/sites/default/files/gcis_document/202106/44651gon324.pdf";
const ZA_COPYRIGHT = "https://www.gov.za/sites/default/files/gcis_document/201504/act-98-1978.pdf";
const PE_PENAL = "https://lpderecho.pe/codigo-penal-peruano-actualizado/";
const PE_INTIMATE = "https://busquedas.elperuano.pe/dispositivo/NL/2313391-1";
const PE_STALKING = "https://busquedas.elperuano.pe/normaslegales/decreto-legislativo-que-incorpora-el-delito-de-acoso-acoso-decreto-legislativo-n-1410-1690482-3/";
const PY_PENAL = "https://www.bacn.gov.py/leyes-paraguayas/3497/ley-n-1160-codigo-penal";
const BO_PENAL = "https://www.lexivox.org/norms/BO-COD-DL10426.xhtml";
const EC_PENAL = "https://www.igualdadgenero.gob.ec/wp-content/uploads/2023/03/CODIGO-ORGANICO-INTEGRAL-PENAL-COIP_act.pdf";
const VE_PENAL = "https://sherloc.unodc.org/cld/uploads/res/document/ven/2005/codigo_penal_html/Venezuela_Codigo_Penal.pdf";
const PA_PENAL = "https://ministeriopublico.gob.pa/wp-content/uploads/2016/09/CODIGO-PENAL-2019-FINAL-1.pdf";
const CR_PENAL = "http://www.pgrweb.go.cr/scij/Busqueda/Normativa/Normas/nrm_texto_completo.aspx?nValor1=1&nValor2=5027";
const BY_PENAL = "https://pravo.by/document/?guid=3871&p0=Hk9900275";
const HN_PENAL = "https://www.tsc.gob.hn/web/leyes/Decreto_130-2017.pdf";
const NI_CYBER = "http://legislacion.asamblea.gob.ni/normaweb.nsf/($All)/803E7C7FBCF44D7706258611007C6D87";
const DO_PENAL = "https://dgii.gov.do/transparencia/CIGCN/Marco%20Legal%20CIGCN/Codigo%20Penal%20de%20la%20Rep%C3%BAblica%20Dominicana%20-%20Consolidado%20con%20modificaciones.pdf";
const CU_PENAL = "https://www.gacetaoficial.gob.cu/sites/default/files/goc-2022-o93_0.pdf";
const UY_PENAL = "https://www.impo.com.uy/bases/codigo-penal/9155-1933";
const KR_SEXUAL = "https://www.law.go.kr/법령/성폭력범죄의처벌등에관한특례법";

/** Общее право ЕС. Показываем отдельно и вместе с законами стран Евросоюза */
const EU: Article[] = [
  a("intimateEu", "Directive (EU) 2024/1385, Art. 5", eu("dir/2024/1385")),
  a("notice", "DSA, Regulation (EU) 2022/2065, Art. 6, 16", eu("reg/2022/2065")),
  a("erase", "GDPR, Art. 17, 77", eu("reg/2016/679")),
  a("moral", "GDPR, Art. 79, 82", eu("reg/2016/679")),
  a("damages", "Directive 2004/48/EC, Art. 13", eu("dir/2004/48")),
  a("reasons", "DSA, Regulation (EU) 2022/2065, Art. 17, 20, 21, 53", eu("reg/2022/2065")),
  a("p2b", "Regulation (EU) 2019/1150, Art. 4", eu("reg/2019/1150")),
  a("review", "GDPR, Art. 15, 22", eu("reg/2016/679")),
  a("work", "Directive (EU) 2024/2831, Art. 10, 11", eu("dir/2024/2831")),
];

/**
 * Порядок стран не важен: на странице они идут по алфавиту. Код ISO 3166 (EU для Евросоюза). Тексты прав лежат в lib/i18n/rights.ts.
 * Сверено 01.01.2027. Берём только принятые законы: законопроекты не подходят.
 * years ставим, только если уверены в сроке, иначе пропускаем. Страны, где за секс между мужчинами наказывают, не добавляем.
 */
export const RIGHTS = {
  RU: [
    a("private", "УК РФ, ст. 137", ru("uk/137"), { years: 4 }),
    a("stolenData", "УК РФ, ст. 272.1", ru("uk/272.1"), { years: 4 }),
    a("blackmail", "УК РФ, ст. 163", ru("uk/163"), { years: 4 }),
    a("threats", "УК РФ, ст. 119", ru("uk/119"), { years: 2 }),
    a("piracy", "УК РФ, ст. 146, ч. 2", ru("uk/146"), { years: 2 }),
    a("image", "ГК РФ, ст. 152.1", ru("gk/152.1")),
    a("moral", "ГК РФ, ст. 151, 152.2", ru("gk/152.2")),
    a("damages", "ГК РФ, ст. 1301", ru("gk/1301"), { sum: "10 000 – 10 000 000 ₽" }),
    a("fair", "ГК РФ, ст. 428", ru("gk/428")),
    a("erase", "152-ФЗ «О персональных данных», ст. 14, 21", "https://www.consultant.ru/document/cons_doc_LAW_61801/"),
  ],
  EU,
  US: [
    a("intimate", "47 U.S.C. § 223(h)", usc(47, "223"), { years: 2 }),
    a("deepfake", "47 U.S.C. § 223(h)(3)", usc(47, "223"), { years: 2 }),
    a("remove", "Take It Down Act, sec. 3", "https://www.congress.gov/119/plaws/publ12/PLAW-119publ12.htm", { hours: 48 }),
    a("blackmail", "18 U.S.C. § 875(d)", usc(18, "875"), { years: 2 }),
    a("threatPublish", "47 U.S.C. § 223(h)(6)", usc(47, "223"), { years: 2 }),
    a("stalking", "18 U.S.C. § 2261A(2)", usc(18, "2261A"), { years: 5 }),
    a("piracy", "17 U.S.C. § 506, 18 U.S.C. § 2319", usc(18, "2319"), { years: 5 }),
    a("damages", "17 U.S.C. § 504", usc(17, "504"), { sum: "$750 – $150,000" }),
    a("identify", "17 U.S.C. § 512(h)", usc(17, "512")),
    a("fair", "15 U.S.C. § 45", usc(15, "45")),
  ],
  GB: [
    a("intimate", "Sexual Offences Act 2003, s. 66B", uk("2003/42/section/66B"), { years: 2 }),
    a("deepfake", "Sexual Offences Act 2003, s. 66B", uk("2003/42/section/66B"), { years: 2 }),
    a("remove", "Crime and Policing Act 2026", "https://www.gov.uk/government/publications/crime-and-policing-act-2026-factsheets/crime-and-policing-act-2026-intimate-image-abuse-factsheet", { hours: 48 }),
    a("blackmail", "Theft Act 1968, s. 21", uk("1968/60/section/21"), { years: 14 }),
    a("threatPublish", "Sexual Offences Act 2003, s. 66B(4)", uk("2003/42/section/66B"), { years: 2 }),
    a("stalking", "Protection from Harassment Act 1997, s. 2A, 4A", uk("1997/40/section/4A"), { years: 10 }),
    a("piracy", "Copyright, Designs and Patents Act 1988, s. 107", uk("1988/48/section/107"), { years: 10 }),
    a("damages", "Copyright, Designs and Patents Act 1988, s. 96, 97", uk("1988/48/section/96")),
    a("moral", "Protection from Harassment Act 1997, s. 3", uk("1997/40/section/3")),
    a("erase", "UK GDPR, Art. 17", "https://www.legislation.gov.uk/eur/2016/679/article/17"),
    a("complaint", "Online Safety Act 2023, s. 21", uk("2023/50/section/21")),
    a("fair", "Consumer Rights Act 2015, s. 62", uk("2015/15/section/62")),
    a("equal", "Equality Act 2010, s. 29", uk("2010/15/section/29")),
    a("review", "UK GDPR, Art. 15", "https://www.legislation.gov.uk/eur/2016/679/article/15"),
  ],
  CA: [
    a("intimate", "Criminal Code, s. 162.1", ca("c-46", "162.1"), { years: 10 }),
    a("deepfake", "Criminal Code, s. 162.1", ca("c-46", "162.1"), { years: 10 }),
    a("blackmail", "Criminal Code, s. 346", ca("c-46", "346"), { life: true }),
    a("threatPublish", "Criminal Code, s. 162.1(1.1)", ca("c-46", "162.1")),
    a("stalking", "Criminal Code, s. 264", ca("c-46", "264"), { years: 10 }),
    a("piracy", "Copyright Act, s. 42", ca("c-42", "42"), { years: 5 }),
    a("damages", "Copyright Act, s. 38.1", ca("c-42", "38.1"), { sum: "CAD 500 – 20,000" }),
    a("equal", "Canadian Human Rights Act, s. 3, 5", ca("h-6", "5")),
    a("threats", "Criminal Code, s. 264.1", ca("c-46", "264.1"), { years: 5 }),
  ],
  AU: [
    a("intimate", "Criminal Code, s. 474.17A", AU_CODE, { years: 6 }),
    a("deepfake", "Criminal Code, s. 474.17A", AU_CODE, { years: 6 }),
    a("remove", "Online Safety Act 2021, s. 77–79", "https://www.legislation.gov.au/C2021A00076/latest/text", { hours: 24 }),
    a("threats", "Criminal Code, s. 474.15, 474.17", AU_CODE),
    a("doxing", "Criminal Code, s. 474.17C, 474.17D", AU_CODE, { years: 7 }),
    a("moral", "Privacy Act 1988, Schedule 2", "https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights/statutory-tort-for-serious-invasions-of-privacy"),
    a("damages", "Copyright Act 1968, s. 115", "https://www.legislation.gov.au/C1968A00063/latest/text"),
    a("equal", "Sex Discrimination Act 1984, s. 5A, 22", "https://www.legislation.gov.au/C2004A02868/latest/text"),
    a("blackmail", "Crimes Act 1900 (NSW), s. 249K", "https://legislation.nsw.gov.au/view/html/inforce/current/act-1900-040", { years: 10 }),
    a("piracy", "Copyright Act 1968, s. 132AC–132AI", "https://www.legislation.gov.au/C1968A00063/latest/text", { years: 5 }),
  ],
  DE: [
    a("intimate", "StGB § 201a", de("stgb/__201a"), { years: 2 }),
    a("voyeur", "StGB § 184k", de("stgb/__184k"), { years: 2 }),
    a("blackmail", "StGB § 253", de("stgb/__253"), { years: 5 }),
    a("stalking", "StGB § 238", de("stgb/__238"), { years: 3 }),
    a("doxing", "StGB § 126a", de("stgb/__126a"), { years: 3 }),
    a("piracy", "UrhG § 106, 108a", de("urhg/__108a"), { years: 5 }),
    a("image", "KunstUrhG § 22, 33", de("kunsturhg/__22"), { years: 1 }),
    a("moral", "BGB § 823, 1004", de("bgb/__823")),
    a("damages", "UrhG § 97", de("urhg/__97")),
    a("fair", "BGB § 307, 314", de("bgb/__307")),
    a("equal", "AGG § 19", de("agg/__19")),
  ],
  FR: [
    a("intimate", "Code pénal, art. 226-2-1", FR_PENAL, { years: 2 }),
    a("deepfake", "Code pénal, art. 226-8-1", FR_PENAL, { years: 3 }),
    a("blackmail", "Code pénal, art. 312-10", fr("000006418179"), { years: 7 }),
    a("doxing", "Code pénal, art. 223-1-1", fr("000049312762"), { years: 3 }),
    a("piracy", "Code de la propriété intellectuelle, art. L335-2", fr("000032655082"), { years: 3 }),
    a("image", "Code civil, art. 9", FR_CIVIL),
    a("equal", "Code pénal, art. 225-1, 225-2", FR_PENAL, { years: 3 }),
    a("stalking", "Code pénal, art. 222-33-2-2", FR_PENAL, { years: 2 }),
    a("threats", "Code pénal, art. 222-17", FR_PENAL),
    a("damages", "Code de la propriété intellectuelle, art. L331-1-3", "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006069414/"),
  ],
  ES: [
    a("intimate", "Código Penal, art. 197.7", `${boe("1995-25444")}#a197`, { years: 1 }),
    a("blackmail", "Código Penal, art. 171.2, 243", `${boe("1995-25444")}#a171`, { years: 5 }),
    a("stalking", "Código Penal, art. 172 ter", boe("1995-25444"), { years: 2 }),
    a("private", "Código Penal, art. 197.1–197.3", `${boe("1995-25444")}#a197`, { years: 5 }),
    a("piracy", "Código Penal, art. 270", `${boe("1995-25444")}#a270`, { years: 4 }),
    a("image", "Ley Orgánica 1/1982, art. 7, 9", boe("1982-11196")),
    a("damages", "Ley de Propiedad Intelectual, art. 138–140", boe("1996-8930")),
    a("equal", "Ley 15/2022, art. 2, 17", boe("2022-11589")),
  ],
  IT: [
    a("intimate", "Codice penale, art. 612-ter", it("codice-penale/libro-secondo/titolo-xii/capo-iii/sezione-iii/art612ter"), { years: 6 }),
    a("deepfake", "Codice penale, art. 612-quater", it("codice-penale/libro-secondo/titolo-xii/capo-iii/sezione-iii/art612quater"), { years: 5 }),
    a("blackmail", "Codice penale, art. 629", it("codice-penale/libro-secondo/titolo-xiii/capo-i/art629"), { years: 10 }),
    a("stalking", "Codice penale, art. 612-bis", it("codice-penale/libro-secondo/titolo-xii/capo-iii/sezione-iii/art612bis"), { years: 6.5 }),
    a("piracy", "Legge 633/1941, art. 171-ter", it("legge-diritto-autore/titolo-iii/capo-iii/sezione-ii/art171ter"), { years: 4 }),
    a("threats", "Codice penale, art. 612", it("codice-penale/libro-secondo/titolo-xii/capo-iii/sezione-iii/art612"), { years: 1 }),
    a("image", "Codice civile, art. 10", it("codice-civile/libro-primo/titolo-i/art10")),
    a("damages", "Legge 633/1941, art. 158", it("legge-diritto-autore/titolo-iii/capo-iii/sezione-i/art158")),
  ],
  NL: [
    a("intimate", "Wetboek van Strafrecht, art. 254ba", nl("BWBR0001854", "254ba"), { years: 2 }),
    a("blackmail", "Wetboek van Strafrecht, art. 318", nl("BWBR0001854", "318"), { years: 4 }),
    a("stalking", "Wetboek van Strafrecht, art. 285b", nl("BWBR0001854", "285b"), { years: 3 }),
    a("doxing", "Wetboek van Strafrecht, art. 285d", nl("BWBR0001854", "285d"), { years: 2 }),
    a("piracy", "Auteurswet, art. 31, 31a, 31b", nl("BWBR0001886", "31b"), { years: 4 }),
    a("image", "Auteurswet, art. 21", nl("BWBR0001886", "21")),
    a("damages", "Auteurswet, art. 27", nl("BWBR0001886", "27")),
    a("equal", "Algemene wet gelijke behandeling, art. 7", nl("BWBR0006502", "7")),
  ],
  PT: [
    a("intimate", "Código Penal, art. 193", pt("0193"), { years: 5 }),
    a("blackmail", "Código Penal, art. 223", pt("0223"), { years: 5 }),
    a("stalking", "Código Penal, art. 154-A", pt("0154A"), { years: 3 }),
    a("threats", "Código Penal, art. 153", pt("0153"), { years: 1 }),
    a("piracy", "Código do Direito de Autor, art. 195, 197", PT_COPYRIGHT, { years: 3 }),
    a("image", "Código Civil, art. 79", "https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=775&tabela=leis"),
    a("damages", "Código do Direito de Autor, art. 211", PT_COPYRIGHT),
  ],
  PL: [
    a("intimate", "Kodeks karny, art. 191a", pl("kk/art-191a"), { years: 5 }),
    a("blackmail", "Kodeks karny, art. 282 § 2", pl("kk/art-282"), { years: 10 }),
    a("stalking", "Kodeks karny, art. 190a", pl("kk/art-190a"), { years: 8 }),
    a("threats", "Kodeks karny, art. 190", pl("kk/art-190"), { years: 3 }),
    a("piracy", "Prawo autorskie, art. 116", pl("ustawa-o-prawie-autorskim-i-prawach-pokrewnych/art-116"), { years: 5 }),
    a("image", "Prawo autorskie, art. 81", pl("ustawa-o-prawie-autorskim-i-prawach-pokrewnych/art-81")),
    a("moral", "Kodeks cywilny, art. 24", pl("kc/art-24")),
    a("damages", "Prawo autorskie, art. 79", pl("ustawa-o-prawie-autorskim-i-prawach-pokrewnych/art-79")),
  ],
  AT: [
    a("intimate", "StGB § 107c, 120a", at("stgb/paragraf/107c"), { years: 1 }),
    a("blackmail", "StGB § 144", at("stgb/paragraf/144"), { years: 5 }),
    a("stalking", "StGB § 107a", at("stgb/paragraf/107a"), { years: 1 }),
    a("image", "UrhG § 78", at("urhg/paragraf/78")),
    a("damages", "UrhG § 87", at("urhg/paragraf/87")),
    a("threats", "StGB § 107", at("stgb/paragraf/107"), { years: 3 }),
    a("piracy", "UrhG § 91", at("urhg/paragraf/91"), { years: 2 }),
  ],
  IE: [
    a("intimate", "Act 32 of 2020, s. 2, 3", ie("2020/act/32"), { years: 7 }),
    a("threatPublish", "Act 32 of 2020, s. 2", ie("2020/act/32"), { years: 7 }),
    a("blackmail", "Criminal Justice (Public Order) Act 1994, s. 17", ie("1994/act/2/section/17"), { years: 14 }),
    a("stalking", "Non-Fatal Offences against the Person Act 1997, s. 10", ie("2020/act/32/section/10"), { years: 10 }),
    a("piracy", "Copyright and Related Rights Act 2000, s. 140", ie("2000/act/28/section/140"), { years: 5 }),
    a("damages", "Copyright and Related Rights Act 2000, s. 128", ie("2000/act/28/section/128")),
  ],
  BR: [
    a("intimate", "Código Penal, art. 218-C", BR_PENAL, { years: 10 }),
    a("deepfake", "Código Penal, art. 216-B", BR_PENAL, { years: 1 }),
    a("removeBr", "Marco Civil da Internet, art. 21", br("_ato2011-2014/2014/lei/l12965")),
    a("blackmail", "Código Penal, art. 158", BR_PENAL, { years: 10 }),
    a("stalking", "Código Penal, art. 147-A", BR_PENAL, { years: 2 }),
    a("piracy", "Código Penal, art. 184", BR_PENAL, { years: 4 }),
    a("image", "Código Civil, art. 20, 21", br("leis/2002/l10406compilada")),
    a("moral", "Constituição Federal, art. 5, X", br("constituicao/constituicao")),
    a("damages", "Lei 9.610/1998, art. 102, 103", br("leis/l9610")),
    a("erase", "LGPD, art. 18", br("_ato2015-2018/2018/lei/l13709")),
    a("fair", "Código Civil, art. 422; Código de Defesa do Consumidor, art. 51", br("leis/l8078compilado")),
    a("review", "LGPD, art. 18, 20", br("_ato2015-2018/2018/lei/l13709")),
  ],
  MX: [
    a("intimate", "Código Penal Federal, art. 199 Octies", mx("CPF"), { years: 6 }),
    a("blackmail", "Ley General en Materia de Extorsión, art. 15", "https://sidof.segob.gob.mx/notas/5774377", { years: 25 }),
    a("image", "Ley Federal del Derecho de Autor, art. 87", mx("LFDA")),
    a("threats", "Código Penal Federal, art. 282", mx("CPF"), { years: 1 }),
    a("piracy", "Código Penal Federal, art. 424 bis", mx("CPF"), { years: 10 }),
    a("damages", "Ley Federal del Derecho de Autor, art. 216 bis", mx("LFDA")),
  ],
  AR: [
    a("blackmail", "Código Penal, art. 168, 169", AR_PENAL, { years: 8 }),
    a("threats", "Código Penal, art. 149 bis", AR_PENAL, { years: 4 }),
    a("piracy", "Ley 11.723, art. 71, 72", ar("ley-11723-42755")),
    a("image", "Código Civil y Comercial, art. 53", AR_CIVIL),
    a("moral", "Código Civil y Comercial, art. 1770", AR_CIVIL),
    a("erase", "Ley 25.326, art. 16", ar("ley-25326-64790")),
    a("fair", "Ley 24.240, art. 37", ar("ley-24240-638")),
    a("equal", "Ley 23.592, art. 1", ar("ley-23592-20465")),
  ],
  CL: [
    a("intimate", "Código Penal, art. 161-D", cl(1984), { days: 540 }),
    a("blackmail", "Código Penal, art. 161-B", cl(1984), { years: 5 }),
    a("threats", "Código Penal, art. 296, 297", cl(1984)),
    a("piracy", "Ley 17.336, art. 79–81", cl(28933)),
    a("erase", "Ley 19.628", cl(141599)),
  ],
  CO: [
    a("blackmail", "Código Penal, art. 244", co("ley_0599_2000_pr009"), { years: 24 }),
    a("private", "Código Penal, art. 269F", co("ley_0599_2000_pr010"), { years: 8 }),
    a("piracy", "Código Penal, art. 271", co("ley_0599_2000_pr010"), { years: 8 }),
    a("erase", "Ley 1581 de 2012, art. 8", co("ley_1581_2012")),
    a("equal", "Código Penal, art. 134A", co("ley_0599_2000_pr004"), { years: 3 }),
    a("image", "Ley 23 de 1982, art. 87", "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=3431"),
  ],
  // Восточная Европа, Кавказ и Центральная Азия
  UA: [
    a("private", "КК України, ст. 182", ua("182"), { years: 5 }),
    a("blackmail", "КК України, ст. 189", ua("189"), { years: 5 }),
    a("threats", "КК України, ст. 129", ua("129"), { years: 5 }),
    a("piracy", "КК України, ст. 176", ua("176"), { years: 6 }),
    a("image", "ЦК України, ст. 307, 308", uaCivil("307")),
    a("moral", "ЦК України, ст. 23", uaCivil("23")),
    a("damages", "Закон України «Про авторське право і суміжні права»", "https://zakon.rada.gov.ua/laws/show/2811-20"),
    a("erase", "Закон України «Про захист персональних даних», ст. 8", "https://zakon.rada.gov.ua/laws/show/2297-17"),
  ],
  BY: [
    a("private", "УК РБ, ст. 203-1", BY_PENAL),
    a("blackmail", "УК РБ, ст. 208", BY_PENAL, { years: 5 }),
    a("threats", "УК РБ, ст. 186", BY_PENAL, { years: 2 }),
    a("piracy", "УК РБ, ст. 201", BY_PENAL, { years: 2 }),
  ],
  KZ: [
    a("private", "УК РК, ст. 147", KZ_PENAL, { years: 7 }),
    a("blackmail", "УК РК, ст. 194", KZ_PENAL, { years: 4 }),
    a("stalking", "УК РК, ст. 115-1", KZ_PENAL),
    a("threats", "УК РК, ст. 115", KZ_PENAL),
    a("piracy", "УК РК, ст. 198", KZ_PENAL, { years: 6 }),
    a("image", "ГК РК, ст. 145", "https://adilet.zan.kz/rus/docs/K940001000_"),
    a("damages", "Закон РК «Об авторском праве и смежных правах»", "https://adilet.zan.kz/rus/docs/Z960000006_"),
    a("erase", "Закон РК «О персональных данных и их защите»", "https://adilet.zan.kz/rus/docs/Z1300000094"),
  ],
  KG: [
    a("private", "УК КР, ст. 190", KG_PENAL),
    a("blackmail", "УК КР, ст. 208", KG_PENAL),
    a("threats", "УК КР, ст. 139", KG_PENAL),
    a("piracy", "УК КР, ст. 204", KG_PENAL),
  ],
  MD: [
    a("private", "Codul penal, art. 177", MD_PENAL),
    a("blackmail", "Codul penal, art. 189", MD_PENAL),
    a("threats", "Codul penal, art. 155", MD_PENAL),
    a("piracy", "Codul penal, art. 185¹", MD_PENAL),
  ],
  GE: [
    a("private", "Criminal Code, Art. 157¹", GE_PENAL, { years: 8 }),
    a("blackmail", "Criminal Code, Art. 181", GE_PENAL),
    a("stalking", "Criminal Code, Art. 151¹", GE_PENAL),
    a("threats", "Criminal Code, Art. 151", GE_PENAL, { years: 1 }),
    a("piracy", "Criminal Code, Art. 189", GE_PENAL, { years: 3 }),
  ],
  AM: [
    a("private", "ՀՀ քրեական օրենսգիրք, հոդված 204", AM_PENAL, { years: 2 }),
    a("blackmail", "ՀՀ քրեական օրենսգիրք, հոդված 258", AM_PENAL, { years: 4 }),
    a("threats", "ՀՀ քրեական օրենսգիրք, հոդված 194", AM_PENAL),
    a("piracy", "ՀՀ քրեական օրենսգիրք, հոդված 227", AM_PENAL, { years: 3 }),
  ],

  // Остальная Европа
  CH: [
    a("intimate", "StGB Art. 197a", CH_PENAL, { years: 3 }),
    a("blackmail", "StGB Art. 156", CH_PENAL, { years: 5 }),
    a("stalking", "StGB Art. 181b", CH_PENAL, { years: 3 }),
    a("threats", "StGB Art. 180", CH_PENAL, { years: 3 }),
    a("private", "StGB Art. 179quater", CH_PENAL, { years: 3 }),
    a("piracy", "URG Art. 67", CH_COPYRIGHT, { years: 1 }),
    a("image", "ZGB Art. 28, 28a", "https://www.fedlex.admin.ch/eli/cc/24/233_245_233/de"),
    a("damages", "URG Art. 62", CH_COPYRIGHT),
  ],
  BE: [
    a("intimate", "Code pénal, art. 136, 137", BE_PENAL),
    a("blackmail", "Code pénal, art. 464, 468", BE_PENAL),
    a("stalking", "Code pénal, art. 237", BE_PENAL),
  ],
  LU: [
    a("private", "Loi du 11 août 1982 concernant la protection de la vie privée", "https://legilux.public.lu/eli/etat/leg/loi/1982/08/11/n1/jo"),
    a("blackmail", "Code pénal, art. 470", LU_PENAL),
    a("stalking", "Code pénal, art. 442-2", LU_PENAL, { years: 2 }),
    a("threats", "Code pénal, art. 327", LU_PENAL, { years: 5 }),
  ],
  SE: [
    a("intimate", "Brottsbalken 4 kap. 6 c–6 d §", SE_PENAL, { years: 6 }),
    a("blackmail", "Brottsbalken 9 kap. 4 §", SE_PENAL, { years: 3 }),
    a("stalking", "Brottsbalken 4 kap. 4 b §", SE_PENAL, { years: 4 }),
    a("threats", "Brottsbalken 4 kap. 5 §", SE_PENAL, { years: 2 }),
    a("piracy", "Upphovsrättslagen 53 §", SE_COPYRIGHT, { years: 6 }),
    a("damages", "Upphovsrättslagen 54 §", SE_COPYRIGHT),
  ],
  NO: [
    a("intimate", "Straffeloven § 267 a, 267 b", NO_PENAL),
    a("blackmail", "Straffeloven § 330", NO_PENAL),
    a("stalking", "Straffeloven § 266 a", NO_PENAL, { years: 4 }),
    a("threats", "Straffeloven § 263", NO_PENAL, { years: 1 }),
    a("private", "Straffeloven § 267", NO_PENAL, { years: 1 }),
    a("piracy", "Åndsverkloven § 79", NO_COPYRIGHT, { years: 1 }),
    a("image", "Åndsverkloven § 104", NO_COPYRIGHT),
    a("damages", "Åndsverkloven § 81", NO_COPYRIGHT),
  ],
  DK: [
    a("intimate", "Straffeloven § 264 d", DK_PENAL, { years: 3 }),
    a("deepfake", "Straffeloven § 264 e", DK_PENAL),
    a("blackmail", "Straffeloven § 281", DK_PENAL),
    a("threats", "Straffeloven § 266", DK_PENAL, { years: 2 }),
    a("piracy", "Straffeloven § 299 b", DK_PENAL, { years: 6 }),
    a("damages", "Ophavsretsloven § 83", "https://danskelove.dk/ophavsretsloven"),
  ],
  FI: [
    a("intimate", "Rikoslaki 20:7", FI_PENAL, { years: 2 }),
    a("deepfake", "Rikoslaki 20:7", FI_PENAL, { years: 2 }),
    a("private", "Rikoslaki 24:8, 24:8a", FI_PENAL, { years: 2 }),
    a("blackmail", "Rikoslaki 31:3", FI_PENAL, { years: 2 }),
    a("stalking", "Rikoslaki 25:7a", FI_PENAL),
    a("piracy", "Rikoslaki 49:1", FI_PENAL),
  ],
  IS: [
    a("intimate", "Almenn hegningarlög, 199. gr. a", IS_PENAL, { years: 4 }),
    a("deepfake", "Almenn hegningarlög, 199. gr. a", IS_PENAL, { years: 4 }),
    a("blackmail", "Almenn hegningarlög, 251. gr.", IS_PENAL, { years: 6 }),
    a("stalking", "Almenn hegningarlög, 232. gr. a", IS_PENAL, { years: 4 }),
    a("threats", "Almenn hegningarlög, 233. gr.", IS_PENAL, { years: 2 }),
    a("damages", "Höfundalög nr. 73/1972", "https://www.althingi.is/lagas/nuna/1972073.html"),
  ],
  EE: [
    a("blackmail", "Karistusseadustik § 214", EE_PENAL, { years: 5 }),
    a("stalking", "Karistusseadustik § 157³", EE_PENAL, { years: 1 }),
    a("threats", "Karistusseadustik § 120", EE_PENAL, { years: 1 }),
    a("piracy", "Karistusseadustik § 222, 223", EE_PENAL, { years: 2 }),
  ],
  LV: [
    a("intimate", "Krimināllikums, 145.¹ pants", LV_PENAL, { years: 3 }),
    a("threatPublish", "Krimināllikums, 145.¹ pants", LV_PENAL, { years: 3 }),
    a("blackmail", "Krimināllikums, 183. pants", LV_PENAL, { years: 5 }),
    a("stalking", "Krimināllikums, 132.¹ pants", LV_PENAL, { years: 1 }),
    a("threats", "Krimināllikums, 132. pants", LV_PENAL, { years: 1 }),
    a("private", "Krimināllikums, 145. pants", LV_PENAL, { years: 2 }),
    a("piracy", "Krimināllikums, 148. pants", LV_PENAL, { years: 4 }),
  ],
  LT: [
    a("private", "Baudžiamasis kodeksas, 168 str.", LT_PENAL, { years: 3 }),
    a("blackmail", "Baudžiamasis kodeksas, 181 str.", LT_PENAL, { years: 6 }),
    a("stalking", "Baudžiamasis kodeksas, 148¹ str.", LT_PENAL),
    a("piracy", "Baudžiamasis kodeksas, 192 str.", LT_PENAL),
  ],
  CZ: [
    a("intimate", "Trestní zákoník § 191a", CZ_PENAL, { years: 5 }),
    a("blackmail", "Trestní zákoník § 175", CZ_PENAL, { years: 4 }),
    a("stalking", "Trestní zákoník § 354", CZ_PENAL, { years: 1 }),
    a("threats", "Trestní zákoník § 353", CZ_PENAL, { years: 1 }),
    a("private", "Trestní zákoník § 180", CZ_PENAL, { years: 3 }),
    a("piracy", "Trestní zákoník § 270", CZ_PENAL, { years: 5 }),
    a("image", "Občanský zákoník § 84–86", "https://www.zakonyprolidi.cz/cs/2012-89"),
  ],
  SK: [
    a("private", "Trestný zákon § 360b", SK_PENAL, { years: 3 }),
    a("blackmail", "Trestný zákon § 189", SK_PENAL, { years: 6 }),
    a("stalking", "Trestný zákon § 360a", SK_PENAL, { years: 2 }),
    a("threats", "Trestný zákon § 360", SK_PENAL, { years: 1 }),
    a("piracy", "Trestný zákon § 283", SK_PENAL, { years: 2 }),
  ],
  HU: [
    a("private", "Btk. 219. §", HU_PENAL, { years: 2 }),
    a("deepfake", "Btk. 226/B. §", HU_PENAL, { years: 3 }),
    a("blackmail", "Btk. 367. §", HU_PENAL, { years: 5 }),
    a("stalking", "Btk. 222. §", HU_PENAL, { years: 1 }),
    a("piracy", "Btk. 385. §", HU_PENAL, { years: 3 }),
  ],
  RO: [
    a("intimate", "Codul penal, art. 226", ro("226"), { years: 3 }),
    a("blackmail", "Codul penal, art. 207", ro("207"), { years: 5 }),
    a("stalking", "Codul penal, art. 208", ro("208")),
  ],
  BG: [
    a("blackmail", "Наказателен кодекс, чл. 213а, 214", BG_PENAL, { years: 6 }),
    a("stalking", "Наказателен кодекс, чл. 144а", BG_PENAL, { years: 1 }),
    a("threats", "Наказателен кодекс, чл. 144", BG_PENAL, { years: 6 }),
    a("piracy", "Наказателен кодекс, чл. 172а", BG_PENAL, { years: 6 }),
  ],
  GR: [
    a("intimate", "Ποινικός Κώδικας, άρθρο 346", gr("346"), { years: 8 }),
    a("threatPublish", "Ποινικός Κώδικας, άρθρο 346", gr("346")),
    a("blackmail", "Ποινικός Κώδικας, άρθρο 385", gr("385")),
    a("threats", "Ποινικός Κώδικας, άρθρο 333", "https://www.lawspot.gr/nomothesia/n-4619-2019/arthro-333-poinikos-kodikas-nomos-4619-2019-apeili/", { years: 1 }),
    a("piracy", "Ν. 2121/1993, άρθρο 66", "https://www.wipo.int/wipolex/en/text/480971"),
  ],
  CY: [
    a("intimate", "Ν. 148(I)/2024", "https://cylaw.org/nomoi/arith/2024_1_148.pdf"),
  ],
  MT: [
    a("intimate", "Criminal Code, art. 208E", MT_PENAL, { years: 5 }),
    a("blackmail", "Criminal Code, art. 250", MT_PENAL, { years: 5 }),
    a("stalking", "Criminal Code, art. 251AA, 251BB", MT_PENAL, { years: 5 }),
    a("threats", "Criminal Code, art. 249", MT_PENAL, { years: 1 }),
    a("piracy", "Criminal Code, art. 298B", MT_PENAL, { years: 3 }),
  ],
  SI: [
    a("intimate", "KZ-1, 143. člen", si("143-clen-zloraba-osebnih-podatkov"), { years: 3 }),
    a("blackmail", "KZ-1, 213. člen", si("213-clen-izsiljevanje"), { years: 5 }),
    a("stalking", "KZ-1, 134.a člen", si("134a-clen-zalezovanje"), { years: 2 }),
    a("threats", "KZ-1, 135. člen", si("135-clen-groznja")),
    a("piracy", "KZ-1, 148. člen", si("148-clen-krsitev-materialnih-avtorskih-pravic"), { years: 3 }),
  ],
  HR: [
    a("intimate", "Kazneni zakon, čl. 144.a", HR_PENAL, { years: 3 }),
    a("deepfake", "Kazneni zakon, čl. 144.a", HR_PENAL, { years: 3 }),
    a("private", "Kazneni zakon, čl. 146", HR_PENAL, { years: 3 }),
    a("blackmail", "Kazneni zakon, čl. 243", HR_PENAL, { years: 5 }),
    a("stalking", "Kazneni zakon, čl. 140", HR_PENAL, { years: 1 }),
    a("threats", "Kazneni zakon, čl. 139", HR_PENAL, { years: 3 }),
    a("piracy", "Kazneni zakon, čl. 285", HR_PENAL, { years: 3 }),
  ],
  RS: [
    a("private", "Krivični zakonik, čl. 145", RS_PENAL, { years: 2 }),
    a("doxing", "Krivični zakonik, čl. 146", RS_PENAL, { years: 1 }),
    a("blackmail", "Krivični zakonik, čl. 215", RS_PENAL, { years: 5 }),
    a("stalking", "Krivični zakonik, čl. 138a", RS_PENAL, { years: 3 }),
    a("threats", "Krivični zakonik, čl. 138", RS_PENAL, { years: 1 }),
    a("piracy", "Krivični zakonik, čl. 199", RS_PENAL, { years: 5 }),
  ],
  ME: [
    a("intimate", "Krivični zakonik, čl. 175a", ME_PENAL),
    a("private", "Krivični zakonik, čl. 175, 176", ME_PENAL, { years: 1 }),
    a("blackmail", "Krivični zakonik, čl. 251", ME_PENAL, { years: 5 }),
    a("stalking", "Krivični zakonik, čl. 168a", ME_PENAL, { years: 3 }),
    a("threats", "Krivični zakonik, čl. 168", ME_PENAL, { years: 1 }),
    a("piracy", "Krivični zakonik, čl. 234", ME_PENAL, { years: 5 }),
  ],
  AL: [
    a("private", "Kodi Penal, neni 121", AL_PENAL, { years: 2 }),
    a("stalking", "Kodi Penal, neni 121/a", AL_PENAL, { years: 4 }),
    a("threats", "Kodi Penal, neni 84", AL_PENAL, { years: 1 }),
    a("piracy", "Kodi Penal, neni 149", AL_PENAL, { years: 2 }),
  ],
  TR: [
    a("private", "Türk Ceza Kanunu, m. 134", TR_PENAL, { years: 5 }),
    a("doxing", "Türk Ceza Kanunu, m. 136", TR_PENAL, { years: 4 }),
    a("blackmail", "Türk Ceza Kanunu, m. 107", TR_PENAL, { years: 3 }),
    a("stalking", "Türk Ceza Kanunu, m. 123/A", TR_PENAL, { years: 2 }),
    a("threats", "Türk Ceza Kanunu, m. 106", TR_PENAL, { years: 2 }),
    a("piracy", "Fikir ve Sanat Eserleri Kanunu, m. 71", "https://www.mevzuat.gov.tr/mevzuatmetin/1.3.5846.pdf"),
  ],

  // Азия, Океания и Африка
  IL: [
    a("intimate", "חוק למניעת הטרדה מינית, ס׳ 3(א)(5א), 5", nevo("p224_001"), { years: 5 }),
    a("private", "חוק הגנת הפרטיות, ס׳ 2, 5", nevo("087_001"), { years: 5 }),
    a("blackmail", "חוק העונשין, ס׳ 428", nevo("073_002"), { years: 9 }),
    a("threats", "חוק העונשין, ס׳ 192", nevo("073_002"), { years: 3 }),
    a("moral", "חוק הגנת הפרטיות, ס׳ 29א", nevo("087_001"), { sum: "≤ ₪50,000" }),
    a("damages", "חוק זכות יוצרים, תשס״ח-2007, ס׳ 56", "https://he.wikisource.org/wiki/חוק_זכות_יוצרים", { sum: "≤ ₪100,000" }),
  ],
  JP: [
    a("intimate", "私事性的画像記録の提供等による被害の防止に関する法律 3条", jp("426AC1000000126"), { years: 3 }),
    a("blackmail", "刑法 249条", jp("140AC0000000045"), { years: 10 }),
    a("threats", "刑法 222条", jp("140AC0000000045"), { years: 2 }),
    a("stalking", "ストーカー規制法 18条", jp("412AC0100000081"), { years: 1 }),
    a("piracy", "著作権法 119条", jp("345AC0000000048"), { years: 10 }),
    a("damages", "著作権法 114条", jp("345AC0000000048")),
  ],
  KR: [
    a("intimate", "성폭력처벌법 제14조", KR_SEXUAL, { years: 7 }),
    a("deepfake", "성폭력처벌법 제14조의2", KR_SEXUAL, { years: 7 }),
    a("threatPublish", "성폭력처벌법 제14조의3", KR_SEXUAL),
    a("blackmail", "형법 제350조", kr("형법"), { years: 10 }),
    a("threats", "형법 제283조", kr("형법"), { years: 3 }),
    a("stalking", "스토킹처벌법 제18조", kr("스토킹범죄의처벌등에관한법률")),
    a("piracy", "저작권법 제136조", kr("저작권법"), { years: 5 }),
  ],
  TW: [
    a("intimate", "刑法 第319條之3", tw("C0000001"), { years: 5 }),
    a("deepfake", "刑法 第319條之4", tw("C0000001")),
    a("blackmail", "刑法 第346條", tw("C0000001")),
    a("threats", "刑法 第305條", tw("C0000001"), { years: 2 }),
    a("stalking", "跟蹤騷擾防制法 第18條", tw("D0080211")),
    a("damages", "著作權法 第88條", tw("J0070017")),
  ],
  HK: [
    a("intimate", "Crimes Ordinance (Cap. 200), s. 159AAE", hk("200"), { years: 5 }),
    a("threatPublish", "Crimes Ordinance (Cap. 200), s. 159AAE", hk("200"), { years: 5 }),
    a("doxing", "Personal Data (Privacy) Ordinance (Cap. 486), s. 64", hk("486"), { years: 5 }),
    a("blackmail", "Theft Ordinance (Cap. 210), s. 23", hk("210"), { years: 14 }),
    a("piracy", "Copyright Ordinance (Cap. 528), s. 118", hk("528")),
  ],
  SG: [
    a("intimate", "Penal Code 1871, s. 377BE", sg("PC1871"), { years: 5 }),
    a("threatPublish", "Penal Code 1871, s. 377BE", sg("PC1871"), { years: 5 }),
    a("blackmail", "Penal Code 1871, s. 383, 384", sg("PC1871"), { years: 7 }),
    a("stalking", "Protection from Harassment Act 2014, s. 7", sg("PHA2014"), { years: 1 }),
    a("damages", "Copyright Act 2021", sg("CA2021")),
  ],
  IN: [
    a("intimate", "Information Technology Act 2000, s. 66E", IN_IT, { years: 3 }),
    a("remove", "IT Rules 2021, r. 3(2)(b)", "https://www.amsshardul.com/wp-content/uploads/2026/02/Legislative-Update-IT-Rules-Amendment.pdf", { hours: 2 }),
    a("blackmail", "Bharatiya Nyaya Sanhita 2023, s. 308", IN_PENAL, { years: 7 }),
    a("threats", "Bharatiya Nyaya Sanhita 2023, s. 351", IN_PENAL, { years: 2 }),
    a("piracy", "Copyright Act 1957, s. 63", "https://copyright.gov.in/Copyright_Act_1957/chapter_xiii.html", { years: 3 }),
  ],
  PH: [
    a("intimate", "RA 9995, s. 4, 5", ph("ra2010/ra_9995_2010"), { years: 7 }),
    a("blackmail", "Revised Penal Code, art. 356", PH_PENAL),
    a("threats", "Revised Penal Code, art. 282", PH_PENAL),
    a("stalking", "RA 11313, s. 12, 14", ph("ra2019/ra_11313_2019")),
    a("piracy", "RA 8293, s. 217", ph("ra1997/ra_8293_1997"), { years: 9 }),
    a("damages", "RA 8293, s. 216", ph("ra1997/ra_8293_1997")),
    a("erase", "RA 10173, s. 16", ph("ra2012/ra_10173_2012")),
  ],
  TH: [
    a("blackmail", "Criminal Code, s. 337, 338", TH_PENAL, { years: 10 }),
    a("threats", "Criminal Code, s. 392", TH_PENAL),
    a("piracy", "Copyright Act B.E. 2537, s. 69", "https://www.wipo.int/wipolex/en/text/129762", { years: 4 }),
  ],
  VN: [
    a("blackmail", "Bộ luật Hình sự, Điều 170", VN_PENAL, { years: 5 }),
    a("threats", "Bộ luật Hình sự, Điều 133", VN_PENAL, { years: 3 }),
    a("piracy", "Bộ luật Hình sự, Điều 225", VN_PENAL, { years: 3 }),
  ],
  NZ: [
    a("intimate", "Harmful Digital Communications Act 2015, s. 22A", nz("2015/0063"), { years: 2 }),
    a("blackmail", "Crimes Act 1961, s. 237, 238", nz("1961/0043"), { years: 14 }),
    a("stalking", "Crimes Act 1961, s. 216Q", nz("1961/0043"), { years: 5 }),
    a("piracy", "Copyright Act 1994, s. 131", nz("1994/0143")),
  ],
  ZA: [
    a("intimate", "Cybercrimes Act 19 of 2020, s. 16", ZA_CYBER, { years: 3 }),
    a("deepfake", "Cybercrimes Act 19 of 2020, s. 16", ZA_CYBER, { years: 3 }),
    a("blackmail", "Cybercrimes Act 19 of 2020, s. 10", ZA_CYBER),
    a("threats", "Cybercrimes Act 19 of 2020, s. 14, 15", ZA_CYBER, { years: 3 }),
    a("stalking", "Protection from Harassment Act 17 of 2011", "https://www.justice.gov.za/legislation/acts/2011-017.pdf"),
    a("piracy", "Copyright Act 98 of 1978, s. 27", ZA_COPYRIGHT),
    a("damages", "Copyright Act 98 of 1978, s. 24", ZA_COPYRIGHT),
    a("erase", "Protection of Personal Information Act 4 of 2013, s. 24", "https://popia.co.za/section-24-correction-of-personal-information/"),
  ],

  // Латинская Америка
  PE: [
    a("intimate", "Código Penal, art. 154-B", PE_INTIMATE, { years: 6 }),
    a("deepfake", "Código Penal, art. 154-B", PE_INTIMATE, { years: 6 }),
    a("threatPublish", "Código Penal, art. 176-C", PE_STALKING, { years: 5 }),
    a("blackmail", "Código Penal, art. 200", PE_PENAL, { years: 15 }),
    a("stalking", "Código Penal, art. 151-A", PE_STALKING, { years: 4 }),
    a("piracy", "Código Penal, art. 217", PE_PENAL, { years: 6 }),
  ],
  UY: [
    a("intimate", "Ley 19.580, art. 92", uy("leyes/19580-2017"), { years: 2 }),
    a("removeBr", "Ley 19.580, art. 92", uy("leyes/19580-2017")),
    a("blackmail", "Código Penal, art. 345", UY_PENAL, { years: 10 }),
    a("stalking", "Código Penal, art. 288 bis", UY_PENAL, { years: 3 }),
    a("threats", "Código Penal, art. 290", UY_PENAL),
    a("piracy", "Ley 9.739, art. 46", uy("leyes/9739-1937"), { years: 3 }),
    a("image", "Ley 9.739, art. 21", uy("leyes/9739-1937")),
    a("damages", "Ley 9.739, art. 51", uy("leyes/9739-1937")),
    a("erase", "Ley 18.331, art. 14, 15", uy("leyes/18331-2008")),
  ],
  PY: [
    a("private", "Código Penal, art. 143, 144", PY_PENAL),
    a("blackmail", "Código Penal, art. 185", PY_PENAL, { years: 5 }),
    a("threats", "Código Penal, art. 122", PY_PENAL, { years: 1 }),
    a("piracy", "Código Penal, art. 184a", "https://www.pj.gov.py/images/contenido/ddpi/leyes/ley-3440-2008-que-modifica-el-codigo-penal.pdf", { years: 8 }),
  ],
  BO: [
    a("blackmail", "Código Penal, art. 333", BO_PENAL, { years: 3 }),
    a("threats", "Código Penal, art. 293", BO_PENAL),
    a("piracy", "Código Penal, art. 362", BO_PENAL),
  ],
  EC: [
    a("intimate", "COIP, art. 178", EC_PENAL, { years: 3 }),
    a("blackmail", "COIP, art. 185", EC_PENAL, { years: 7 }),
    a("threats", "COIP, art. 154", EC_PENAL, { years: 3 }),
    a("damages", "Código Orgánico de la Economía Social de los Conocimientos", "https://www.wipo.int/wipolex/es/legislation/details/16990"),
  ],
  VE: [
    a("private", "Ley Especial contra los Delitos Informáticos, art. 20–22", "https://www.wipo.int/wipolex/edocs/lexdocs/laws/es/ve/ve041es.pdf", { years: 6 }),
    a("blackmail", "Código Penal, art. 459", VE_PENAL, { years: 8 }),
    a("threats", "Código Penal, art. 175", VE_PENAL),
    a("damages", "Ley sobre el Derecho de Autor", "https://www.wipo.int/wipolex/es/text/130136"),
  ],
  PA: [
    a("intimate", "Código Penal, art. 166-A (Ley 478 de 2025)", "https://www.gacetaoficial.gob.pa/pdfTemp/30337/GacetaNo_30337_20250805.pdf", { years: 6 }),
    a("blackmail", "Código Penal, art. 151", PA_PENAL, { years: 10 }),
    a("piracy", "Código Penal, art. 262", PA_PENAL, { years: 3 }),
  ],
  CR: [
    a("private", "Código Penal, art. 196 bis", CR_PENAL, { years: 6 }),
    a("blackmail", "Código Penal, art. 214", CR_PENAL, { years: 8 }),
    a("piracy", "Ley 8039, art. 51", "https://www.wipo.int/wipolex/en/text/385576"),
  ],
  GT: [
    a("private", "Código Penal, art. 190", gt("190")),
    a("blackmail", "Código Penal, art. 261", gt("261"), { years: 12 }),
    a("threats", "Código Penal, art. 215", gt("215"), { years: 3 }),
    a("piracy", "Código Penal, art. 274", gt("274"), { years: 6 }),
  ],
  SV: [
    a("intimate", "Ley Especial contra los Delitos Informáticos, art. 26", "https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/2010-2019/2016/02/B6B74.PDF"),
    a("blackmail", "Ley Especial contra el Delito de Extorsión, art. 2", "https://www.ecoi.net/en/file/local/1239457/1930_1453811502_56a24b454.pdf"),
    a("damages", "Ley de Propiedad Intelectual", "https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/2020-2029/2024/08/103D5B.PDF"),
  ],
  HN: [
    a("private", "Código Penal, art. 272", HN_PENAL, { years: 3 }),
    a("blackmail", "Código Penal, art. 373", HN_PENAL, { years: 15 }),
    a("piracy", "Código Penal, art. 389, 390", HN_PENAL, { years: 6 }),
  ],
  NI: [
    a("intimate", "Ley 1042, art. 26", NI_CYBER, { years: 8 }),
    a("threatPublish", "Ley 1042, art. 28", NI_CYBER, { years: 4 }),
    a("threats", "Ley 1042, art. 28", NI_CYBER, { years: 3 }),
    a("damages", "Ley 312 de Derechos de Autor y Derechos Conexos", "https://www.wipo.int/wipolex/es/legislation/details/21425"),
  ],
  DO: [
    a("intimate", "Código Penal (Ley 74-25), art. 192", DO_PENAL, { years: 10 }),
    a("deepfake", "Código Penal (Ley 74-25), art. 192", DO_PENAL, { years: 10 }),
    a("blackmail", "Código Penal (Ley 74-25), art. 232, 233", DO_PENAL, { years: 5 }),
    a("piracy", "Ley 65-00, art. 169", "https://www.aduanas.gob.do/media/3yndr4ja/65-00_sobre_derecho_de_autor.pdf", { years: 3 }),
  ],
  CU: [
    a("private", "Código Penal, art. 393", CU_PENAL, { years: 2 }),
    a("blackmail", "Código Penal, art. 419, 420", CU_PENAL, { years: 8 }),
    a("threatPublish", "Código Penal, art. 378", CU_PENAL, { years: 5 }),
    a("damages", "Ley 154/2022 de los Derechos del Autor y del Artista Intérprete", "https://www.wipo.int/wipolex/es/legislation/details/21621"),
  ],
  PR: [
    a("intimate", "Ley 21-2021", "https://bvirtualogp.pr.gov/ogp/Bvirtual/leyesreferencia/PDF/21-2021.pdf", { years: 3 }),
    a("remove", "Take It Down Act, sec. 3", "https://www.congress.gov/119/plaws/publ12/PLAW-119publ12.htm", { hours: 48 }),
    a("blackmail", "18 U.S.C. § 875(d)", usc(18, "875"), { years: 2 }),
    a("stalking", "18 U.S.C. § 2261A(2)", usc(18, "2261A"), { years: 5 }),
    a("piracy", "17 U.S.C. § 506, 18 U.S.C. § 2319", usc(18, "2319"), { years: 5 }),
    a("damages", "17 U.S.C. § 504", usc(17, "504"), { sum: "$750 – $150,000" }),
  ],
} satisfies Record<string, Article[]>;

export type Country = keyof typeof RIGHTS;
export const COUNTRIES = Object.keys(RIGHTS) as Country[];

/** Собственные законы страны, без общих норм ЕС */
export const own = (country: Country): Article[] => RIGHTS[country];

/** Страны Евросоюза: к их законам добавляем общие нормы */
export const MEMBERS: Country[] = ["DE", "FR", "ES", "IT", "NL", "PT", "PL", "AT", "IE", "BE", "LU", "SE", "DK", "FI", "EE", "LV", "LT", "CZ", "SK", "HU", "RO", "BG", "GR", "CY", "MT", "SI", "HR"];

/** Какие права относятся к ситуации. Ключи — slug из lib/cases.ts */
const RECORDS: Right[] = ["intimate", "voyeur", "intimateEu", "piracy", "private", "stolenData", "remove", "removeBr", "notice", "image", "moral", "damages", "identify", "erase"];
const BY_CASE: Record<string, Right[]> = {
  "telegram-leak": RECORDS,
  "stolen-content": RECORDS,
  deepfake: ["deepfake", "intimateEu", "intimate", "remove", "removeBr", "notice", "image", "moral", "erase"],
  blackmail: ["blackmail", "threatPublish", "threats", "stalking", "intimate", "voyeur", "intimateEu", "private", "stolenData", "moral"],
  doxxing: ["doxing", "private", "stolenData", "stalking", "threats", "blackmail", "moral", "image", "notice", "erase"],
  "account-banned": ["reasons", "p2b", "complaint", "fair", "equal", "review", "work"],
};

/** Статьи страны для одной ситуации, по порядку из BY_CASE. Если у страны есть своя норма, общую норму ЕС о том же не повторяем */
export function articles(slug: string, country: Country): Article[] {
  const own: Article[] = RIGHTS[country];
  const all = MEMBERS.includes(country) ? [...own, ...EU.filter(({ right }) => !own.some((o) => o.right === right))] : own;
  return BY_CASE[slug].flatMap((right) => all.filter((x) => x.right === right));
}

/** Страна, которую показываем, пока читатель не выбрал свою */
export const HOME: Record<Locale, Country> = { ru: "RU", en: "US", de: "DE", es: "ES", fr: "FR", it: "IT", nl: "NL", pt: "BR" };

/** Страны, которые видны сразу. Остальные открывает поиск или кнопка «Показать все» */
const WORLD: Country[] = ["US", "GB", "DE", "FR", "ES", "IT", "BR"];
export const NEAR: Record<Locale, Country[]> = {
  ru: ["RU", "UA", "BY", "KZ", "MD", "GE", "AM", "KG", "DE", "EU", "US"],
  en: ["US", "GB", "CA", "AU", "IE", "NZ", "ZA", "IN", "PH", "EU", "DE"],
  es: ["ES", "MX", "AR", "CO", "CL", "PE", "UY", "VE", "EC", "US", "EU"],
  pt: ["BR", "PT", "AR", "UY", "US", "ES", "EU", "GB"],
  de: ["DE", "AT", "CH", "EU", "PL", ...WORLD.filter((c) => c !== "DE" && c !== "BR")],
  fr: ["FR", "BE", "CH", "CA", "LU", "EU", ...WORLD.filter((c) => c !== "FR" && c !== "BR")],
  it: ["IT", "CH", "EU", ...WORLD.filter((c) => c !== "IT")],
  nl: ["NL", "BE", "EU", ...WORLD.filter((c) => c !== "BR")],
};
