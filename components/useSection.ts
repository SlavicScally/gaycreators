import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Какой из разделов сейчас читают: последний, чей заголовок поднялся выше середины экрана */
export function useSection(ids: string[]) {
  const [now, setNow] = useState("");
  const pathname = usePathname();
  const key = ids.join();
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      let found = "";
      for (const id of key.split(",")) {
        const el = id && document.getElementById(id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.45) found = id;
      }
      setNow(found);
    };
    const plan = () => { raf ||= requestAnimationFrame(check); };
    plan();
    addEventListener("scroll", plan, { passive: true });
    addEventListener("resize", plan);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", plan);
      removeEventListener("resize", plan);
    };
  }, [key, pathname]);
  return now;
}
