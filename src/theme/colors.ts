export const getCssColor = (variableName: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(variableName).trim();

export const getCssNumberTuple = (variableName: string): [number, number, number] => {
  const values = getCssColor(variableName).split(",").map(Number);
  return [values[0] ?? 0, values[1] ?? 0, values[2] ?? 0];
};
