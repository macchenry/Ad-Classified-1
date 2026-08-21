import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, MessageSquare, Phone, MapPin, Clock, User as UserIcon, Share2, Package, MessageSquareText, BadgeCheck } from 'lucide-react';
import { mockUsers, mockAdverts, mockReviews } from '../../data/mockData';
import { AdvertCard } from '../../components/ui/AdvertCard';
import { Button } from '../../components/ui/Button';
import { SellerReviews } from '../../components/ui/SellerReviews';
import { cn } from '../../utils/utils';

export const SellerProfilePage = () => {
  const { id } = useParams<{ id: string }>();
  const [showPhone, setShowPhone] = useState(false);
  const [activeTab, setActiveTab] = useState<'adverts' | 'feedback'>('adverts');

  // Find the seller from mock data
  const seller = mockUsers.find((u) => u.id === id);
  
  // Find adverts belonging to this seller
  const sellerAdverts = mockAdverts.filter((ad) => ad.sellerId === id && ad.status === 'active');

  if (!seller) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <UserIcon size={64} className="text-slate-300 mb-4" />
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Seller Not Found</h2>
        <p className="text-slate-500 mb-6">The seller you are looking for does not exist or has been removed.</p>
        <Link to="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    );
  }

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const getMaskedPhone = (phone?: string) => {
    if (!phone) return 'No phone number';
    if (showPhone) return phone;
    return phone.substring(0, 4) + ' ••• ••••';
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 max-w-6xl mx-auto">
      {/* Sidebar: Seller Info */}
      <div className="w-full md:w-80 flex-shrink-0">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-20">
          
          <div className="p-6 text-center border-b border-slate-100 relative">
            <button className="absolute top-4 right-4 text-slate-400 hover:text-brand-primary transition-colors">
              <Share2 size={20} />
            </button>
            <div className="w-24 h-24 rounded-full bg-slate-100 overflow-hidden border-4 border-white shadow-sm mx-auto mb-3">
              {seller.avatar ? (
                <img src={seller.avatar} alt={seller.name} className="w-full h-full object-cover" />
              ) : (
                <UserIcon size={48} className="m-5 text-slate-400" />
              )}
            </div>
            <h1 className="text-xl font-bold text-slate-900 leading-tight flex items-center justify-center gap-1">
              {seller.name}
              {seller.isVerified && <BadgeCheck size={20} className="text-blue-500 flex-shrink-0" aria-label="Verified ID" />}
            </h1>
            
            <div className="flex items-center justify-center gap-1 mt-1 text-sm text-slate-500">
              <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
              {seller.isOnline ? 'Typically replies within minutes' : 'Offline'}
            </div>
          </div>

          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 flex items-center gap-2"><Clock size={16} /> Joined</span>
              <span className="font-medium text-slate-800">{formatDate(seller.joinedAt)}</span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 flex items-center gap-2"><ShieldCheck size={16} /> Rating</span>
              <div className="flex items-center font-medium text-slate-800">
                <span className="text-brand-orange mr-1">★</span>
                {seller.rating?.toFixed(1) || 'No ratings'} 
                <span className="text-slate-400 font-normal ml-1">({seller.reviewCount || 0})</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              {showPhone ? (
                <a
                  href={`tel:${seller.phone?.replace(/\s+/g, '')}`}
                  className="w-full flex items-center justify-center gap-2 border-2 border-brand-primary text-brand-primary hover:bg-brand-primary/10 rounded-md font-medium h-11 px-6 transition-colors"
                >
                  <Phone size={18} />
                  <span className="font-bold tracking-wide">{seller.phone}</span>
                </a>
              ) : (
                <Button 
                  fullWidth 
                  variant="primary"
                  onClick={() => setShowPhone(true)}
                  className="flex items-center justify-center gap-2"
                >
                  <Phone size={18} />
                  <span className="font-bold tracking-wide">{getMaskedPhone(seller.phone)}</span>
                </Button>
              )}
              
              <Link to={`/messages?to=${seller.id}`} className="block">
                <Button fullWidth variant="secondary" className="flex items-center justify-center gap-2">
                  <MessageSquare size={18} />
                  <span>Start Chat</span>
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="bg-slate-50 p-4 text-xs text-slate-500 text-center border-t border-slate-200">
            Never pay in advance! If a seller asks for money before delivering the item, please report them.
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="mb-6 border-b border-slate-200">
          <div className="flex gap-6">
            <button
              onClick={() => setActiveTab('adverts')}
              className={cn(
                "pb-3 text-lg font-bold transition-colors relative",
                activeTab === 'adverts' ? "text-brand-primary" : "text-slate-500 hover:text-slate-800"
              )}
            >
              Adverts <span className="text-sm font-normal text-slate-400">({sellerAdverts.length})</span>
              {activeTab === 'adverts' && (
                <div className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-brand-primary"></div>
              )}
            </button>
            <button
              onClick={() => setActiveTab('feedback')}
              className={cn(
                "pb-3 text-lg font-bold transition-colors relative",
                activeTab === 'feedback' ? "text-brand-primary" : "text-slate-500 hover:text-slate-800"
              )}
            >
              Feedback <span className="text-sm font-normal text-slate-400">({mockReviews.filter(r => r.sellerId === seller.id).length})</span>
              {activeTab === 'feedback' && (
                <div className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-brand-primary"></div>
              )}
            </button>
          </div>
        </div>

        {activeTab === 'adverts' ? (
          sellerAdverts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {sellerAdverts.map(advert => (
                <AdvertCard key={advert.id} advert={advert} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package size={24} className="text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-800 mb-2">No active adverts</h3>
              <p className="text-slate-500">This seller currently has no active adverts published.</p>
            </div>
          )
        ) : (
          <SellerReviews sellerId={seller.id} initialReviews={mockReviews} />
        )}
      </div>
    </div>
  );
};
