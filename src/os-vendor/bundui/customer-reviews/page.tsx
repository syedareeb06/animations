import { ReviewCard } from "./review-card";
import { reviews } from "./data";

export default function CustomerReviews() {
  const averageRating = (
    reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length
  ).toFixed(1);

  const totalReviews = reviews.length;

  return (
    <section className="py-10 lg:py-20">
      <div className="mx-auto max-w-3xl px-4">
        <header className="mb-6 flex flex-col justify-between border-b pb-4 lg:mb-10 lg:flex-row lg:pb-6">
          <h1 className="text-foreground font-heading text-xl md:text-2xl">Customer Reviews</h1>
          <div className="text-muted-foreground flex items-center gap-2 lg:items-end lg:justify-center">
            <div className="flex items-center gap-2 lg:items-end">
              <span className="text-lg font-bold text-amber-500 md:text-2xl">{averageRating}</span>
              <span className="text-sm">out of 5</span>
            </div>
            <span>•</span>
            <span className="text-sm">based on {totalReviews} reviews</span>
          </div>
        </header>

        <div className="grid gap-6 divide-y lg:grid-cols-1 lg:gap-10 [&>div]:pb-6 lg:[&>div]:pb-10">
          {reviews.map((review, i) => (
            <ReviewCard key={i} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
