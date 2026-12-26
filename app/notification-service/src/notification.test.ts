import { test } from "node:test";
import { strict as assert } from "node:assert";
import { buildNotification } from "./notification";

test("buildNotification formats an order", () => {
  const text = buildNotification({
    order_id: "o1",
    user_id: "u1",
    total: 12.5,
    items: [{ product_id: "p1", product_name: "Mechanical Keyboard", quantity: 2 }],
  });
  assert.ok(text.includes("Order ID : o1"));
  assert.ok(text.includes("$12.50"));
  assert.ok(text.includes("- Mechanical Keyboard x 2"));
});
