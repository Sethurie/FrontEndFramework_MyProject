export const metadata = {
  title: "책장 소개",
};

export default function About() {
  return (
    <main>
      <h1>책장 소개</h1>
      <p>나의 책장은 읽은 책과 읽고 있는 책을 기록하는 개인 책장입니다.</p>
      <h2>장르</h2>

      <ul>
        <li>📖 소설</li>
        <li>✍️ 에세이</li>
        <li>💻 IT</li>
        <li>🌸 시</li>
      </ul>
      <h2>기록 방법</h2>
      <p>책마다 별점(1~5점)과 다 읽었는지 여부를 남깁니다.</p>
    </main>
  );
}
