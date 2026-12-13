import { randomUUID } from "node:crypto";

export function createReviewModel(reviewData) {
  const { rating, comment } = reviewData;

  const createdAt = new Date().toISOString();

  return {
    id: randomUUID(),
    rating,
    comment,
    createdAt,
  };
}
