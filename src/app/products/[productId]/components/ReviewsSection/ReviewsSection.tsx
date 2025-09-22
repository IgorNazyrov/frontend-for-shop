import { Product } from "@/types/apiTypes";
import { StarRating } from "@/utils/starRating";

export function ReviewsSection ({product}: {product: Product}) {

  return (
    <>
    <section>
      <h3>Product reviews</h3>
      {product.reviews?.map((review, index) => (
        <div key={index}>
          <div>
            <span>{review.reviewerName}</span>
            <span>{review.date}</span>
            <span>{StarRating(review.rating)}</span>
          </div>
          <div>{review.comment}</div>
        </div>
      ))}
    </section>
    <section></section>
    </>
  )
}