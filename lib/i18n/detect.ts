import { FROM_KEY, LANG_KEY, locales, type Locale } from "./locales";

// Сервера у сайта нет, поэтому язык выбирает сам браузер. IP-адрес никуда не отправляем:
// страну подсказывает часовой пояс устройства.
// Порядок: свой выбор человека → языки браузера → страна → английский.
const ZONES: Partial<Record<Locale, string>> = {
  es: "Europe/Madrid Africa/Ceuta Atlantic/Canary America/Mexico_City America/Cancun America/Merida America/Monterrey America/Matamoros America/Chihuahua America/Ciudad_Juarez America/Ojinaga America/Mazatlan America/Bahia_Banderas America/Hermosillo America/Tijuana America/Guatemala America/El_Salvador America/Tegucigalpa America/Managua America/Costa_Rica America/Panama America/Havana America/Santo_Domingo America/Puerto_Rico America/Bogota America/Caracas America/Guayaquil Pacific/Galapagos America/Lima America/La_Paz America/Asuncion America/Montevideo America/Santiago America/Punta_Arenas America/Coyhaique Pacific/Easter America/Buenos_Aires America/Cordoba America/Mendoza America/Catamarca America/Jujuy Africa/Malabo",
  pt: "Europe/Lisbon Atlantic/Madeira Atlantic/Azores America/Sao_Paulo America/Bahia America/Fortaleza America/Recife America/Maceio America/Belem America/Santarem America/Araguaina America/Manaus America/Cuiaba America/Campo_Grande America/Porto_Velho America/Boa_Vista America/Rio_Branco America/Eirunepe America/Noronha Africa/Luanda Africa/Maputo Africa/Bissau Africa/Sao_Tome Atlantic/Cape_Verde",
  fr: "Europe/Paris Europe/Monaco Europe/Luxembourg America/Martinique America/Guadeloupe America/Cayenne America/Miquelon Indian/Reunion Indian/Mayotte Pacific/Tahiti Pacific/Noumea Africa/Dakar Africa/Abidjan Africa/Bamako Africa/Ouagadougou Africa/Niamey Africa/Lome Africa/Porto-Novo Africa/Conakry Africa/Libreville Africa/Brazzaville Africa/Kinshasa Africa/Douala Africa/Algiers Africa/Tunis Africa/Casablanca",
  de: "Europe/Berlin Europe/Busingen Europe/Vienna Europe/Zurich Europe/Vaduz",
  it: "Europe/Rome Europe/San_Marino Europe/Vatican",
  nl: "Europe/Amsterdam Europe/Brussels America/Paramaribo America/Curacao America/Aruba",
  ru: "Europe/Moscow Europe/Kaliningrad Europe/Samara Europe/Saratov Europe/Ulyanovsk Europe/Volgograd Europe/Astrakhan Europe/Kirov Europe/Minsk Asia/Yekaterinburg Asia/Omsk Asia/Novosibirsk Asia/Barnaul Asia/Tomsk Asia/Novokuznetsk Asia/Krasnoyarsk Asia/Irkutsk Asia/Chita Asia/Yakutsk Asia/Khandyga Asia/Vladivostok Asia/Ust-Nera Asia/Magadan Asia/Sakhalin Asia/Srednekolymsk Asia/Kamchatka Asia/Anadyr Asia/Almaty Asia/Qyzylorda Asia/Qostanay Asia/Aqtobe Asia/Aqtau Asia/Atyrau Asia/Oral Asia/Bishkek Asia/Tashkent Asia/Samarkand Asia/Dushanbe Asia/Ashgabat",
};

const PICK = `
var all=${JSON.stringify(locales)},zones=${JSON.stringify(ZONES)};
function pick(){
  try{var own=localStorage.getItem(${JSON.stringify(LANG_KEY)});if(all.includes(own))return own}catch(e){}
  for(var tag of navigator.languages||[navigator.language]){
    var code=String(tag).split("-")[0].toLowerCase();
    if(all.includes(code))return code;
  }
  var zone=Intl.DateTimeFormat().resolvedOptions().timeZone||"";
  if(zone.startsWith("America/Argentina/"))return"es";
  for(var l in zones)if(zones[l].split(" ").includes(zone))return l;
  return"en";
}`;

/** Адреса без языка, «/» и «/apply/»: сразу уводят на ту же страницу на нужном языке, сохраняя метки и якорь */
export const REDIRECT = `(function(){${PICK}
document.documentElement.style.visibility="hidden";
try{if(document.referrer)sessionStorage.setItem(${JSON.stringify(FROM_KEY)},new URL(document.referrer).origin+"/")}catch(e){}
location.replace("/"+pick()+location.pathname+location.search+location.hash);
})()`;

/** Страница 404: язык берём из адреса, а старые адреса без языка переводим на новые */
export const LOST = `(function(){${PICK}
var parts=location.pathname.split("/").filter(Boolean);
var lang=all.includes(parts[0])?parts[0]:pick();
var moved={manifest:"manifest",zashchita:"protection"}[parts[0]];
if(moved&&parts.length===1){location.replace("/"+lang+"/"+moved+"/"+location.hash);return}
document.documentElement.dataset.lang=lang;
})()`;
