// app/components/CategoryNavigation.js
'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function CategoryNavigation() {
  const [popularCategories, setPopularCategories] = useState([]);

  useEffect(() => {
    // জনপ্রিয় ক্যাটাগরি আইডি লোড করা
    fetch('/api/popular-categories')
      .then(res => res.json())
      .then(data => setPopularCategories(data));
  }, []);

  // ইউজার সবসময় যে ক্যাটাগরিতে ক্লিক করে
  const handlePrefetchAll = () => {
    // সব জনপ্রিয় ক্যাটাগরি প্রিফেচ করা
    popularCategories.forEach(cat => {
      router.prefetch(`/category/${cat.id}`);
    });
  };

  return (
    <nav 
      className="flex gap-4 p-4"
      onMouseEnter={handlePrefetchAll} // ইউজার নেভিগেশনে এলেই প্রিফেচ শুরু
    >
      <Link href="/category/electronics">ইলেকট্রনিক্স</Link>
      <Link href="/category/fashion">ফ্যাশন</Link>
      <Link href="/category/books">বই</Link>
      <Link href="/category/sports">স্পোর্টস</Link>
    </nav>
  );
}