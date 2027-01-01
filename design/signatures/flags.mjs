// Флаги для подписей: почта не показывает SVG, поэтому рисунки из components/Flags.tsx сохраняются в PNG
import sharp from "sharp";
const STAR = "M0-1 .225-.309H.951L.363.118.588.809 0 .382-.588.809-.363.118-.951-.309H-.225Z";
const star = (x, y, r) => `<path fill="#fff" d="${STAR}" transform="translate(${x} ${y}) scale(${r})"/>`;
let stars = "";
for (let row = 0; row < 9; row++) for (let i = 0; i < (row % 2 ? 5 : 6); i++) stars += star((row % 2 ? 4.33 : 2.17) + i * 4.33, 2.1 + row * 2.1, 1.1);
const flags = {
  usa: `<path stroke="#b31942" stroke-width="3" d="M0 1.5h57M0 7.5h57M0 13.5h57M0 19.5h57M0 25.5h57M0 31.5h57M0 37.5h57"/><path fill="#0a3161" d="M0 0h26v21H0z"/>${stars}`,
  texas: `<path fill="#bf0d3e" d="M19 19.5h38V39H19z"/><path fill="#00205b" d="M0 0h19v39H0z"/>${star(9.5, 19.5, 7.2)}`,
};
for (const [name, body] of Object.entries(flags)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="228" height="156" viewBox="0 0 57 39"><path fill="#fff" d="M0 0h57v39H0z"/>${body}<path fill="none" stroke="#b9b4c6" stroke-width="1.4" d="M.7.7h55.6v37.6H.7z"/></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`public/mail/${name}.png`);
}
