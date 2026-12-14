import { useEffect, useState } from 'react';
import { useFilter } from './FilterContext';
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  Menu,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import axios from 'axios';
import BookCard from './BookCard';
import ThemeSwitch from './ThemeSwitch';

const QUICK_CATEGORIES = ['all', 'beauty', 'fragrances', 'furniture', 'groceries'];

const MainContent = () => {
  const {
    searchQuery,
    selectedCategory,
    setSelectedCategory,
    minPrice,
    maxPrice,
    keyword,
    setKeyword,
  } = useFilter();

  const [products, setProducts] = useState<any[]>([]);
  const [filter, setFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const itemsPerPage = 12;

  useEffect(() => {
    setLoading(true);
    let url = `https://dummyjson.com/products?limit=${itemsPerPage}&skip=${
      (currentPage - 1) * itemsPerPage
    }`;

    if (keyword) {
      url = `https://dummyjson.com/products/search?q=${keyword}`;
    }

    axios
      .get(url)
      .then((res) => {
        setProducts(res.data.products);
      })
      .catch((error) => {
        console.error('Error fetching data', error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [currentPage, keyword]);

  const getFilteredProducts = () => {
    let filteredProducts = [...products];

    if (selectedCategory && selectedCategory !== 'all') {
      filteredProducts = filteredProducts.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (minPrice !== undefined) {
      filteredProducts = filteredProducts.filter((product) => product.price >= minPrice);
    }

    if (maxPrice !== undefined) {
      filteredProducts = filteredProducts.filter((product) => product.price <= maxPrice);
    }

    if (searchQuery) {
      filteredProducts = filteredProducts.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    switch (filter) {
      case 'expensive':
        return filteredProducts.sort((x, y) => y.price - x.price);
      case 'cheap':
        return filteredProducts.sort((x, y) => x.price - y.price);
      case 'popular':
        return filteredProducts.sort((x, y) => y.rating - x.rating);
      default:
        return filteredProducts;
    }
  };

  const filteredProducts = getFilteredProducts();

  const totalProducts = 100;
  const totalPages = Math.ceil(totalProducts / itemsPerPage);
  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const getPaginationButtons = () => {
    const buttons: number[] = [];
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    if (currentPage - 2 < 1) {
      endPage = Math.min(totalPages, endPage + (2 - currentPage - 1));
    }
    if (currentPage + 2 > totalPages) {
      startPage = Math.min(1, startPage - (2 - totalPages - currentPage));
    }
    for (let page = startPage; page <= endPage; page++) {
      buttons.push(page);
    }

    return buttons;
  };

  return (
    <section className="flex-1 min-w-0 max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Top Glass Navbar */}
      <nav className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-indigo-500/20 bg-white/[0.02] px-4 py-3 backdrop-blur-md shadow-[0_8px_30px_-12px_rgba(139,92,246,0.15)]">
        <div className="flex items-center gap-3">
          {/* Mobile Brand Title */}
          <h1 className="text-xl font-bold flex items-center tracking-tight lg:hidden">
            <ShoppingCart className="mr-2 text-indigo-400" size={24} />
            <span className="text-indigo-400">e</span>
            <span className="text-indigo-300/60">-</span>
            <span className="text-tcolor">T'ai</span>
            <span className="text-indigo-400 ml-1">Store</span>
          </h1>

          {/* Sort Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/25 bg-indigo-500/[0.06] px-3.5 py-2 text-sm font-medium text-tcolor transition-all hover:border-indigo-500/60 hover:bg-indigo-500/15"
            >
              <SlidersHorizontal size={15} className="text-indigo-400" />
              <span className="capitalize">
                {filter === 'all' ? 'Sort By' : filter}
              </span>
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 z-30 mt-2 w-44 rounded-2xl border border-indigo-500/25 bg-[#0e1024]/95 p-1.5 backdrop-blur-xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)]">
                {(['all', 'cheap', 'expensive', 'popular'] as const).map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setFilter(option);
                      setDropdownOpen(false);
                    }}
                    className={`block w-full text-left px-3 py-2 text-sm rounded-xl capitalize transition-colors ${
                      filter === option
                        ? 'bg-indigo-600 text-white font-semibold shadow-sm shadow-indigo-500/30'
                        : 'text-slate-200 hover:bg-indigo-500/15 hover:text-white'
                    }`}
                  >
                    {option === 'all' ? 'Default' : option}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Active Keyword Chip */}
          {keyword && (
            <button
              onClick={() => setKeyword('')}
              className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/15 px-3 py-1 text-xs font-medium text-indigo-300 hover:bg-indigo-500/25 transition-colors"
            >
              Tag: <span className="capitalize font-semibold">{keyword}</span>
              <X size={13} />
            </button>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            aria-label="Notifications"
            className="relative flex size-10 items-center justify-center rounded-full border border-indigo-500/20 bg-white/[0.02] text-tcolor hover:border-indigo-500/50 hover:bg-indigo-500/10 transition-colors"
          >
            <Bell size={18} />
            <span className="size-2 bg-fuchsia-500 rounded-full absolute top-2.5 right-2.5 ring-2 ring-[#070812]" />
          </button>

          <ThemeSwitch />

          <label
            htmlFor="toggle-sidebar"
            className="cursor-pointer flex size-10 items-center justify-center rounded-full border border-indigo-500/20 bg-white/[0.02] text-tcolor hover:border-indigo-500/50 hover:bg-indigo-500/10 lg:hidden"
          >
            <Menu size={18} />
          </label>
        </div>
      </nav>

      {/* Purple Glass Hero Strip */}
      <div className="relative overflow-hidden rounded-3xl border border-indigo-500/25 bg-gradient-to-r from-indigo-600/20 via-violet-600/10 to-fuchsia-600/15 p-5 sm:p-6 backdrop-blur-md">
        <div className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
              <Sparkles size={12} />
              Curated Marketplace
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-tcolor">
              Explore the e-T'ai Collection
            </h2>
            <p className="text-xs sm:text-sm text-tmuted">
              Showing {filteredProducts.length} items on page {currentPage} of {totalPages}
            </p>
          </div>

          {/* Quick Category Pills */}
          <div className="flex flex-wrap gap-1.5">
            {QUICK_CATEGORIES.map((cat) => {
              const isActive =
                (cat === 'all' && !selectedCategory) || selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat === 'all' ? '' : cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-all border ${
                    isActive
                      ? 'border-indigo-400/60 bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                      : 'border-indigo-500/20 bg-white/[0.03] text-tmuted hover:border-indigo-500/40 hover:text-tcolor'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-indigo-500/15 bg-white/[0.02] p-3.5 space-y-3"
            >
              <div className="aspect-[4/3] w-full rounded-xl bg-indigo-500/10 animate-pulse" />
              <div className="h-4 w-3/4 rounded-lg bg-indigo-500/10 animate-pulse" />
              <div className="h-4 w-1/3 rounded-lg bg-indigo-500/10 animate-pulse" />
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-3xl border border-indigo-500/20 bg-white/[0.02] p-12 text-center backdrop-blur-md">
          <p className="text-base font-semibold text-tcolor mb-1">No matching products</p>
          <p className="text-sm text-tmuted">
            Try clearing your search, price range, or category filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <BookCard
              key={product.id}
              id={product.id}
              title={product.title}
              image={product.thumbnail}
              price={product.price}
              rating={product.rating}
              category={product.category}
            />
          ))}
        </div>
      )}

      {/* Glass Pagination Footer */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 rounded-2xl border border-indigo-500/20 bg-white/[0.02] px-4 py-3 backdrop-blur-md">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/25 bg-indigo-500/[0.06] px-4 py-2 text-sm font-medium text-tcolor transition-all hover:border-indigo-500/50 hover:bg-indigo-500/15 disabled:opacity-35 disabled:pointer-events-none"
        >
          <ChevronLeft size={16} className="text-indigo-400" />
          Previous
        </button>

        <div className="flex flex-wrap items-center gap-1.5">
          {getPaginationButtons().map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`size-9 text-sm font-semibold rounded-xl transition-all ${
                page === currentPage
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30'
                  : 'text-tmuted hover:bg-indigo-500/15 hover:text-tcolor'
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/25 bg-indigo-500/[0.06] px-4 py-2 text-sm font-medium text-tcolor transition-all hover:border-indigo-500/50 hover:bg-indigo-500/15 disabled:opacity-35 disabled:pointer-events-none"
        >
          Next
          <ChevronRight size={16} className="text-indigo-400" />
        </button>
      </div>
    </section>
  );
};

export default MainContent;







// import { useEffect, useState } from 'react';
// import { useFilter } from './FilterContext';
// import { Bell, ChevronLeft, ChevronRight, Menu, ShoppingCart, SlidersHorizontal } from 'lucide-react';
// import axios from 'axios';
// import BookCard from './BookCard';
// import ThemeSwitch from './ThemeSwitch';

// const MainContent = () => {
//   const { searchQuery, selectedCategory, minPrice, maxPrice, keyword } = useFilter();

//   const [products, setProducts] = useState<any[]>([]);
//   const [filter, setFilter] = useState('all');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const itemsPerPage = 12;

//   useEffect(() => {
//     let url = `https://dummyjson.com/products?limit=${itemsPerPage}&skip=${(currentPage - 1) * itemsPerPage}`;

//     if (keyword) {
//       url = `https://dummyjson.com/products/search?q=${keyword}`;
//     }
//     axios
//       .get(url)
//       .then(res => {
//         setProducts(res.data.products);
//       })
//       .catch(error => {
//         console.error("Error fetching data", error);
//       });
//   }, [currentPage, keyword]);

//   const getFilteredProducts = () => {
//     let filteredProducts = [...products];

//     if (selectedCategory) {
//       filteredProducts = filteredProducts.filter(product => product.category === selectedCategory);
//     }

//     if (minPrice !== undefined) {
//       filteredProducts = filteredProducts.filter(product => product.price >= minPrice);
//     }

//     if (maxPrice !== undefined) {
//       filteredProducts = filteredProducts.filter(product => product.price <= maxPrice);
//     }

//     if (searchQuery) {
//       filteredProducts = filteredProducts.filter(
//         product => product.title.toLowerCase().includes(searchQuery.toLowerCase())
//       );
//     }

//     switch (filter) {
//       case "expensive":
//         return filteredProducts.sort((x, y) => y.price - x.price);
//       case "cheap":
//         return filteredProducts.sort((x, y) => x.price - y.price);
//       case "popular":
//         return filteredProducts.sort((x, y) => y.rating - x.rating);
//       default:
//         return filteredProducts;
//     }
//   };

//   const filteredProducts = getFilteredProducts();

//   const totalProducts = 100;
//   const totalPages = Math.ceil(totalProducts / itemsPerPage);
//   const handlePageChange = (page: number) => {
//     if (page > 0 && page <= totalPages) {
//       setCurrentPage(page);
//     }
//   };

//   const getPaginationButtons = () => {
//     const buttons: number[] = [];
//     let startPage = Math.max(1, currentPage - 2);
//     let endPage = Math.min(totalPages, currentPage + 2);

//     if (currentPage - 2 < 1) {
//       endPage = Math.min(totalPages, endPage + (2 - currentPage - 1));
//     }
//     if (currentPage + 2 > totalPages) {
//       startPage = Math.min(1, startPage - (2 - totalPages - currentPage));
//     }
//     for (let page = startPage; page <= endPage; page++) {
//       buttons.push(page);
//     }

//     return buttons;
//   };

//   return (
//     <section className="flex-1 min-w-0 max-w-6xl mx-auto p-4 sm:p-6 bg-inherit">
//       {/* Top Navbar */}
//       <nav className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-zinc-200/80 dark:border-zinc-800">
//         <div className="flex items-center gap-4">
//           <h1 className="text-2xl font-bold flex items-center tracking-tight lg:hidden">
//             <ShoppingCart className="mr-2 text-indigo-500" size={26} />
//             <span className="text-indigo-500">e</span>
//             <span className="text-zinc-400">-</span>
//             <span className="text-tcolor">T'ai</span>
//             <span className="text-indigo-500 ml-1">Store</span>
//           </h1>

//           {/* Sort Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => setDropdownOpen(!dropdownOpen)}
//               className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 text-tcolor hover:border-indigo-500/50 transition-all"
//             >
//               <SlidersHorizontal size={16} className="text-indigo-500" />
//               <span className="capitalize">
//                 {filter === 'all' ? 'Sort By' : filter}
//               </span>
//             </button>

//             {dropdownOpen && (
//               <div className="absolute left-0 z-20 mt-2 w-44 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-1.5 shadow-xl">
//                 {(['all', 'cheap', 'expensive', 'popular'] as const).map((option) => (
//                   <button
//                     key={option}
//                     onClick={() => {
//                       setFilter(option);
//                       setDropdownOpen(false);
//                     }}
//                     className={`block w-full text-left px-3 py-2 text-sm rounded-lg capitalize transition-colors ${
//                       filter === option
//                         ? 'bg-indigo-500 text-white font-medium'
//                         : 'text-tcolor hover:bg-zinc-100 dark:hover:bg-zinc-800'
//                     }`}
//                   >
//                     {option === 'all' ? 'Default' : option}
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Right Controls */}
//         <div className="flex items-center gap-3">
//           <button
//             aria-label="Notifications"
//             className="relative flex size-10 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800 text-tcolor hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
//           >
//             <Bell size={18} />
//             <span className="size-2 bg-red-500 rounded-full absolute top-2.5 right-2.5 ring-2 ring-white dark:ring-zinc-950" />
//           </button>

//           <ThemeSwitch />

//           <label
//             htmlFor="toggle-sidebar"
//             className="cursor-pointer flex size-10 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800 text-tcolor hover:bg-zinc-100 dark:hover:bg-zinc-800 lg:hidden"
//           >
//             <Menu size={18} />
//           </label>
//         </div>
//       </nav>

//       {/* Product Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
//         {filteredProducts.map(product => (
//           <BookCard
//             key={product.id}
//             id={product.id}
//             title={product.title}
//             image={product.thumbnail}
//             price={product.price}
//           />
//         ))}
//       </div>

//       {/* Pagination */}
//       <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-10 pt-6 border-t border-zinc-200/80 dark:border-zinc-800">
//         <button
//           onClick={() => handlePageChange(currentPage - 1)}
//           disabled={currentPage === 1}
//           className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 text-tcolor transition hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:pointer-events-none"
//         >
//           <ChevronLeft size={16} />
//           Previous
//         </button>

//         <div className="flex flex-wrap items-center gap-1.5">
//           {getPaginationButtons().map(page => (
//             <button
//               key={page}
//               onClick={() => handlePageChange(page)}
//               className={`size-9 text-sm font-medium rounded-xl transition-colors ${
//                 page === currentPage
//                   ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-500/30'
//                   : 'text-tmuted hover:bg-zinc-100 dark:hover:bg-zinc-800'
//               }`}
//             >
//               {page}
//             </button>
//           ))}
//         </div>

//         <button
//           onClick={() => handlePageChange(currentPage + 1)}
//           disabled={currentPage === totalPages}
//           className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 text-tcolor transition hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:pointer-events-none"
//         >
//           Next
//           <ChevronRight size={16} />
//         </button>
//       </div>
//     </section>
//   );
// };

// export default MainContent;


// import { useEffect, useState } from 'react';
// import { useFilter } from './FilterContext';
// import { Bell, Menu, ShoppingCart, Tally3 } from 'lucide-react';
// import axios from 'axios';
// import BookCard from './BookCard';
// import ThemeSwitch from './ThemeSwitch';

// const MainContent = () => {
//   const { searchQuery, selectedCategory, minPrice, maxPrice, keyword } = useFilter();

//   const [products, setProducts] = useState<any[]>([]);
//   const [filter, setFilter] = useState('all');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const itemsPerPage = 12;

//   useEffect(() => {
//     let url = `https://dummyjson.com/products?limit=
//     ${itemsPerPage}&skip=${(currentPage - 1) * itemsPerPage}`;

//     if (keyword) {
//       url = `https://dummyjson.com/products/search?q=${keyword}`;
//     };
//     axios
//       .get(url)
//       .then(res => {
//         setProducts(res.data.products);
//       })
//       .catch(error => {
//         console.error("Error fetching data", error);
//       });
//   }, [currentPage, keyword]);

//   const getFilteredProducts = () => {
//     let filteredProducts = products;

//     if (selectedCategory) {
//       filteredProducts.filter(product => product.category === selectedCategory);
//     };

//     if (minPrice !== undefined) {
//       filteredProducts = filteredProducts.filter(product => product.price >= minPrice);
//     };

//     if (maxPrice !== undefined) {
//       filteredProducts = filteredProducts.filter(product => product.price <= maxPrice);
//     };

//     if (searchQuery) {
//       filteredProducts = filteredProducts.filter(
//         product => product.title.toLowerCase().includes(searchQuery.toLowerCase()));
//     };

//     switch(filter) {
//       case "expensive":
//         return filteredProducts.sort((x, y) => y.price - x.price);
//       case "cheap":
//         return filteredProducts.sort((x, y) => x.price - y.price);
//       case "popular":
//         return filteredProducts.sort((x, y) => y.rating - x.rating);
//       default: 
//         return filteredProducts;
//     };
//   };

//   const filteredProducts = getFilteredProducts();

//   const totalProducts = 100;
//   const totalPages = Math.ceil(totalProducts / itemsPerPage);
//   const handlePageChange = (page: number) => {
//     if (page > 0 && page <= totalPages) {
//       setCurrentPage(page);
//     };
//   };

//   const getPaginationButtons = () => {
//     const buttons: number[] = [];
//     let startPage = Math.max(1, currentPage - 2);
//     let endPage = Math.min(totalPages, currentPage + 2);

//     if (currentPage - 2 < 1) {
//       endPage = Math.min(totalPages, endPage + (2 - currentPage - 1));
//     };
//     if (currentPage + 2 > totalPages) {
//       startPage = Math.min(1, startPage - (2 - totalPages - currentPage));
//     };
//     for (let page = startPage; page <= endPage; page++) {
//       buttons.push(page);
//     };

//     return buttons;
//   };

//   return (
//     <>
//       <section 
//         className='xl:w-[55rem] mr-[8rem] lg:w-[55rem] sm:w-[40rem] xs:w-[20rem] 
//         p-5 bg-inherit'
//       >
//         <div className="mb-5">
//           <div className="flex flex-col sm:flex-row justify-between items-center">
//             <div className="relative mb-5 mt-5">

//               <nav className='flex gap-5 justify-between w-[44vw]'>
//                 <div className="flex justify-start">
//                   <h1 className="text-2xl font-bold ml-1 mb-3 flex font-Inter items-center">
//                     <ShoppingCart className="mr-2 mt-0 text-indigo-300" size={30}/>
//                     <span className="text-indigo-500">e</span> 
//                     <span className="text-blue-200">-</span>
//                     <span className="text-tcolor">T'ai</span> 
//                     <span className="text-indigo-500 ml-1">Store </span>
//                   </h1>
//                   <button
//                     onClick={() => setDropdownOpen(!dropdownOpen)}
//                       className="ml-4 mr-36 -mt-1 px-4 rounded-full flex items-center 
//                       bg-indigo-500 text-white shadow-lg overflow-hidden 
//                       transition duration-200 ease-in-out hover:bg-indigo-100 hover:text-zinc-800"
//                   >
//                     <Tally3 className='mr-1'/>
//                     {filter === 'all' 
//                       ? 'Filter' 
//                       : filter.charAt(0).toLowerCase() + filter.slice(1)
//                     }
//                   </button>
//                 </div>
//                 <div className='flex justify-end gap-2'>
//                   <a href="#" className='relative mt-[0.6rem]'>
//                     <Bell />
//                     <span className='block size-2 bg-red-500 rounded-full absolute 
//                     top-0 right-0'></span>
//                   </a>
//                   <ThemeSwitch />
//                   <div 
//                     className='flex items-center bg-secondary justify-center pl-1 pr-3 py-1 
//                     rounded-full hover:text-zinc-500 lg:bg-transparent'>
//                     <label 
//                       htmlFor="toggle-sidebar" 
//                       className='cursor-pointer block ml-2 lg:hidden'
//                     >
//                       <Menu />
//                     </label>
//                   </div>
//                 </div>
//               </nav>
              
//               {dropdownOpen && (
//                 <div className="absolute bg-indigo-500/80 border-gray-300 rounded-lg mt-2 w-full sm:w-40">
//                   <button 
//                     onClick={() => setFilter('cheap')} 
//                       className='block px-4 py-2 w-full text-left rounded-t-lg hover:bg-gray-200'
//                   >
//                     Cheap
//                   </button>
//                   <button 
//                     onClick={() => setFilter('expensive')} 
//                       className='block px-4 py-2 w-full text-left hover:bg-gray-200'
//                   >
//                     Expensive
//                   </button>
//                   <button 
//                     onClick={() => setFilter('popular')} 
//                       className='block px-4 py-2 w-full text-left rounded-b-lg hover:bg-gray-200'
//                   >
//                     Popular
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
//             {/* Bookcard */}
//             {filteredProducts.map(product => (
//               <BookCard 
//                 key={product.id}
//                   id={product.id}
//                     title={product.title}
//                       image={product.thumbnail}
//                         price={product.price}
//               />
//             ))}
//           </div>

//           <div className="flex flex-col sm:flex-row justify-between items-center mt-5">
//             {/* Previous button */}
//             <button 
//               onClick={() => handlePageChange(currentPage - 1)}
//                 disabled={currentPage === 1}
//                   className='px-4 py-2 mx-2 rounded-full text-white 
//                   bg-indigo-500 shadow-lg font-semibold
//                   transition duration-100 ease-in-out hover:bg-indigo-100
//                    hover:text-zinc-800 hover:shadow-none'
//             >
//               Previous
//             </button>
//             {/* 1, 2, 3, 4, 5 ... */}
//             <div className="flex flex-wrap justify-center">
//               {getPaginationButtons().map(page => (
//                 <button 
//                   key={page} 
//                     onClick={() => handlePageChange(page)}
//                       className={`px-4 py-2 mx-1 rounded-full 
//                       ${page === currentPage ? 'bg-indigo-500 text-white' : ''}`}
//                 >
//                   {page}
//                 </button>
//               ))}
//             </div>
//             {/* Next button */}
//             <button 
//               onClick={() => handlePageChange(currentPage + 1)}
//                 disabled={currentPage === totalPages}
//                   className='px-4 py-2 mx-2 rounded-full text-white 
//                   bg-indigo-500 shadow-lg font-semibold
//                   transition duration-100 ease-in-out hover:bg-indigo-100
//                    hover:text-zinc-800 hover:shadow-none'
//             >
//               Next
//             </button>
//           </div>

//         </div>
//       </section>
//     </>
//   );
// };

// export default MainContent;