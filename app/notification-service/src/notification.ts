import { OrderCreatedEvent } from "./types";

export function buildNotification(event: OrderCreatedEvent): string {
  const total = "$" + event.total.toFixed(2);
  const lines = [
    "New order notification:",
    "  Order ID : " + event.order_id,
    "  User ID  : " + event.user_id,
    "  Total    : " + total,
    "  Items:",
  ];
  for (const item of event.items) {
    lines.push("    - " + item.product_name + " x " + item.quantity);
  }
  return lines.join("\n");
}
