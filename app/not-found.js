import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>페이지를 찾을 수 없습니다.</h1>
      <p className="empty">
        주소가 잘못되었거나, 책장에서 빠진 책일 수 있어요.
      </p>
      <Link href="/">📚 책장으로 돌아가기</Link>
    </main>
  );
}
