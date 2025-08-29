export function priceWithDiscount (price: number, discount: number) {
  const priceWithDiscount = price / ((100 - discount) / 100)
  return Number(priceWithDiscount).toFixed(2)
}