import { mockCategories, mockAdverts } from '../data/mockData';

export interface SearchSuggestion {
  text: string;
  type: 'category' | 'advert';
  id: string;
}

export const getSearchSuggestions = (query: string): SearchSuggestion[] => {
  if (!query || query.trim().length < 2) return [];
  const normalized = query.toLowerCase().trim();
  
  const suggestions: SearchSuggestion[] = [];

  // Match categories
  const categories = mockCategories.filter(c => c.name.toLowerCase().includes(normalized));
  for (const c of categories.slice(0, 3)) {
    suggestions.push({
      text: c.name,
      type: 'category',
      id: `cat-${c.id}`
    });
  }

  // Match adverts
  const adverts = mockAdverts.filter(a => a.title.toLowerCase().includes(normalized));
  // Deduplicate advert titles to avoid showing the exact same suggestion multiple times
  const uniqueTitles = new Set<string>();
  
  for (const a of adverts) {
    if (!uniqueTitles.has(a.title)) {
      uniqueTitles.add(a.title);
      suggestions.push({
        text: a.title,
        type: 'advert',
        id: `ad-${a.id}`
      });
    }
    if (uniqueTitles.size >= 5) break; // Limit to 5 advert suggestions
  }

  return suggestions;
};
