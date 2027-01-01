import Legal from "@/components/Legal";

/** Меню здесь нет: все разделы открываются кнопкой в шапке */
export default function Footer() {
  return (
    <footer className="footer">
      <Legal />
      <p className="footer__name" aria-hidden="true">Gay Creator Network</p>
    </footer>
  );
}
