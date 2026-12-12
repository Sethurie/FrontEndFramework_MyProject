import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import books from "@/data/books";

export default function BookDetailPage({ params }) {
  return (
    <main>
      <Link href="/" className="back">
        책장으로
      </Link>
      <Suspense fallback={<p className="loading">불러오는 중. . .</p>}>
        <BookDetail params={params} />
      </Suspense>
    </main>
  );
}

async function BookDetail({ params }) {
  const { id } = await params;
  const book = books.find((b) => b.id === Number(id));

  if (!book) notFound();

  const stars = "★".repeat(book.rating) + "☆".repeat(5 - book.rating);

  return (
    <article className="detail">
      <div className="detail-emoji">📕</div>
      <h1>
        {book.title}
        {book.isBest && <span className="best">BEST</span>}
      </h1>
      <p className="author">{book.author}</p>
      <p className="stars">{stars}</p>
      <p className="status">{book.isRead ? "✅ 다 읽음" : "📖 읽는 중"}</p>
    </article>
  );
}
