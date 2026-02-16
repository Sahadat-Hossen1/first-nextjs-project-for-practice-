// app/products/page.js - প্রোডাক্ট লিস্ট পেজ
import Link from 'next/link';
import Image from 'next/image';

async function getProducts() {
  // ডাটাবেস থেকে প্রোডাক্ট লিস্ট আনছে
  const res = await fetch('http://localhost:3001/products',{
    next:{
      // cache:"no-cache",
      revalidate: 10, // 10 সেকেন্ড পর পর ডাটা রিফ্রেশ হবে
    }
  })
  return res.json();
}


export default async function ProductsPage() {
  const products = await getProducts();
  console.log(products);
  

  return (
    <div className="container">
      <h1 className="text-2xl font-bold mb-6">আমাদের প্রোডাক্টসমূহ</h1>
      
      <div className="grid grid-cols-3 gap-4">
        {products.map((product) => (
          // প্রতিটি প্রোডাক্টের জন্য Link
          <Link 
            key={product.id}
            href={`/products/${product.id}`}
            className="block p-4 border rounded-lg hover:shadow-lg transition"
            // 👆 ইউজার যখন এই লিংকের উপর হভার করবে, Next.js প্রিফেচ শুরু করবে
          >
            <Image 
              src={product.image} 
              alt={product.title}
              width={200}
              height={200}
              className="w-full h-48 object-contain"
            />
            
            <h3 className="font-semibold mt-2 line-clamp-2">
              {product.id}
            </h3>
            <h2 className="font-semibold mt-2 line-clamp-2">
              {product.title}
            </h2>
            
            <p className="text-lg font-bold text-green-600 mt-2">
              ৳{product.price}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}