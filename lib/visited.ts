/** Страницы сайта, открытые в этой вкладке без перезагрузки. Живёт только в памяти: на устройстве ничего не остаётся */
export const visited = new Set<string>();

type Nav = { canGoBack: boolean };

/** Есть ли куда вернуться внутри сайта */
export const canReturn = () =>
  (window as unknown as { navigation?: Nav }).navigation?.canGoBack ?? visited.size > 1;
