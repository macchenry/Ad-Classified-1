import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  MapPin, 
  Clock, 
  Eye, 
  Share2, 
  Heart, 
  Flag, 
  ShieldCheck, 
  Phone, 
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Tag,
  X,
  Facebook,
  Twitter,
  Mail,
  Link as LinkIcon,
  Check
} from 'lucide-react';
import { mockAdverts, mockUsers, mockCategories } from '../../data/mockData';
import { Button } from '../../components/ui/Button';
import { useAppStore } from '../../store';
import { cn } from '../../utils/utils';

export const AdDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const advert = mockAdverts.find(ad => ad.id === id);
  const seller = mockUsers.find(user => user.id === advert?.sellerId);
  const { savedAdverts, toggleSavedAdvert } = useAppStore();
  const [activeImage, setActiveImage] = useState(0);
  const [showPhone, setShowPhone] = useState(false);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offerAmount, setOfferAmount] = useState('');
  const [offerSent, setOfferSent] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  const handleShare = (platform: 'whatsapp' | 'facebook' | 'twitter' | 'email') => {
    const url = window.location.href;
    const title = advert ? advert.title : 'Check out this advert on Jiji';
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank', 'width=600,height=400');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank', 'width=600,height=400');
        break;
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`, '_blank');
        break;
      case 'email':
        window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent("Check out this advert I found: " + url)}`;
        break;
    }
  };

  if (!advert || !seller) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Advert not found</h2>
        <p className="text-slate-500 mb-8">The advert you are looking for does not exist or has been removed.</p>
        <Link to="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    );
  }

  const category = mockCategories.find(c => c.id === advert.category);
  const subcategory = category?.subcategories?.find(s => s.id === advert.subcategoryId);
  const isSaved = savedAdverts.includes(advert.id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-GH', { style: 'currency', currency: 'GHS' }).format(price);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GH', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const mediaList = [
    ...(advert.videoUrl ? [{ type: 'video', url: advert.videoUrl }] : []),
    ...advert.images.map(url => ({ type: 'image', url }))
  ];

  const nextImage = () => {
    setActiveImage((prev) => (prev === mediaList.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setActiveImage((prev) => (prev === 0 ? mediaList.length - 1 : prev - 1));
  };

  const activeMedia = mediaList[activeImage];

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 sm:py-8">
      {/* Breadcrumbs */}
      <div className="flex flex-wrap items-center text-sm text-slate-500 mb-6 gap-2">
        <Link to="/" className="hover:text-brand-primary">Home</Link>
        <span>/</span>
        {category && (
          <>
            <Link to={`/search?category=${category.id}`} className="hover:text-brand-primary">
              {category.name}
            </Link>
            <span>/</span>
          </>
        )}
        {subcategory && (
          <>
            <Link to={`/search?category=${category?.id}&subcategory=${subcategory.id}`} className="hover:text-brand-primary">
              {subcategory.name}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-slate-800 truncate max-w-xs">{advert.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (Images & Details) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Image Gallery */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="relative aspect-video bg-slate-100 flex items-center justify-center group">
              {activeMedia.type === 'video' ? (
                <video 
                  src={activeMedia.url} 
                  controls 
                  className="w-full h-full object-contain bg-black"
                  autoPlay
                />
              ) : (
                <img 
                  src={activeMedia.url} 
                  alt={`${advert.title} - Image ${activeImage + 1}`}
                  className="w-full h-full object-contain"
                />
              )}
              
              {/* Promoted Badge */}
              {advert.isPromoted && (
                <div className="absolute top-4 left-4 bg-brand-orange text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded shadow-sm z-10">
                  Promoted
                </div>
              )}

              {/* Navigation Arrows (if > 1 media) */}
              {mediaList.length > 1 && (
                <>
                  <button 
                    onClick={prevImage}
                    className="absolute left-4 p-2 rounded-full bg-white/80 hover:bg-white text-slate-800 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button 
                    onClick={nextImage}
                    className="absolute right-4 p-2 rounded-full bg-white/80 hover:bg-white text-slate-800 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {mediaList.length > 1 && (
              <div className="flex gap-2 p-4 overflow-x-auto">
                {mediaList.map((media, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={cn(
                      "flex-shrink-0 w-20 h-16 rounded-md overflow-hidden border-2 transition-colors relative bg-slate-200",
                      activeImage === idx ? "border-brand-primary" : "border-transparent hover:border-slate-300"
                    )}
                  >
                    {media.type === 'video' ? (
                      <div className="w-full h-full flex items-center justify-center bg-slate-900 text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                      </div>
                    ) : (
                      <img src={media.url} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Main Info */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">{advert.title}</h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>Posted {formatDate(advert.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={16} />
                    <span>{advert.location.region}, {advert.location.city}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye size={16} />
                    <span>{advert.views} views</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:items-end">
                <span className="text-3xl font-bold text-brand-primary">{formatPrice(advert.price)}</span>
                {advert.isNegotiable && (
                  <span className="text-sm font-medium text-slate-500 mt-1">Negotiable</span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4 py-4 border-y border-slate-100 mb-8">
              <button 
                onClick={() => toggleSavedAdvert(advert.id)}
                className={cn(
                  "flex items-center gap-2 text-sm font-medium transition-colors",
                  isSaved ? "text-red-500 hover:text-red-600" : "text-slate-600 hover:text-slate-900"
                )}
              >
                <Heart size={20} className={cn(isSaved && "fill-current")} />
                {isSaved ? "Saved" : "Save"}
              </button>
              <button 
                onClick={() => setShowShareModal(true)}
                className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                <Share2 size={20} />
                Share
              </button>
            </div>

            {/* Attributes Grid */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Condition</span>
                  <span className="font-medium text-slate-900">{advert.condition}</span>
                </div>
                {advert.attributes && Object.entries(advert.attributes).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500">{key}</span>
                    <span className="font-medium text-slate-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-4">Description</h3>
              <div className="prose prose-slate max-w-none">
                <p className="whitespace-pre-line text-slate-700 leading-relaxed">
                  {advert.description}
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm text-slate-500 p-4 bg-slate-50 rounded-lg">
            <span>Ad ID: {advert.id.toUpperCase()}</span>
            <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
              <Flag size={16} />
              Report abuse
            </button>
          </div>
        </div>

        {/* Right Column (Seller & Safety) */}
        <div className="space-y-6">
          {/* Seller Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 sm:p-6 sticky top-24">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-4">Seller Information</h3>
            
            <div className="flex items-start gap-4 mb-6">
              <Link to={`/seller/${seller.id}`} className="w-16 h-16 rounded-full overflow-hidden bg-slate-100 flex-shrink-0">
                <img src={seller.avatar} alt={seller.name} className="w-full h-full object-cover" />
              </Link>
              <div>
                <Link to={`/seller/${seller.id}`} className="font-bold text-lg text-slate-900 hover:text-brand-primary transition-colors">
                  {seller.name}
                </Link>
                <div className="text-sm text-slate-500 mt-1">
                  Registered {formatDate(seller.joinedAt)}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex text-brand-orange text-sm">
                    {'★'.repeat(Math.round(seller.rating || 0))}
                    <span className="text-slate-300">{'★'.repeat(5 - Math.round(seller.rating || 0))}</span>
                  </div>
                  <span className="text-xs text-slate-500">({seller.reviewCount} reviews)</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {showPhone ? (
                <a
                  href={`tel:${seller.phone?.replace(/\s+/g, '')}`}
                  className="flex items-center justify-center gap-2 text-lg h-14 w-full bg-brand-primary text-white hover:bg-brand-primary-hover rounded-md font-medium transition-colors"
                >
                  <Phone size={20} />
                  {seller.phone}
                </a>
              ) : (
                <Button 
                  fullWidth 
                  className="flex items-center justify-center gap-2 text-lg h-14"
                  onClick={() => setShowPhone(true)}
                >
                  <Phone size={20} />
                  Show Contact
                </Button>
              )}
              <Link to={`/messages?to=${seller.id}`} className="block">
                <Button 
                  variant="outline" 
                  fullWidth 
                  className="flex items-center justify-center gap-2 h-12"
                >
                  <MessageSquare size={18} />
                  Start Chat
                </Button>
              </Link>
              {advert.isNegotiable && (
                <Button 
                  variant="secondary"
                  fullWidth
                  className="flex items-center justify-center gap-2 h-12"
                  onClick={() => setShowOfferModal(true)}
                >
                  <Tag size={18} />
                  Make an Offer
                </Button>
              )}
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-100 text-center">
              <Link to={`/seller/${seller.id}`} className="text-brand-primary text-sm font-medium hover:underline">
                View seller's other ads
              </Link>
            </div>
          </div>

          {/* Safety Tips */}
          <div className="bg-[#fff9f0] rounded-xl border border-[#ffe4b5] p-5">
            <h3 className="flex items-center gap-2 font-bold text-slate-800 mb-3">
              <ShieldCheck className="text-brand-orange" size={20} />
              Safety Tips
            </h3>
            <ul className="text-sm text-slate-700 space-y-2 list-disc pl-5">
              <li>Don't pay in advance, including for delivery</li>
              <li>Meet the seller at a safe public place</li>
              <li>Inspect the item and ensure it's exactly what you want</li>
              <li>On delivery, check that the item delivered is what was inspected</li>
              <li>Only pay when you're satisfied</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Offer Modal */}
      {showOfferModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900">Make an Offer</h3>
              <button 
                onClick={() => {
                  setShowOfferModal(false);
                  setOfferSent(false);
                  setOfferAmount('');
                }}
                className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-full hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-4 sm:p-6">
              {offerSent ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShieldCheck size={32} />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">Offer Sent Successfully!</h4>
                  <p className="text-slate-500 mb-6">The seller has received your offer and will respond to you via messages.</p>
                  <Button 
                    fullWidth 
                    onClick={() => {
                      setShowOfferModal(false);
                      setOfferSent(false);
                      setOfferAmount('');
                    }}
                  >
                    Done
                  </Button>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!offerAmount.trim()) return;
                    setOfferSent(true);
                  }}
                >
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Your Offer (GHS)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-slate-500 font-medium">₵</span>
                      </div>
                      <input
                        type="number"
                        min="1"
                        required
                        value={offerAmount}
                        onChange={(e) => setOfferAmount(e.target.value)}
                        className="block w-full pl-8 pr-3 py-3 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary font-medium text-slate-900"
                        placeholder="e.g. 150"
                      />
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      The seller's current price is <span className="font-bold text-slate-700">{formatPrice(advert.price)}</span>. Keep your offer reasonable!
                    </p>
                  </div>
                  
                  <div className="mt-6 flex gap-3">
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => setShowOfferModal(false)}
                    >
                      Cancel
                    </Button>
                    <Button 
                      type="submit" 
                      className="flex-1"
                      disabled={!offerAmount.trim()}
                    >
                      Send Offer
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900">Share Advert</h3>
              <button 
                onClick={() => {
                  setShowShareModal(false);
                  setLinkCopied(false);
                }}
                className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-full hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-4 gap-4 mb-6">
                <button 
                  className="flex flex-col items-center gap-2 group"
                  onClick={() => handleShare('whatsapp')}
                >
                  <div className="w-12 h-12 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                    <Phone size={24} />
                  </div>
                  <span className="text-xs font-medium text-slate-600 group-hover:text-slate-900">WhatsApp</span>
                </button>
                <button 
                  className="flex flex-col items-center gap-2 group"
                  onClick={() => handleShare('facebook')}
                >
                  <div className="w-12 h-12 rounded-full bg-[#1877F2]/10 text-[#1877F2] flex items-center justify-center group-hover:bg-[#1877F2] group-hover:text-white transition-colors">
                    <Facebook size={24} />
                  </div>
                  <span className="text-xs font-medium text-slate-600 group-hover:text-slate-900">Facebook</span>
                </button>
                <button 
                  className="flex flex-col items-center gap-2 group"
                  onClick={() => handleShare('twitter')}
                >
                  <div className="w-12 h-12 rounded-full bg-[#1DA1F2]/10 text-[#1DA1F2] flex items-center justify-center group-hover:bg-[#1DA1F2] group-hover:text-white transition-colors">
                    <Twitter size={24} />
                  </div>
                  <span className="text-xs font-medium text-slate-600 group-hover:text-slate-900">Twitter</span>
                </button>
                <button 
                  className="flex flex-col items-center gap-2 group"
                  onClick={() => handleShare('email')}
                >
                  <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center group-hover:bg-slate-200 group-hover:text-slate-900 transition-colors">
                    <Mail size={24} />
                  </div>
                  <span className="text-xs font-medium text-slate-600 group-hover:text-slate-900">Email</span>
                </button>
              </div>

              <div className="relative">
                <div className="flex items-center p-1 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="flex-1 truncate px-3 text-sm text-slate-500 font-medium">
                    https://jiji.com.gh/ad/{advert.id}
                  </div>
                  <Button 
                    variant={linkCopied ? "primary" : "secondary"} 
                    className="flex items-center gap-1.5 h-9 px-4 flex-shrink-0"
                    onClick={handleCopyLink}
                  >
                    {linkCopied ? <Check size={16} /> : <LinkIcon size={16} />}
                    {linkCopied ? "Copied" : "Copy"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
