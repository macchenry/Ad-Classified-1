import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Camera, UploadCloud, X, CheckCircle2, ChevronRight, AlertCircle } from 'lucide-react';
import { mockCategories, mockLocations, mockUsers } from '../../data/mockData';
import { Button } from '../../components/ui/Button';

export const PostAdPage = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<string[]>([]);
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [location, setLocation] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [isNegotiable, setIsNegotiable] = useState(false);
  const [name, setName] = useState(mockUsers[0].name);
  const [phone, setPhone] = useState(mockUsers[0].phone);
  const [adPackage, setAdPackage] = useState('free');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const selectedCategoryObj = mockCategories.find(c => c.id === category);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newImages = Array.from(e.target.files).map(file => URL.createObjectURL(file));
      setImages(prev => [...prev, ...newImages].slice(0, 5)); // max 5 images
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (images.length === 0) {
      setError('Please add at least one photo of your item.');
      return;
    }
    if (!category || !subcategory || !location || !title || !description || !price || !name || !phone) {
      setError('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      window.scrollTo(0, 0);
    }, 1500);
  };

  const resetForm = () => {
    setImages([]);
    setCategory('');
    setSubcategory('');
    setLocation('');
    setTitle('');
    setDescription('');
    setPrice('');
    setIsNegotiable(false);
    setIsSuccess(false);
    setError('');
    window.scrollTo(0, 0);
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={48} />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Advert Posted Successfully!</h1>
        <p className="text-slate-600 mb-8 text-lg">
          Your advert "{title}" is now live and can be seen by thousands of buyers.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button onClick={resetForm} variant="outline" className="w-full sm:w-auto">
            Post Another Advert
          </Button>
          <Link to="/" className="w-full sm:w-auto">
            <Button className="w-full">
              Go to Homepage
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Post an Advert</h1>
      
      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg flex items-start gap-3">
          <AlertCircle className="mt-0.5 flex-shrink-0" size={20} />
          <p className="font-medium">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Photos Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Camera className="text-brand-primary" />
            Add Photos
          </h2>
          <p className="text-sm text-slate-500 mb-4">
            Add at least 1 photo for this category. First picture is the title picture.
          </p>
          
          <div className="flex flex-wrap gap-4">
            {images.map((img, idx) => (
              <div key={idx} className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-lg overflow-hidden border border-slate-200 group">
                <img src={img} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  className="absolute top-2 right-2 bg-white/90 text-red-500 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                >
                  <X size={16} />
                </button>
                {idx === 0 && (
                  <div className="absolute bottom-0 left-0 right-0 bg-brand-primary text-white text-[10px] uppercase font-bold text-center py-1">
                    Main
                  </div>
                )}
              </div>
            ))}
            
            {images.length < 5 && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-500 hover:border-brand-primary hover:text-brand-primary hover:bg-brand-primary/5 transition-colors"
              >
                <UploadCloud size={24} className="mb-2" />
                <span className="text-xs font-medium">Add Photo</span>
              </button>
            )}
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
            accept="image/*" 
            multiple 
            className="hidden" 
          />
        </div>

        {/* Category & Location */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Categorize & Locate</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Category *</label>
              <select 
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setSubcategory('');
                }}
                className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                required
              >
                <option value="">Select category...</option>
                {mockCategories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Subcategory *</label>
              <select 
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                disabled={!category}
                className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-primary disabled:bg-slate-50 disabled:text-slate-400"
                required
              >
                <option value="">Select subcategory...</option>
                {selectedCategoryObj?.subcategories?.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">Location *</label>
              <select 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                required
              >
                <option value="">Select location...</option>
                {mockLocations.map(l => (
                  <option key={l.id} value={l.id}>{l.city}, {l.region}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Ad Details */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Advert Details</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Title *</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. iPhone 13 Pro Max 256GB"
                className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Description *</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your item in detail..."
                className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-primary min-h-[120px]"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Price (GHS) *</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">₵</span>
                <input 
                  type="number" 
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0.00"
                  className="w-full pl-10 p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  required
                />
              </div>
            </div>
            
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={isNegotiable}
                onChange={(e) => setIsNegotiable(e.target.checked)}
                className="w-5 h-5 rounded border-slate-300 text-brand-primary focus:ring-brand-primary"
              />
              <span className="text-slate-700 font-medium">Negotiable</span>
            </label>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Contact Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Your Name *</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                required
              />
            </div>
          </div>
        </div>

        {/* Promotion Packages */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Promote your ad</h2>
          
          <div className="space-y-4">
            <label className={`block border-2 rounded-xl p-4 cursor-pointer transition-colors ${adPackage === 'free' ? 'border-brand-primary bg-brand-primary/5' : 'border-slate-200 hover:border-slate-300'}`}>
              <div className="flex items-start gap-4">
                <div className="pt-1">
                  <input 
                    type="radio" 
                    name="adPackage" 
                    value="free" 
                    checked={adPackage === 'free'}
                    onChange={() => setAdPackage('free')}
                    className="w-5 h-5 text-brand-primary focus:ring-brand-primary cursor-pointer"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-slate-900 text-lg">Standard Ad</span>
                    <span className="font-bold text-green-600 bg-green-100 px-3 py-1 rounded-full text-sm">Free</span>
                  </div>
                  <p className="text-slate-600 text-sm">Your ad will be active for 30 days and appear in standard search results.</p>
                </div>
              </div>
            </label>

            <label className={`block border-2 rounded-xl p-4 cursor-pointer transition-colors ${adPackage === 'premium' ? 'border-brand-orange bg-brand-orange/5' : 'border-slate-200 hover:border-slate-300'}`}>
              <div className="flex items-start gap-4">
                <div className="pt-1">
                  <input 
                    type="radio" 
                    name="adPackage" 
                    value="premium" 
                    checked={adPackage === 'premium'}
                    onChange={() => setAdPackage('premium')}
                    className="w-5 h-5 text-brand-orange focus:ring-brand-orange cursor-pointer"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-slate-900 text-lg flex items-center gap-2">
                      Top+ Boost 
                      <span className="bg-brand-orange text-white text-[10px] px-2 py-0.5 rounded uppercase tracking-wider font-bold">Recommended</span>
                    </span>
                    <span className="font-bold text-slate-900">₵ 49.00</span>
                  </div>
                  <p className="text-slate-600 text-sm">Get up to 10x more views! Your ad will be pinned to the top of search results for 7 days.</p>
                </div>
              </div>
            </label>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button 
            type="submit" 
            size="lg" 
            disabled={isSubmitting}
            className="w-full sm:w-auto px-12"
          >
            {isSubmitting ? 'Publishing...' : (adPackage === 'free' ? 'Post Free Advert' : 'Proceed to Payment')}
          </Button>
        </div>
      </form>
    </div>
  );
};
