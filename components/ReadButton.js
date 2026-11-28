'use client';

import { useState } from 'react';

export default function ReadButton({ initialRead = false }) {
  const [isRead, setIsRead] = useState(initialRead);

  return (
    <button
      className={isRead ? 'read-btn done' : 'read-btn'}
      onClick={() => setIsRead(!isRead)}
    >
      {isRead ? '✅ 다 읽음' : '📖 읽는 중'}
    </button>
  );
}
