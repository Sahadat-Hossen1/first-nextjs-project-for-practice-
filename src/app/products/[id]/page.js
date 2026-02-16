// app/products/[id]/page.js - ডাইনামিক প্রোডাক্ট ডিটেলস পেজ
import Image from 'next/image';

async function getProduct(id) {
  debugger
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  return res.json();
}

export default async function ProductDetails({ params }) {
  const { id } = await params; // URL থেকে প্রোডাক্ট আইডি পাচ্ছে  
  const product = await getProduct(id);

  // console.log(await params);
  
  
  return (
    <div className="container my-0 mx-auto ">
      <div className="flex gap-8">
        <div className="w-1/2">
          <Image 
            src={product.image}
            alt={product.title}
            width={400}
            height={400}
            className="w-full h-auto object-contain"
          />
        </div>
        
        <div className="w-1/2">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-gray-600 mt-4">{product.description}</p>
          <p className="text-2xl font-bold text-green-600 mt-6">
            ৳{product.price}
          </p>
          
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-6 hover:bg-blue-700">
            অর্ডার করুন
          </button>
        </div>
      </div>
    </div>
  );
}