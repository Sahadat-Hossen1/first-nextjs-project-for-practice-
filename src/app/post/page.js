import Link from "next/link";

export default async function posts() {
    const res=await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
    const data= await res.json()
    console.log(data)

    return (
        // <div>
        //     {
        //         data.map((post)=>(
        //             <ul key={post.id}>
        //                 <li>
        //                     <Link href={`/post/${post.id}`}>
        //                     {post?.title}
        //                     </Link>
        //                 </li>
        //             </ul>
        //         ))
        //     }
        // </div>
        <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Latest Posts
        </h1>

        <div className="grid gap-6">
          {data.map((post) => (
            <div
              key={post.id}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
            >
              <h2 className="text-xl font-semibold mb-3 text-gray-800">
                {post.title}
              </h2>

              <Link
                href={`/post/${post.id}`}
                className="inline-block mt-2 text-blue-600 font-medium hover:underline"
              >
                Read More →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
    );
}