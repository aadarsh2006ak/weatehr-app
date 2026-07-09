import React from 'react';
import { Star, Trash2, MapPin } from 'lucide-react';

const Favorites = ({ favorites, onSelectCity, onRemoveFavorite }) => {
  if (favorites.length === 0) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 text-center text-white/50 text-sm font-medium mt-6">
        <Star className="mx-auto mb-2 opacity-30 text-amber-400" size={24} />
        No favorite cities saved yet. Click the heart icon on a city's card to save it here!
      </div>
    );
  }

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-8 text-white shadow-2xl transition-all duration-500 hover:shadow-white/5 hover:border-white/30 mt-6 animate-fade-in">
      <h3 className="text-xl font-bold tracking-tight mb-4 flex items-center gap-2">
        <Star className="text-amber-400 fill-amber-400" size={20} />
        <span>Favorite Locations</span>
      </h3>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {favorites.map((city, idx) => (
          <div 
            key={idx}
            className="group flex items-center justify-between pl-3 pr-2 py-2 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-white/15 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
            onClick={() => onSelectCity(city)}
          >
            <span className="flex items-center gap-1.5 font-semibold text-sm truncate mr-2">
              <MapPin size={12} className="text-white/60 group-hover:text-amber-400 transition-colors" />
              {city}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation(); // prevent selecting the city
                onRemoveFavorite(city);
              }}
              className="p-1.5 rounded-lg text-white/40 hover:text-rose-400 hover:bg-white/5 transition-all"
              title="Remove from favorites"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
