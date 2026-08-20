import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Facebook, Mail, UserCircle, Loader2 } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuthStore } from '../../store';

// Google Icon custom SVG
const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

const loginSchema = z.object({
  contact: z.string().min(5, 'Email or Phone is required'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    login({
      id: 'u1', // Default mock user ID
      name: 'Kwame Mensah',
      email: data.contact.includes('@') ? data.contact : `${data.contact}@mock.com`,
      phone: !data.contact.includes('@') ? data.contact : undefined,
      joinedAt: new Date().toISOString(),
      isOnline: true,
      avatar: 'https://i.pravatar.cc/150?u=u1'
    });
    
    setIsLoading(false);
    navigate('/');
  };

  const handleSocialLogin = async (provider: string) => {
    setOauthLoading(provider);
    await new Promise(resolve => setTimeout(resolve, 1200));
    login({
      id: `u${Math.floor(Math.random() * 1000)}`,
      name: `Mock ${provider} User`,
      email: `user@${provider.toLowerCase()}.com`,
      joinedAt: new Date().toISOString(),
      isOnline: true,
      avatar: `https://ui-avatars.com/api/?name=Mock+User&background=3db83a&color=fff`
    });
    setOauthLoading(null);
    navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <div className="text-center">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Welcome back</h2>
          <p className="mt-2 text-sm text-slate-500">
            Log in to Ad Classified to manage your ads
          </p>
        </div>

        <div className="space-y-4">
          <Button 
            type="button"
            variant="outline" 
            fullWidth 
            className="relative bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
            onClick={() => handleSocialLogin('Google')}
            disabled={oauthLoading !== null}
          >
            {oauthLoading === 'Google' ? <Loader2 className="w-5 h-5 animate-spin" /> : <GoogleIcon />}
            <span className="ml-3 font-semibold">Log in with Google</span>
          </Button>
          <Button 
            type="button"
            variant="outline" 
            fullWidth 
            className="relative bg-[#1877F2] text-white border-transparent hover:bg-[#1877F2]/90"
            onClick={() => handleSocialLogin('Facebook')}
            disabled={oauthLoading !== null}
          >
            {oauthLoading === 'Facebook' ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Facebook className="w-5 h-5 fill-current" />
            )}
            <span className="ml-3 font-semibold">Log in with Facebook</span>
          </Button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-slate-500 font-medium">Or log in with email or phone</span>
          </div>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email or Phone</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <UserCircle className="h-5 w-5 text-slate-400" />
              </div>
              <Input 
                {...register('contact')} 
                type="text" 
                placeholder="Email address or phone number" 
                className="pl-10"
                error={errors.contact?.message}
                disabled={isLoading}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-slate-700">Password</label>
              <Link to="/forgot-password" className="text-sm font-medium text-brand-primary hover:underline">
                Forgot password?
              </Link>
            </div>
            <Input 
              {...register('password')} 
              type="password" 
              placeholder="••••••••" 
              error={errors.password?.message}
              disabled={isLoading}
            />
          </div>

          <Button type="submit" fullWidth size="lg" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Logging in...
              </>
            ) : (
              'Log In'
            )}
          </Button>
        </form>

        <p className="text-center text-sm text-slate-600">
          Don't have an account?{' '}
          <Link to="/register" className="font-bold text-brand-primary hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};
