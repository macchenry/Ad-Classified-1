import { Link } from 'react-router-dom';
import { MapPin, Heart, Video } from 'lucide-react';
import { Advert } from '../../types';
import { useAppStore } from '../../store';
import { cn } from '../../utils/utils';

export const AdvertCard = ({ advert }: { advert: Advert }) => {
  const { savedAdverts, toggleSavedAdvert } = useAppStore();
  const isSaved = savedAdverts.includes(advert.id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-GH', { style: 'currency', currency: 'GHS' }).format(price);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition flex flex-col group relative">
      <button 
        onClick={(e) => {
          e.preventDefault();
          toggleSavedAdvert(advert.id);
        }}
        className="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-white/80 hover:bg-white text-slate-400 hover:text-red-500 shadow-sm transition"
      >
        <Heart size={18} className={cn(isSaved && "fill-red-500 text-red-500")} />
      </button>

      <Link to={`/ad/${advert.id}`} className="block relative aspect-square overflow-hidden bg-slate-100">
        <img 
          src={advert.images[0]} 
          alt={advert.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {advert.videoUrl && (
          <div className="absolute top-2 left-2 z-10 p-1.5 rounded-full bg-black/50 text-white shadow-sm backdrop-blur-sm">
            <Video size={16} />
          </div>
        )}
        {advert.isPromoted && (
          <div className="absolute bottom-2 left-2 bg-brand-orange text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
            Promoted
          </div>
        )}
      </Link>
      
      <div className="p-3 flex flex-col flex-1">
        <Link to={`/ad/${advert.id}`} className="flex-1">
          <h3 className="text-sm font-medium text-slate-800 line-clamp-2 leading-tight mb-1 group-hover:text-brand-primary transition-colors">
            {advert.title}
          </h3>
          <div className="flex items-baseline gap-2">
            <p className="text-brand-primary font-bold text-lg">
              {formatPrice(advert.price)}
            </p>
            {advert.isNegotiable && (
              <span className="text-[10px] text-slate-500 font-medium">Negotiable</span>
            )}
          </div>
        </Link>
        
        <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center truncate max-w-[70%]">
            <MapPin size={12} className="mr-1 flex-shrink-0" />
            <span className="truncate">{advert.location.region}, {advert.location.city}</span>
          </div>
          <span className="flex-shrink-0">
            {advert.condition === 'Brand New' ? 'New' : 'Used'}
          </span>
        </div>
      </div>
    </div>
  );
};
