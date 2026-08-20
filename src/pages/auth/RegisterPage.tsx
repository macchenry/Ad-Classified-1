import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Facebook, Mail, Phone, Loader2 } from 'lucide-react';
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

const registerSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  contactMethod: z.enum(['email', 'phone']),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  phone: z.string().min(9, 'Valid phone number is required').optional().or(z.literal('')),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  acceptTerms: z.boolean().refine(val => val === true, 'You must accept the Terms and Conditions'),
}).superRefine((data, ctx) => {
  if (data.contactMethod === 'email' && !data.email) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Email is required',
      path: ['email'],
    });
  }
  if (data.contactMethod === 'phone' && !data.phone) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Phone number is required',
      path: ['phone'],
    });
  }
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      contactMethod: 'phone',
      acceptTerms: false,
      email: '',
      phone: '',
    }
  });

  const contactMethod = watch('contactMethod');

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock successful registration and auto-login
    login({
      id: `u${Math.floor(Math.random() * 1000)}`,
      name: `${data.firstName} ${data.lastName}`,
      email: data.email || `${data.phone}@mock.com`,
      phone: data.phone || undefined,
      joinedAt: new Date().toISOString(),
      isOnline: true,
      avatar: `https://ui-avatars.com/api/?name=${data.firstName}+${data.lastName}&background=3db83a&color=fff`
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
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Create an account</h2>
          <p className="mt-2 text-sm text-slate-500">
            Join Ad Classified to start buying and selling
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
            <span className="ml-3 font-semibold">Continue with Google</span>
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
            <span className="ml-3 font-semibold">Continue with Facebook</span>
          </Button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-slate-500 font-medium">Or register with email or phone</span>
          </div>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
              <Input 
                {...register('firstName')} 
                placeholder="John" 
                error={errors.firstName?.message}
                disabled={isLoading}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
              <Input 
                {...register('lastName')} 
                placeholder="Doe" 
                error={errors.lastName?.message}
                disabled={isLoading}
              />
            </div>
          </div>

          <div>
            <div className="flex bg-slate-100 p-1 rounded-lg mb-4">
              <button
                type="button"
                className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
                  contactMethod === 'phone' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'
                }`}
                onClick={() => {
                  setValue('contactMethod', 'phone');
                  setValue('email', '');
                }}
              >
                Phone
              </button>
              <button
                type="button"
                className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
                  contactMethod === 'email' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'
                }`}
                onClick={() => {
                  setValue('contactMethod', 'email');
                  setValue('phone', '');
                }}
              >
                Email
              </button>
            </div>

            {contactMethod === 'email' ? (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-400" />
                  </div>
                  <Input 
                    {...register('email')} 
                    type="email" 
                    placeholder="you@example.com" 
                    className="pl-10"
                    error={errors.email?.message}
                    disabled={isLoading}
                  />
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-slate-400" />
                  </div>
                  <Input 
                    {...register('phone')} 
                    type="tel" 
                    placeholder="024 123 4567" 
                    className="pl-10"
                    error={errors.phone?.message}
                    disabled={isLoading}
                  />
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <Input 
              {...register('password')} 
              type="password" 
              placeholder="••••••••" 
              error={errors.password?.message}
              disabled={isLoading}
            />
          </div>

          <div className="flex items-start">
            <div className="flex items-center h-5">
              <input
                id="terms"
                type="checkbox"
                {...register('acceptTerms')}
                className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-slate-300 rounded cursor-pointer"
                disabled={isLoading}
              />
            </div>
            <div className="ml-3 text-sm">
              <label htmlFor="terms" className="font-medium text-slate-700 cursor-pointer">
                I agree to the{' '}
                <Link to="/terms" className="text-brand-primary hover:underline">Terms of Service</Link>
                {' '}and{' '}
                <Link to="/privacy" className="text-brand-primary hover:underline">Privacy Policy</Link>
              </label>
              {errors.acceptTerms && (
                <p className="mt-1 text-xs text-red-500">{errors.acceptTerms.message}</p>
              )}
            </div>
          </div>

          <Button type="submit" fullWidth size="lg" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Creating account...
              </>
            ) : (
              'Create Account'
            )}
          </Button>
        </form>

        <p className="text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-brand-primary hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};
