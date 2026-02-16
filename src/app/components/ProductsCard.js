// app/components/ProductCard.js
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ProductCard({ product }) {
  const router = useRouter();

  // ম্যানুয়ালি প্রিফেচ করা
  const handleMouseEnter = () => {
    // প্রোডাক্ট আইডি অনুযায়ী প্রিফেচ
    router.prefetch(`/products/${product.id}`);
    console.log(`${product.title} প্রিফেচ করা হয়েছে`);
  };

  // প্রিফেচ ডিজেবল করা
  const handleQuickView = () => {
    // এই লিংক প্রিফেচ হবে না
    window.location.href = `/quick-view/${product.id}`;
  };

  return (
    <div 
      className="border rounded-lg p-4"
      onMouseEnter={handleMouseEnter}
    >
      <h3 className="font-bold">{product.title}</h3>
      
      <Link 
        href={`/products/${product.id}`}
        prefetch={false} // এই লিংকের জন্য প্রিফেচ অফ
      >
        কুইক ভিউ
      </Link>
      
      <Link href={`/products/${product.id}`}>
        বিস্তারিত দেখুন
      </Link>
    </div>
  );
}