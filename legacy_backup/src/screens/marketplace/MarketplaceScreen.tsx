import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Search, SlidersHorizontal, ShoppingCart, Heart, Plus, MapPin } from 'lucide-react';
import { BottomNav } from '../../components/Navigation/BottomNav';

export const MarketplaceScreen: React.FC = () => {
  const { navigateTo, produceListings, cartCount, addToCart, setActiveProduceId } = useAppState();
  const [selectedCategory, setSelectedCategory] = useState<string>('All Items');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>(['prod-2']);

  const categories = ['All Items', 'Vegetables', 'Grains', 'Coffee & Tea', 'Fruits'];

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((f) => f !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const handleOpenDetail = (id: string) => {
    setActiveProduceId(id);
    navigateTo('produce_detail');
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart();
  };

  const filteredProduce = produceListings.filter((item) => {
    const matchCat =
      selectedCategory === 'All Items' ||
      item.category === selectedCategory ||
      (selectedCategory === 'Grains' && item.crop === 'Maize');
    const matchSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.crop.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-full bg-[#f8faf9] pb-24 text-slate-900">
      {/* Top App Bar */}
      <div className="px-5 pt-4 pb-3 flex items-center justify-between sticky top-0 bg-[#f8faf9]/90 backdrop-blur-md z-20">
        <h1 className="text-2xl font-black text-[#134e36] tracking-tight">
          Marketplace
        </h1>

        <div className="flex items-center gap-3">
          {/* Cart Icon with Badge */}
          <button
            onClick={() => alert(`Shopping Cart (${cartCount} items ready for checkout)`)}
            className="relative p-2 text-slate-700 hover:text-slate-900"
          >
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#c2410c] text-white text-[10px] font-black flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Avatar */}
          <button
            onClick={() => navigateTo('profile')}
            className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-emerald-600/30"
          >
            <img
              src="/assets/buyer_avatar.png"
              alt="Buyer Avatar"
              className="w-full h-full object-cover"
            />
          </button>
        </div>
      </div>

      <div className="px-5 space-y-4">
        {/* Search & Filter Bar */}
        <div className="flex items-center gap-2.5">
          <div className="flex-1 bg-slate-100/90 rounded-2xl px-4 py-3 flex items-center gap-2.5 border border-slate-200/50">
            <Search className="w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search maize, coffee, tea..."
              className="w-full bg-transparent text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none"
            />
          </div>

          <button
            onClick={() => alert('Filter by: County, Price range, Minimum order')}
            className="w-12 h-12 rounded-2xl bg-slate-100/90 border border-slate-200/50 flex items-center justify-center text-slate-700 hover:bg-slate-200/60 active:scale-95 transition-all"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#134e36] text-white shadow-sm'
                    : 'bg-white border border-slate-200/80 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Hero Card: DIRECT FROM FARM */}
        <div
          onClick={() => handleOpenDetail('prod-1')}
          className="relative rounded-3xl overflow-hidden shadow-sm h-48 cursor-pointer group transition-all"
        >
          <img
            src="/assets/hero_maize.png"
            alt="Premium Grade Maize"
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          <div className="absolute inset-0 p-5 flex flex-col justify-between text-white">
            <div>
              <span className="bg-[#c2410c] text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                DIRECT FROM FARM
              </span>
              <h2 className="text-xl font-black mt-2 leading-tight">
                Premium Grade Maize
              </h2>
              <p className="text-xs text-slate-200 mt-0.5">
                Bulk orders starting from 90kg
              </p>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-white">
                Ksh 4,200
              </span>
              <span className="text-sm font-semibold text-slate-400 line-through">
                Ksh 5,100
              </span>
            </div>
          </div>
        </div>

        {/* Produce Grid */}
        <div className="grid grid-cols-2 gap-3.5 pt-1">
          {filteredProduce.map((prod) => {
            const isFav = favorites.includes(prod.id);
            return (
              <div
                key={prod.id}
                onClick={() => handleOpenDetail(prod.id)}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 flex flex-col justify-between cursor-pointer group hover:border-emerald-200 transition-all active:scale-[0.99]"
              >
                {/* Photo & Fav Button */}
                <div className="relative h-36 bg-slate-100 overflow-hidden">
                  <img
                    src={prod.image}
                    alt={prod.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Favorite Heart Button */}
                  <button
                    onClick={(e) => toggleFavorite(e, prod.id)}
                    className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-700 shadow-sm hover:scale-110 active:scale-95 transition-all"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isFav ? 'fill-red-500 text-red-500' : 'text-slate-600'
                      }`}
                    />
                  </button>
                </div>

                {/* Details */}
                <div className="p-3.5 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900 leading-snug truncate">
                      {prod.title}
                    </h3>
                    <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-1">
                      <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="truncate">{prod.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-1">
                    <div>
                      <span className="font-black text-sm text-[#134e36]">
                        Ksh {prod.price.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-slate-400 font-semibold">
                        /{prod.unit}
                      </span>
                    </div>

                    <button
                      onClick={handleAddToCart}
                      className="w-8 h-8 rounded-xl bg-[#134e36] hover:bg-[#0f3e2b] text-white flex items-center justify-center shadow-sm active:scale-90 transition-all"
                    >
                      <Plus className="w-4 h-4 stroke-[3]" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};
