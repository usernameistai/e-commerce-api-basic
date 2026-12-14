// PopularBlogs.tsx
import { MessageCircle, ThumbsUp } from 'lucide-react';

const PopularBlogs = () => {
  const blogs = [
    {
      title: "This is not just a blog title and I used to write Sherlock Holmes",
      author: "Sir Arthur Conan Doyle",
      likes: 1111111111,
      comments: 2222222,
    },
    {
      title: "Here be Dragons!!",
      author: "Oi",
      likes: 7777777,
      comments: 55555,
    },
    {
      title: "What is going on in my life",
      author: "T'ai",
      likes: 55555,
      comments: 333,
    },
  ];

  return (
    <div className="rounded-2xl border border-indigo-500/15 bg-white/[0.02] backdrop-blur-md p-5">
      <h2 className="text-base font-bold mb-4 text-tcolor">Popular Blogs</h2>
      <ul className="divide-y divide-zinc-200/70 dark:divide-zinc-800">
        {blogs.map((blog, index) => (
          <li key={index} className="py-3.5 first:pt-0 last:pb-0">
            <h3 className="text-sm font-semibold text-tcolor leading-snug mb-1">
              {blog.title}
            </h3>
            <p className="text-xs text-tmuted mb-2.5">By {blog.author}</p>
            <div className="flex items-center gap-4 text-xs text-tmuted">
              <span className="inline-flex items-center gap-1">
                <ThumbsUp size={13} className="text-emerald-500" />
                {blog.likes.toLocaleString()}
              </span>
              <span className="inline-flex items-center gap-1">
                <MessageCircle size={13} className="text-amber-500" />
                {blog.comments.toLocaleString()}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PopularBlogs;


// import { MessageCircle, ThumbsUp } from 'lucide-react';

// const PopularBlogs = () => {
//   const blogs = [
//     {
//       title: "This is not just a blog title and I used to write Sherlock Holmes",
//       author: "Sir Arthur Conan Doyle",
//       likes: 1111111111,
//       comments: 2222222,
//     },
//     {
//       title: "Here be Dragons!!",
//       author: "Oi",
//       likes: 7777777,
//       comments: 55555,
//     },
//     {
//       title: "What is going on in my life",
//       author: "T'ai",
//       likes: 55555,
//       comments: 333,
//     },
//   ];
//   return (
//     <>
//       <div className='bg-gray-100 p-5 w-[23rem] mt-4 border ml-5 bg-inherit rounded'>
//         <h2 className="text-xl font-bold mb-5 text-zinc-800">Popular Blogs</h2>
//         <ul>
//           {blogs.map((blog, index) => (
//             <li key={index} className='mb-4 border-b pb-2 ml-2'>
//               <div className="flex justify-between items-center">
//                 <span className="font-semibold mb-2 text-tmuted">{blog.title}</span>
//               </div>
//               <span className="text-gray-600">Published by {blog.author}</span>
//               <div className="flex items-center mt-2">
//                 <MessageCircle size={16} className='text-yellow-500'/>
//                 <span className="text-gray-500 mr-5 ml-1"> {blog.likes}</span>
//                 <ThumbsUp size={16} className='text-green-500'/>
//                 <span className="text-gray-500 mr-2 ml-2">{blog.comments}</span>
//               </div>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </>
//   );
// };

// export default PopularBlogs;