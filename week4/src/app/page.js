'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-100">
      <h1 className="text-5xl font-bold mb-4 text-black">Counter Program</h1>
      <p className="text-4xl font-bold mb-8 text-black">{count}</p>

      <div className="flex space-x-4">
        <button
          onClick={increment}
          className="px-6 py-2 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600 transition-colors"
        >
          Add 1
        </button>
        <button
          onClick={decrement}
          className="px-6 py-2 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600 transition-colors"
        >
          Subtract 1
        </button>
      </div>

      <div className="mt-8">
        <Link href="/events" className="text-blue-600 underline text-lg">
          Go to Events Page
        </Link>
      </div>
    </div>
  );
}