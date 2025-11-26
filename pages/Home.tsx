import React, { useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const searchQuery = searchParams.get('q')?.toLowerCase() || '';
  const categoryQuery = searchParams.get('category') || '';
  const filterQuery = searchParams.get('filter') || '';

  const filteredProducts = useMemo(() => {
    let products = MOCK_PRODUCTS;

    if (categoryQuery) {
        products = products.filter(p => p.category === categoryQuery);
    }

    if (filterQuery === 'popular') {
        products = products.filter(p => p.isPopular);
    }

    if (filterQuery === 'new') {
        products = products.filter(p => p.isNew);
    }

    if (searchQuery) {
        products = products.filter(product => 
            product.title.toLowerCase().includes(searchQuery) || 
            product.category.toLowerCase().includes(searchQuery) ||
            product.description.toLowerCase().includes(searchQuery)
        );
    }
    
    return products;
  }, [searchQuery, categoryQuery, filterQuery]);

  const newArrivals = useMemo(() => MOCK_PRODUCTS.filter(p => p.isNew), []);
  const popularProducts = useMemo(() => MOCK_PRODUCTS.filter(p => p.isPopular), []);

  const handleCategoryClick = (cat: string) => {
    navigate(`/?category=${encodeURIComponent(cat)}`);
  };

  const isFiltering = searchQuery || categoryQuery || filterQuery;

  return (
    <div className="animate-fade-in space-y-8">
      {/* Hero Banner (Only show if not searching or filtering) */}
      {!isFiltering && (
        <div className="relative w-full h-56 md:h-80 bg-gradient-to-r from-gray-900 to-gray-700 overflow-hidden rounded-sm shadow-md cursor-pointer group" onClick={() => handleCategoryClick('Electronics')}>
            <img 
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                alt="Tech Banner" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-16 text-white max-w-3xl">
                <h1 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">Next Gen Electronics</h1>
                <p className="text-lg md:text-xl mb-6 drop-shadow-md text-gray-200">Experience power like never before with our new collection.</p>
                <div>
                  <button className="bg-[#febd69] text-gray-900 font-bold py-2 px-8 rounded-sm hover:bg-[#f3a847] transition shadow-md">
                      Shop Now
                  </button>
                </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f3f4f6] to-transparent"></div>
        </div>
      )}

      {/* Category Shortcuts */}
      {!isFiltering && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 -mt-16 relative z-20 px-2">
            {[
              { name: 'Electronics', img: MOCK_PRODUCTS.find(p => p.category === 'Electronics')?.image },
              { name: 'Clothing', img: MOCK_PRODUCTS.find(p => p.category === 'Clothing')?.image },
              { name: 'Home & Kitchen', img: MOCK_PRODUCTS.find(p => p.category === 'Home & Kitchen')?.image },
              { name: 'Books', img: MOCK_PRODUCTS.find(p => p.category === 'Books')?.image }
            ].map((cat) => (
                <div 
                    key={cat.name} 
                    onClick={() => handleCategoryClick(cat.name!)}
                    className="bg-white p-4 rounded-sm shadow-md text-center cursor-pointer hover:shadow-xl transition flex flex-col items-center gap-3"
                >
                    <h3 className="font-bold text-xl text-gray-800 self-start">{cat.name}</h3>
                    <div className="w-full h-32 flex items-center justify-center overflow-hidden">
                       {cat.img && (
                           <img 
                             src={cat.img} 
                             alt={cat.name} 
                             className="h-full object-contain"
                             onError={(e) => {
                                (e.target as HTMLImageElement).src = "https://placehold.co/150x150?text=Category";
                             }}
                           />
                       )}
                    </div>
                    <span className="text-sm text-blue-600 self-start hover:underline hover:text-orange-600">See more</span>
                </div>
            ))}
        </div>
      )}

      {/* New Arrivals Section */}
      {!isFiltering && newArrivals.length > 0 && (
        <div className="bg-white p-6 shadow-sm rounded-sm">
           <h2 className="text-xl font-bold mb-4 flex items-center gap-2">New Arrivals <span className="text-xs font-normal text-blue-600 hover:underline cursor-pointer">See more</span></h2>
           <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
              {newArrivals.map(product => (
                 <div key={product.id} className="min-w-[200px] max-w-[200px] flex-shrink-0">
                    <ProductCard product={product} />
                 </div>
              ))}
           </div>
        </div>
      )}

      {/* Popular Products Section */}
      {!isFiltering && popularProducts.length > 0 && (
        <div className="bg-white p-6 shadow-sm rounded-sm">
           <h2 className="text-xl font-bold mb-4 flex items-center gap-2">Popular Items in Ethiopia <span className="text-xs font-normal text-blue-600 hover:underline cursor-pointer">See more</span></h2>
           <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
              {popularProducts.map(product => (
                 <div key={product.id} className="min-w-[200px] max-w-[200px] flex-shrink-0">
                    <ProductCard product={product} />
                 </div>
              ))}
           </div>
        </div>
      )}

      {/* Main Grid / Search Results */}
      <div className="mb-4">
        {isFiltering && (
            <div className="mb-4 flex items-center gap-2 text-sm">
                <span className="font-bold text-gray-700">
                    {filteredProducts.length} results
                </span>
                {categoryQuery && <span>in <span className="font-bold text-orange-600">"{categoryQuery}"</span></span>}
                {filterQuery === 'popular' && <span>in <span className="font-bold text-orange-600">"Best Sellers"</span></span>}
                {filterQuery === 'new' && <span>in <span className="font-bold text-orange-600">"New Releases"</span></span>}
                {searchQuery && <span>for <span className="font-bold text-orange-600">"{searchQuery}"</span></span>}
                <button onClick={() => navigate('/')} className="text-blue-600 hover:underline ml-2">Clear filters</button>
            </div>
        )}

        {(isFiltering || filteredProducts.length > 0) && (
            <h2 className="text-xl font-bold mb-4 px-2">{isFiltering ? 'Results' : 'Recommended for You'}</h2>
        )}
        
        {filteredProducts.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-sm shadow-sm">
                <p className="text-xl text-gray-600 mb-2">No products found matching your criteria.</p>
                <p className="text-gray-500 mb-6">Try checking your spelling or use more general terms.</p>
                <button 
                    onClick={() => navigate('/')}
                    className="bg-[#ffd814] border border-[#fcd200] py-2 px-6 rounded-lg text-sm shadow-sm hover:bg-[#f7ca00]"
                >
                    Browse all products
                </button>
            </div>
        ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default Home;