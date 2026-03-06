const DESCRIPTION_SHORT_MAP: [string, string][] = [
  [
    "Для тех, кто хочет всегда быть в форме и поддерживать здоровье",
    "Всегда быть в форме",
  ],
  ["Чтобы получить первые результаты", "Получить первые результаты"],
  ["Привести тело в порядок", "Привести тело в порядок"],
  ["Чтобы просто начать", "Чтобы просто начать"],
];

export function getShortDescription(fullText: string): string {
  let result = fullText.trim();
  for (const [longPhrase, shortPhrase] of DESCRIPTION_SHORT_MAP) {
    result = result.replace(longPhrase, shortPhrase);
  }
  return result;
}
