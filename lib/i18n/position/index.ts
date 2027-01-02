import type { Locale } from "../locales";
import de from "./de";
import en from "./en";
import es from "./es";
import fr from "./fr";
import it from "./it";
import nl from "./nl";
import pt from "./pt";
import ru, { type PositionText } from "./ru";

export const POSITION_TEXT: Record<Locale, PositionText> = { en, es, fr, de, it, nl, pt, ru };
