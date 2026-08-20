import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { MapPin, Search } from 'lucide-react';
import { mockCategories, mockAdverts, mockLocations } from '../data/mockData';
import { CategoryIcon } from '../components/ui/CategoryIcon';
import { AdvertCard } from '../components/ui/AdvertCard';
import { getSearchSuggestions, SearchSuggestion } from '../utils/search';

export const HomePage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [locationId, setLocationId] = useState(searchParams.get('location') || '');
  const [isFocused, setIsFocused] = useState(false);
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
    setLocationId(searchParams.get('location') || '');
  }, [searchParams]);

  useEffect(() => {
    setSuggestions(getSearchSuggestions(searchQuery));
  }, [searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) {
      params.set('q', searchQuery.trim());
    }
    if (locationId && locationId !== 'Any') {
      params.set('location', locationId);
    }
    navigate(`/search?${params.toString()}`);
    setIsFocused(false);
  };

  const handleSuggestionClick = (text: string) => {
    setSearchQuery(text);
    const params = new URLSearchParams();
    params.set('q', text.trim());
    if (locationId && locationId !== 'Any') {
      params.set('location', locationId);
    }
    navigate(`/search?${params.toString()}`);
    setIsFocused(false);
  };

  return (
    <div className="space-y-8">
      {/* Mobile Search Bar - Shows only on mobile since header has desktop search */}
      <form onSubmit={handleSearch} className="lg:hidden flex flex-col gap-2 relative">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-slate-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            className="block w-full pl-10 pr-3 py-3 border border-slate-200 shadow-sm rounded-lg leading-5 bg-white text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-primary sm:text-sm"
            placeholder="I am looking for..."
          />
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MapPin size={18} className="text-slate-400" />
          </div>
          <select 
            value={locationId}
            onChange={(e) => setLocationId(e.target.value)}
            className="block w-full pl-10 pr-3 py-3 border border-slate-200 shadow-sm rounded-lg leading-5 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary sm:text-sm appearance-none"
          >
            <option value="Any">All Ghana</option>
            {mockLocations.map(loc => (
              <option key={loc.id} value={loc.id}>{loc.region}, {loc.city}</option>
            ))}
          </select>
        </div>
        
        {/* Autocomplete Dropdown */}
        {isFocused && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden z-50">
            <ul className="py-1 max-h-64 overflow-auto">
              {suggestions.map((suggestion) => (
                <li key={suggestion.id}>
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleSuggestionClick(suggestion.text);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-slate-50 flex items-center justify-between group border-b border-slate-100 last:border-0"
                  >
                    <span className="text-slate-700 font-medium group-hover:text-brand-primary truncate">{suggestion.text}</span>
                    <span className="text-xs text-slate-400 ml-4 flex-shrink-0 capitalize">{suggestion.type}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </form>

      {/* Categories Grid */}
      <section>
        <h2 className="text-lg font-bold mb-4 px-1 text-slate-800">Categories</h2>
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-4">
          {mockCategories.map((category) => (
            <Link 
              key={category.id} 
              to={`/category/${category.slug}`}
              className="flex flex-col items-center p-3 sm:p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow gap-2 text-center group"
            >
              <div className="w-12 h-12 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-colors">
                <CategoryIcon name={category.icon} size={24} />
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-700 line-clamp-2 leading-tight">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Ads */}
      <section>
        <div className="flex justify-between items-end mb-4 px-1">
          <h2 className="text-lg font-bold text-slate-800">Trending Ads</h2>
          <Link to="/search" className="text-sm font-medium text-brand-primary hover:underline">
            View all
          </Link>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {mockAdverts.map(advert => (
            <AdvertCard key={advert.id} advert={advert} />
          ))}
        </div>
      </section>
    </div>
  );
};
