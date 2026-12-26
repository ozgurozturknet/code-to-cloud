import unittest

from pydantic import ValidationError

from schemas import OrderCreate, OrderItemIn


class TestOrderCreate(unittest.TestCase):
    def test_valid_order(self):
        order = OrderCreate(
            items=[OrderItemIn(product_id="p1", product_name="Keyboard", price=129.99, quantity=1)]
        )
        self.assertEqual(len(order.items), 1)
        self.assertEqual(order.items[0].product_name, "Keyboard")

    def test_missing_product_id_rejected(self):
        with self.assertRaises(ValidationError):
            OrderCreate(items=[{"product_name": "Keyboard", "price": 129.99, "quantity": 1}])


if __name__ == "__main__":
    unittest.main()
