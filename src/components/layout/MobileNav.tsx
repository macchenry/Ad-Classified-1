import { Link, useLocation } from 'react-router-dom';
import { Home, MessageSquare, PlusCircle, Heart, User } from 'lucide-react';
import { cn } from '../../utils/utils';

export const MobileNav = () => {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Heart, label: 'Saved', path: '/saved' },
    { icon: PlusCircle, label: 'Sell', path: '/post-ad', highlight: true },
    { icon: MessageSquare, label: 'Messages', path: '/messages' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-2 z-50 pb-safe">
      <div className="flex justify-between items-center">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex flex-col items-center justify-center w-14 gap-1 transition-colors relative',
                isActive ? 'text-brand-primary' : 'text-slate-500 hover:text-slate-900',
                item.highlight && '-mt-5'
              )}
            >
              {item.highlight ? (
                <div className="bg-brand-orange text-white p-3 rounded-full shadow-lg border-4 border-white mb-1">
                  <Icon size={24} className="stroke-[2.5]" />
                </div>
              ) : (
                <Icon size={24} className={isActive ? 'stroke-[2.5]' : ''} />
              )}
              <span className={cn('text-[10px] font-medium', item.highlight && 'hidden')}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
