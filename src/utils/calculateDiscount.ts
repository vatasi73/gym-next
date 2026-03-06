export const calculateDiscountPercent = (
  price: number,
  fullPrice: number,
): number => {
  if (!fullPrice || fullPrice <= 0) return 0;
  return Math.round(((fullPrice - price) / fullPrice) * 100);
};
