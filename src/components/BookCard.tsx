import type { FC } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Star } from "lucide-react";

interface BookCardProps {
  id: string;
  title: string;
  image: string;
  price: number;
  rating?: number;
  category?: string;
}

const BookCard: FC<BookCardProps> = ({ id, title, image, price, rating, category }) => {
  return (
    <Link
      to={`/product/${id}`}
      className="group relative flex flex-col justify-between rounded-2xl border border-indigo-500/15 bg-white/[0.02] p-3.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:bg-indigo-500/[0.04] hover:shadow-[0_12px_30px_-10px_rgba(139,92,246,0.25)]"
    >
      <div>
        {/* Crisp White Studio Frame so product cutouts pop without gray mud */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white p-4 mb-3.5 shadow-inner">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-110"
          />

          {category && (
            <span className="absolute top-2.5 left-2.5 rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
              {category}
            </span>
          )}

          <span className="absolute bottom-2.5 right-2.5 flex size-8 items-center justify-center rounded-full bg-indigo-600 text-white opacity-0 shadow-md transition-all duration-200 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0">
            <ShoppingBag size={14} />
          </span>
        </div>

        {/* Title & Rating */}
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-semibold text-sm text-tcolor line-clamp-1 group-hover:text-indigo-400 transition-colors">
            {title}
          </h2>
          {rating && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-400 shrink-0">
              <Star size={12} className="fill-amber-400" />
              {rating.toFixed(1)}
            </span>
          )}
        </div>
      </div>

      {/* Price Row */}
      <div className="mt-3 flex items-center justify-between pt-2.5 border-t border-indigo-500/10">
        <span className="text-base font-bold tracking-tight text-tcolor">
          £{price.toFixed(2)}
        </span>
        <span className="text-xs font-semibold text-indigo-400 group-hover:translate-x-0.5 transition-transform">
          Details →
        </span>
      </div>
    </Link>
  );
};

export default BookCard;

// import type { FC } from "react";
// import { Link } from "react-router-dom";

// interface BookCardProps {
//   id: string;
//   title: string;
//   image: string;
//   price: number;
// }

// const BookCard: FC<BookCardProps> = ({id, title, image, price }) => {
//   return (
//     <>
//       <div className="border-b border-zinc-400/50 p-4 rounded-lg font-sans shadow-xl hover:shadow-sm hover:bg-zinc-200/50">
//         <Link to={`/product/${id}`}>
//           <img 
//             src={image} 
//               alt={title} 
//                 className="w-full h-32 object-cover mb-2"
//           />

//           <h2 className="font-bold font-sans text-tcolor">{title}</h2>
//           <p className="font-semibold text-tmuted font-sans">£{price}</p>
//         </Link>
//       </div>
//     </>
//   );
// };

// export default BookCard;