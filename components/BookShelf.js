'use client';

import { useState } from 'react';
import BookCard from '@/components/BookCard';

const genres = [
  { key: 'all', label: '전체' },
  { key: 'novel', label: '📖 소설' },
  { key: 'essay', label: '✍️ 에세이' },
  { key: 'it', label: '💻 IT' },
  { key: 'poem', label: '🌸 시' },
];

export default function BookShelf({ books }) {
  const [keyword, setKeyword] = useState('');
  const [genre, setGenre] = useState('all');

  // 파생 데이터: state 2개(keyword, genre)로부터 계산
  const filtered = books
    .filter((book) => genre === 'all' || book.genre === genre)
    .filter((book) => book.title.includes(keyword.trim()));

  return (
    <section>
      <input
        className="search"
        type="text"
        placeholder="책 제목을 입력하세요"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <div className="tabs">
        {genres.map((g) => (
          <button
            key={g.key}
            className={genre === g.key ? 'tab active' : 'tab'}
            onClick={() => setGenre(g.key)}
          >
            {g.label}
          </button>
        ))}
      </div>

      <p>검색 결과 {filtered.length}권</p>

      {filtered.length === 0 ? (
        <p className="empty">조건에 맞는 책이 없습니다.</p>
      ) : (
        <div className="book-grid">
          {filtered.map((book) => (
            <BookCard key={book.id} {...book} />
          ))}
        </div>
      )}
    </section>
  );
}
