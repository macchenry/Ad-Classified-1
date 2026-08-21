import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { User as UserIcon, Settings, Package, Heart, LogOut, Loader2, Camera, ShieldCheck, BadgeCheck, ScanFace } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuthStore } from '../../store';
import { cn } from '../../utils/utils';

const profileSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  phone: z.string().min(9, 'Valid phone number is required').optional().or(z.literal('')),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

type Tab = 'ads' | 'saved' | 'settings' | 'verification';

export const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuthStore();
  const [activeTab, setActiveTab] = useState<Tab>('settings');
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [selfieCaptured, setSelfieCaptured] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    }
  });

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      reset({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
      });
    }
  }, [user, navigate, reset]);

  if (!user) return null;

  const onSubmit = async (data: ProfileFormValues) => {
    setIsSaving(true);
    setSaveMessage('');
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    updateUser({
      name: data.name,
      email: data.email,
      phone: data.phone,
    });
    
    setIsSaving(false);
    setSaveMessage('Profile updated successfully');
    
    // Clear message after 3 seconds
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 max-w-6xl mx-auto">
      {/* Sidebar */}
      <div className="w-full md:w-64 lg:w-72 flex-shrink-0">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          {/* User Info Header */}
          <div className="p-6 text-center border-b border-slate-200">
            <div className="relative inline-block mb-3 group cursor-pointer">
              <div className="w-20 h-20 rounded-full bg-slate-100 overflow-hidden border-2 border-white shadow-sm mx-auto">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  <UserIcon size={40} className="m-4 text-slate-400" />
                )}
              </div>
              <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera size={20} className="text-white" />
              </div>
            </div>
            <h2 className="text-lg font-bold text-slate-800 leading-tight flex items-center justify-center gap-1">
              {user.name}
              {user.isVerified && <BadgeCheck size={18} className="text-blue-500 flex-shrink-0" aria-label="Verified ID" />}
            </h2>
            <p className="text-xs text-slate-500 mt-1">Member since {formatDate(user.joinedAt)}</p>
            {user.rating && (
              <div className="flex items-center justify-center gap-1 mt-2 text-sm">
                <ShieldCheck size={16} className="text-brand-primary" />
                <span className="font-medium text-slate-700">{user.rating.toFixed(1)} Rating</span>
                <span className="text-slate-400">({user.reviewCount})</span>
              </div>
            )}
          </div>

          {/* Navigation Menu */}
          <nav className="p-2 flex flex-col gap-1">
            <button
              onClick={() => setActiveTab('ads')}
              className={cn(
                "flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                activeTab === 'ads' ? "bg-brand-primary/10 text-brand-primary" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <Package size={18} className={cn("mr-3", activeTab === 'ads' ? "text-brand-primary" : "text-slate-400")} />
              My Adverts
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={cn(
                "flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                activeTab === 'saved' ? "bg-brand-primary/10 text-brand-primary" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <Heart size={18} className={cn("mr-3", activeTab === 'saved' ? "text-brand-primary" : "text-slate-400")} />
              Saved Items
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={cn(
                "flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                activeTab === 'settings' ? "bg-brand-primary/10 text-brand-primary" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <Settings size={18} className={cn("mr-3", activeTab === 'settings' ? "text-brand-primary" : "text-slate-400")} />
              Profile Settings
            </button>
            <button
              onClick={() => setActiveTab('verification')}
              className={cn(
                "flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                activeTab === 'verification' ? "bg-brand-primary/10 text-brand-primary" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <ShieldCheck size={18} className={cn("mr-3", activeTab === 'verification' ? "text-brand-primary" : "text-slate-400")} />
              Identity Verification
            </button>
            
            <div className="h-px bg-slate-100 my-1 mx-2"></div>
            
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-3 text-sm font-medium text-red-500 rounded-lg transition-colors hover:bg-red-50"
            >
              <LogOut size={18} className="mr-3 text-red-400" />
              Log out
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8 min-h-[500px]">
          
          {activeTab === 'settings' && (
            <div className="max-w-xl">
              <h1 className="text-2xl font-bold text-slate-900 mb-6">Profile Settings</h1>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <Input 
                    {...register('name')} 
                    placeholder="Kwame Mensah" 
                    error={errors.name?.message}
                    disabled={isSaving}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                  <Input 
                    {...register('email')} 
                    type="email" 
                    placeholder="kwame@example.com" 
                    error={errors.email?.message}
                    disabled={isSaving}
                  />
                  <p className="mt-1 text-xs text-slate-500">Required if phone is not provided.</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                  <Input 
                    {...register('phone')} 
                    type="tel" 
                    placeholder="024 123 4567" 
                    error={errors.phone?.message}
                    disabled={isSaving}
                  />
                  <p className="mt-1 text-xs text-slate-500">Required if email is not provided.</p>
                </div>

                <div className="pt-4 flex items-center gap-4">
                  <Button type="submit" disabled={!isDirty || isSaving}>
                    {isSaving ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Saving changes...
                      </>
                    ) : (
                      'Save Changes'
                    )}
                  </Button>
                  
                  {saveMessage && (
                    <span className="text-sm font-medium text-brand-primary animate-in fade-in duration-300">
                      {saveMessage}
                    </span>
                  )}
                </div>
              </form>
            </div>
          )}

          {activeTab === 'ads' && (
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-6">My Adverts</h1>
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <Package size={32} className="text-slate-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-800 mb-2">No adverts yet</h3>
                <p className="text-slate-500 mb-6 max-w-sm">You haven't posted any adverts yet. Start selling to reach thousands of buyers.</p>
                <Button onClick={() => navigate('/post-ad')}>Post an Ad</Button>
              </div>
            </div>
          )}

          {activeTab === 'saved' && (
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-6">Saved Items</h1>
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <Heart size={32} className="text-slate-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-800 mb-2">No saved items</h3>
                <p className="text-slate-500 mb-6 max-w-sm">You haven't saved any adverts yet. Click the heart icon on any ad to save it for later.</p>
                <Button variant="outline" onClick={() => navigate('/')}>Explore Ads</Button>
              </div>
            </div>
          )}

          {activeTab === 'verification' && (
            <div className="max-w-xl">
              <h1 className="text-2xl font-bold text-slate-900 mb-6">Identity Verification</h1>
              {user.isVerified ? (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-8 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-600">
                    <BadgeCheck size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Your identity is verified</h3>
                  <p className="text-slate-600">
                    You have successfully completed the KYC process. The verified badge is now displayed on your public profile, helping build trust with other users.
                  </p>
                </div>
              ) : (
                <div>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-8 flex items-start gap-4">
                    <ShieldCheck size={24} className="text-slate-400 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-slate-800 mb-1">Why verify your identity?</h3>
                      <p className="text-sm text-slate-600">Verified users get up to 5x more responses. It builds trust, helps prevent fraud, and unlocks full platform features.</p>
                    </div>
                  </div>

                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    setIsSaving(true);
                    await new Promise(r => setTimeout(r, 1500));
                    updateUser({ isVerified: true });
                    setIsSaving(false);
                  }} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Document Type</label>
                      <select className="w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent text-slate-700">
                        <option>Ghana Card (National ID)</option>
                        <option>Passport</option>
                        <option>Driver's License</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Document Number</label>
                      <Input placeholder="e.g., GHA-123456789-0" required />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Upload Photo of ID</label>
                        <p className="text-xs text-slate-500 mb-3">Clear, readable photo of the front</p>
                        <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer relative h-48 flex flex-col items-center justify-center">
                          <Camera size={32} className="mx-auto text-slate-400 mb-3" />
                          <span className="text-sm font-medium text-slate-700 block mb-1">Upload ID</span>
                          <span className="text-xs text-slate-500">PNG, JPG, up to 5MB</span>
                          <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" required />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Selfie Verification</label>
                        <p className="text-xs text-slate-500 mb-3">Take a selfie to match your ID</p>
                        
                        {!selfieCaptured ? (
                          !isCameraActive ? (
                            <div 
                              className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer h-48 flex flex-col items-center justify-center"
                              onClick={() => setIsCameraActive(true)}
                            >
                              <ScanFace size={32} className="mx-auto text-slate-400 mb-3" />
                              <span className="text-sm font-medium text-brand-primary block mb-1">Open Camera</span>
                              <span className="text-xs text-slate-500">Ensure your face is well-lit</span>
                            </div>
                          ) : (
                            <div className="rounded-xl overflow-hidden bg-slate-900 h-48 relative flex items-center justify-center">
                              <div className="absolute inset-0 flex items-center justify-center opacity-30">
                                 <UserIcon size={100} className="text-white" />
                              </div>
                              <div className="absolute inset-3 border-2 border-dashed border-white/50 rounded-full w-32 h-40 mx-auto"></div>
                              <button 
                                type="button"
                                onClick={() => { setIsCameraActive(false); setSelfieCaptured(true); }}
                                className="absolute bottom-3 left-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full border-2 border-slate-300 hover:scale-105 transition-transform shadow-lg flex items-center justify-center"
                              >
                                <div className="w-8 h-8 rounded-full border-2 border-slate-400"></div>
                              </button>
                            </div>
                          )
                        ) : (
                          <div className="border border-green-200 bg-green-50 rounded-xl p-4 h-48 flex flex-col items-center justify-center relative text-center">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-3">
                              <ScanFace size={24} />
                            </div>
                            <span className="text-sm font-bold text-green-800 block">Selfie captured</span>
                            <span className="text-xs text-green-600 mb-2">Ready for verification</span>
                            
                            <button 
                              type="button" 
                              onClick={() => setSelfieCaptured(false)}
                              className="text-xs font-medium text-slate-500 hover:text-slate-700 underline"
                            >
                              Retake selfie
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <Button type="submit" fullWidth disabled={isSaving || !selfieCaptured}>
                        {isSaving ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Verifying Document & Selfie...
                          </>
                        ) : (
                          'Submit for Verification'
                        )}
                      </Button>
                      {!selfieCaptured && (
                        <p className="text-xs text-center text-slate-500 mt-2">You must capture a selfie to continue.</p>
                      )}
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
