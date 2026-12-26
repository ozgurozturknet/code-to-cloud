import unittest

from pydantic import ValidationError

from schemas import ReviewIn


class TestReviewIn(unittest.TestCase):
    def test_valid_review(self):
        review = ReviewIn(rating=5, comment="Great product")
        self.assertEqual(review.rating, 5)

    def test_rating_out_of_range_rejected(self):
        with self.assertRaises(ValidationError):
            ReviewIn(rating=6, comment="bad")
        with self.assertRaises(ValidationError):
            ReviewIn(rating=0, comment="bad")

    def test_empty_comment_rejected(self):
        with self.assertRaises(ValidationError):
            ReviewIn(rating=5, comment="")


if __name__ == "__main__":
    unittest.main()
