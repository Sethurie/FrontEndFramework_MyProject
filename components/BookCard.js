import Link from "next/link";
import ReadButton from "@/components/ReadButton";
import LikeButton from "@/components/LikeButton";

export default function BookCard({
  id,
  title,
  author,
  rating = 0,
  isRead = false,
  isBest = false,
}) {
  const stars = "★".repeat(rating) + "☆".repeat(5 - rating);

  return (
    <div className="book-card">
      <h3>
        <Link href={`/book/${id}`}>{title}</Link>
        {isBest && <span className="best">BEST</span>}
      </h3>
      <p className="author">{author}</p>
      <p className="stars">{stars}</p>
      <div className="card-actions">
        <ReadButton initialRead={isRead} />
        <LikeButton />
      </div>
    </div>
  );
}
