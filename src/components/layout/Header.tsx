import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Search, MapPin, Menu, User, PlusCircle, MessageSquare } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuthStore } from '../../store';
import { getSearchSuggestions, SearchSuggestion } from '../../utils/search';
import { mockLocations } from '../../data/mockData';

export const Header = () => {
  const { user } = useAuthStore();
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
    <header className="bg-brand-primary sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo & Mobile Menu */}
        <div className="flex items-center gap-4">
          <button className="lg:hidden text-white hover:bg-white/20 p-2 rounded-md transition">
            <Menu size={24} />
          </button>
          <Link to="/" className="text-white font-black text-2xl tracking-tighter flex items-center">
            Ad Classified
          </Link>
        </div>

        {/* Desktop Search Bar */}
        <form onSubmit={handleSearch} className="hidden lg:flex flex-1 max-w-2xl mx-8 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-slate-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            className="block w-full pl-10 pr-3 py-2 border border-transparent rounded-l-md leading-5 bg-white text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-brand-orange sm:text-sm"
            placeholder="I am looking for..."
          />
          <div className="flex bg-white items-center px-2 border-l border-slate-200">
            <MapPin size={16} className="text-slate-400 mr-1" />
            <select 
              value={locationId}
              onChange={(e) => setLocationId(e.target.value)}
              className="bg-transparent text-sm text-slate-700 focus:outline-none cursor-pointer"
            >
              <option value="Any">All Ghana</option>
              {mockLocations.map(loc => (
                <option key={loc.id} value={loc.id}>{loc.region}, {loc.city}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="bg-brand-orange hover:bg-brand-orange-hover text-white px-6 py-2 rounded-r-md font-medium transition-colors">
            Search
          </button>

          {/* Autocomplete Dropdown */}
          {isFocused && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-md shadow-lg border border-slate-200 overflow-hidden z-50">
              <ul className="py-1 max-h-64 overflow-auto">
                {suggestions.map((suggestion) => (
                  <li key={suggestion.id}>
                    <button
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSuggestionClick(suggestion.text);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center justify-between group"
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

        {/* Right Nav */}
        <div className="flex items-center gap-2 lg:gap-4">
          <Link to="/messages" className="hidden lg:flex items-center gap-1 text-white hover:bg-white/10 px-3 py-2 rounded-md transition-colors">
            <MessageSquare size={20} />
            <span className="text-sm font-medium">Messages</span>
          </Link>
          
          {user ? (
            <Link to="/profile" className="hidden lg:flex items-center gap-2 text-white hover:bg-white/10 px-3 py-2 rounded-md transition-colors">
              <div className="w-8 h-8 rounded-full bg-white/20 overflow-hidden">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  <User size={20} className="m-1.5" />
                )}
              </div>
              <span className="text-sm font-medium truncate max-w-[100px]">{user.name}</span>
            </Link>
          ) : (
            <Link to="/login" className="hidden lg:flex items-center gap-1 text-white hover:bg-white/10 px-3 py-2 rounded-md transition-colors">
              <User size={20} />
              <span className="text-sm font-medium">Sign in</span>
            </Link>
          )}

          <Link to="/post-ad">
            <Button variant="secondary" className="shadow-sm font-bold uppercase tracking-wide gap-2 whitespace-nowrap">
              <PlusCircle size={18} />
              <span className="hidden sm:inline">Sell</span>
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};
