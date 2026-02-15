import Link from "next/link";

export default async function SinglePostPage({ params }) {
  const { slug } = await params

  console.log(slug);
   const res=await fetch(`https://jsonplaceholder.typicode.com/posts/${slug}`)
   const post=await res.json()
   console.log(post);
   
  
 
  return (
    // <div>
    //   <h1>{post.title}</h1>
    //   <p>{post.body}</p>
    // </div>
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          {post.title}
        </h1>

        <p className="text-gray-600 leading-relaxed text-lg">
          {post.body}
        </p>

        <div className="mt-8">
          <Link
            href="/post"
            className="text-blue-600 font-medium hover:underline"
          >
            ← Back to Posts
          </Link>
        </div>
      </div>
    </div>
  )
}