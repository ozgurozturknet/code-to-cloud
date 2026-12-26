export interface PricedItem {
  price: number;
  quantity: number;
}

export function calculateTotal(items: PricedItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
