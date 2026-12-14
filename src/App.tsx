import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import ProductPage from './components/ProductPage';
import TopSellers from './components/TopSellers';
import PopularBlogs from './components/PopularBlogs';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen flex bg-base text-tcolor">
        {/* Left Navigation & Filters */}
        <Sidebar />

        {/* Center Content Area */}
        <main className="flex-1 min-w-0">
          <Routes>
            <Route path="/" element={<MainContent />} />
            <Route path="/product/:id" element={<ProductPage />} />
          </Routes>
        </main>

        {/* Right Community & Blog Rail */}
        <aside className="hidden lg:flex flex-col gap-6 w-80 shrink-0 p-6 border-l border-zinc-200/70 dark:border-zinc-800/80">
          <div className="sticky top-6 space-y-6">
            <TopSellers />
            <PopularBlogs />
          </div>
        </aside>
      </div>
    </Router>
  );
};

export default App;

// import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
// import Sidebar from './components/Sidebar';
// import MainContent from './components/MainContent';
// import ProductPage from './components/ProductPage';
// import TopSellers from './components/TopSellers';
// import PopularBlogs from './components/PopularBlogs';

// const App = () => {
//   return (
//     <>
//       <Router>
//         <div className='flex h-screen'>
//           <Sidebar />

//           <div className='rounded w-full flex justify-center flex-wrap'>
//             <Routes>
//               <Route path='/' element={<MainContent />}/>
//               <Route path='/product/:id' element={<ProductPage />}/>
//             </Routes>

//             <div>
//               <TopSellers />
//               <PopularBlogs />
//             </div>
//           </div>
//         </div>
//       </Router>
//     </>
//   );
// };

// export default App;