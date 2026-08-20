import React from 'react';
import { 
  Car, Home, Smartphone, Tv, Sofa, Heart, Shirt, Dumbbell, 
  Briefcase, Wrench, Search, Baby, Dog, Wheat, Hammer, Drill,
  Icon as LucideIcon
} from 'lucide-react';

const iconMap: Record<string, any> = {
  Car, Home, Smartphone, Tv, Sofa, Heart, Shirt, Dumbbell, 
  Briefcase, Wrench, Search, Baby, Dog, Wheat, Hammer, Drill
};

export const CategoryIcon = ({ name, ...props }: { name: string; [key: string]: any }) => {
  const IconComponent = iconMap[name] || Search;
  return <IconComponent {...props} />;
};
