import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { PackageX, Filter, X } from 'lucide-react';
import { mockAdverts, mockCategories, mockLocations } from '../data/mockData';
import { AdvertCard } from '../components/ui/AdvertCard';
import { Button } from '../components/ui/Button';

export const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  
  const query = searchParams.get('q') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const condition = searchParams.get('condition') || '';
  const categoryId = searchParams.get('category') || '';
  const subcategoryId = searchParams.get('subcategory') || '';
  const locationId = searchParams.get('location') || '';

  // Extract selected attributes from URL
  const selectedAttributes: Record<string, string> = {};
  searchParams.forEach((value, key) => {
    if (key.startsWith('attr_')) {
      selectedAttributes[key.replace('attr_', '')] = value;
    }
  });

  const normalizedQuery = query.toLowerCase().trim();

  // Basic mock search matching title, description, or category name + filters
  const filteredAdverts = mockAdverts.filter((advert) => {
    // Keyword match
    let matchesQuery = true;
    if (normalizedQuery) {
      const categoryMatch = mockCategories.find(c => c.id === advert.category)?.name.toLowerCase().includes(normalizedQuery);
      const subcategoryMatch = mockCategories.find(c => c.id === advert.category)?.subcategories?.find(s => s.id === advert.subcategoryId)?.name.toLowerCase().includes(normalizedQuery);
      matchesQuery = (
        advert.title.toLowerCase().includes(normalizedQuery) ||
        advert.description.toLowerCase().includes(normalizedQuery) ||
        !!categoryMatch ||
        !!subcategoryMatch
      );
    }
    
    // Price match
    let matchesPrice = true;
    if (minPrice && advert.price < Number(minPrice)) matchesPrice = false;
    if (maxPrice && advert.price > Number(maxPrice)) matchesPrice = false;

    // Condition match
    let matchesCondition = true;
    if (condition && condition !== 'Any' && advert.condition !== condition) {
      matchesCondition = false;
    }

    // Category match
    let matchesCategory = true;
    if (categoryId && categoryId !== 'Any' && advert.category !== categoryId) {
      matchesCategory = false;
    }

    // Subcategory match
    let matchesSubcategory = true;
    if (subcategoryId && subcategoryId !== 'Any' && advert.subcategoryId !== subcategoryId) {
      matchesSubcategory = false;
    }

    // Location match
    let matchesLocation = true;
    if (locationId && locationId !== 'Any' && advert.location.id !== locationId) {
      matchesLocation = false;
    }

    // Attribute match
    let matchesAttributes = true;
    Object.entries(selectedAttributes).forEach(([key, value]) => {
      if (value && value !== 'Any') {
        if (!advert.attributes || advert.attributes[key] !== value) {
          matchesAttributes = false;
        }
      }
    });

    return matchesQuery && matchesPrice && matchesCondition && matchesCategory && matchesSubcategory && matchesLocation && matchesAttributes;
  });

  const updateFilters = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value && value !== 'Any') {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    const newParams = new URLSearchParams();
    if (query) newParams.set('q', query); // preserve the text query
    setSearchParams(newParams);
  };

  const hasActiveAttributes = Object.values(selectedAttributes).some(val => val && val !== 'Any');
  const hasActiveFilters = !!(minPrice || maxPrice || condition || categoryId || subcategoryId || locationId || hasActiveAttributes);
  
  // Calculate dynamically available attributes based on selected category scope
  const availableAttributes = useMemo(() => {
    // If a category is selected, we pull attributes from all adverts in that category
    // This ensures dropdowns don't shrink as we select specific attributes.
    const adsInScope = categoryId && categoryId !== 'Any'
      ? mockAdverts.filter(a => a.category === categoryId && (subcategoryId && subcategoryId !== 'Any' ? a.subcategoryId === subcategoryId : true))
      : mockAdverts;
      
    const attrs = new Map<string, Set<string>>();
    adsInScope.forEach(ad => {
      if (ad.attributes) {
        Object.entries(ad.attributes).forEach(([key, value]) => {
          if (!attrs.has(key)) attrs.set(key, new Set());
          attrs.get(key)!.add(value);
        });
      }
    });
    
    return Array.from(attrs.entries()).map(([key, valuesSet]) => ({
      key,
      values: Array.from(valuesSet).sort()
    }));
  }, [categoryId, subcategoryId]);

  // Filter Sidebar UI
  const FilterSidebar = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-slate-800 flex items-center gap-2">
          <Filter size={20} />
          Filters
        </h2>
        {hasActiveFilters && (
          <button 
            onClick={clearFilters}
            className="text-sm text-brand-primary font-medium hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide">Category</h3>
        <select 
          value={categoryId || 'Any'}
          onChange={(e) => {
            const newParams = new URLSearchParams(searchParams);
            newParams.set('category', e.target.value);
            newParams.delete('subcategory');
            // Clear all attribute filters
            Array.from(newParams.keys()).forEach(key => {
              if (key.startsWith('attr_')) newParams.delete(key);
            });
            setSearchParams(newParams);
          }}
          className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-brand-primary focus:border-brand-primary block p-2.5"
        >
          <option value="Any">All Categories</option>
          {mockCategories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      {/* Subcategory Filter (Conditional) */}
      {categoryId && categoryId !== 'Any' && mockCategories.find(c => c.id === categoryId)?.subcategories && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide">Subcategory</h3>
          <select 
            value={subcategoryId || 'Any'}
            onChange={(e) => updateFilters('subcategory', e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-brand-primary focus:border-brand-primary block p-2.5"
          >
            <option value="Any">All Subcategories</option>
            {mockCategories.find(c => c.id === categoryId)?.subcategories?.map(sub => (
              <option key={sub.id} value={sub.id}>{sub.name}</option>
            ))}
          </select>
        </div>
      )}

      {/* Location Filter */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide">Location</h3>
        <select 
          value={locationId || 'Any'}
          onChange={(e) => updateFilters('location', e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-brand-primary focus:border-brand-primary block p-2.5"
        >
          <option value="Any">All Locations</option>
          {mockLocations.map(loc => (
            <option key={loc.id} value={loc.id}>{loc.region}, {loc.city}</option>
          ))}
        </select>
      </div>

      {/* Dynamic Attribute Filters */}
      {availableAttributes.map(attr => (
        <div key={attr.key} className="space-y-3">
          <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide">{attr.key}</h3>
          <select
            value={selectedAttributes[attr.key] || 'Any'}
            onChange={(e) => updateFilters(`attr_${attr.key}`, e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-brand-primary focus:border-brand-primary block p-2.5"
          >
            <option value="Any">All {attr.key}</option>
            {attr.values.map(val => (
              <option key={val} value={val}>{val}</option>
            ))}
          </select>
        </div>
      ))}

      {/* Price Filter */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide">Price (GH₵)</h3>
        <div className="flex items-center gap-2">
          <input 
            type="number" 
            placeholder="Min"
            value={minPrice}
            onChange={(e) => updateFilters('minPrice', e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-brand-primary focus:border-brand-primary p-2.5"
          />
          <span className="text-slate-400">-</span>
          <input 
            type="number" 
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => updateFilters('maxPrice', e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-brand-primary focus:border-brand-primary p-2.5"
          />
        </div>
      </div>

      {/* Condition Filter */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide">Condition</h3>
        <div className="flex flex-col gap-2">
          {['Any', 'Brand New', 'Used'].map(opt => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer group">
              <div className="relative flex items-center justify-center">
                <input 
                  type="radio"
                  name="condition"
                  value={opt}
                  checked={(condition || 'Any') === opt}
                  onChange={(e) => updateFilters('condition', e.target.value)}
                  className="w-4 h-4 text-brand-primary border-slate-300 focus:ring-brand-primary"
                />
              </div>
              <span className="text-sm text-slate-700 group-hover:text-slate-900">{opt}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {query ? (
              <>Search results for "<span className="text-brand-primary">{query}</span>"</>
            ) : (
              'All Adverts'
            )}
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            Found {filteredAdverts.length} {filteredAdverts.length === 1 ? 'result' : 'results'}
          </p>
        </div>
        
        {/* Mobile Filter Toggle Button */}
        <Button 
          variant="outline" 
          onClick={() => setShowMobileFilters(true)}
          className="lg:hidden flex items-center justify-center gap-2 w-full sm:w-auto"
        >
          <Filter size={18} />
          Filters {hasActiveFilters && <span className="bg-brand-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center ml-1">!</span>}
        </Button>
      </div>

      <div className="flex gap-6 lg:gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 sticky top-24">
            <FilterSidebar />
          </div>
        </aside>

        {/* Mobile Filter Drawer */}
        {showMobileFilters && (
          <div className="fixed inset-0 z-[60] lg:hidden flex">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black/50 transition-opacity" 
              onClick={() => setShowMobileFilters(false)}
            ></div>
            
            {/* Drawer */}
            <div className="relative ml-auto w-full max-w-xs bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
              <div className="flex items-center justify-between p-4 border-b border-slate-100">
                <h2 className="font-bold text-lg text-slate-900">Filters</h2>
                <button 
                  onClick={() => setShowMobileFilters(false)}
                  className="p-2 text-slate-400 hover:text-slate-600 bg-slate-50 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">
                <FilterSidebar />
              </div>
              <div className="p-4 border-t border-slate-100 bg-slate-50">
                <Button 
                  fullWidth 
                  onClick={() => setShowMobileFilters(false)}
                >
                  Show {filteredAdverts.length} results
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Results Grid */}
        <div className="flex-1 min-w-0">
          {filteredAdverts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
              {filteredAdverts.map((advert) => (
                <AdvertCard key={advert.id} advert={advert} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center flex flex-col items-center">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <PackageX size={32} className="text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">No results found</h3>
              <p className="text-slate-500 max-w-md mb-6">
                We couldn't find any adverts matching your search and filter criteria. Try adjusting your filters or using more general terms.
              </p>
              {hasActiveFilters && (
                <Button variant="outline" onClick={clearFilters}>
                  Clear all filters
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

