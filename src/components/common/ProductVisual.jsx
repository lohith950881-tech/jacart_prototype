import { useState } from 'react';
import {
  Headphones,
  Watch,
  Keyboard,
  Zap,
  Mouse,
  Speaker,
  Cpu,
  BatteryCharging,
  Shirt,
  Scissors,
  Layers,
  Wind,
  Sun,
  Wheat,
  Coffee,
  Droplet,
  Sparkles,
  Nut,
  Leaf,
  LampDesk,
  CupSoda,
  Square,
  BookOpen,
  Laptop,
  Package,
} from 'lucide-react';

const ICON_MAP = {
  Headphones,
  Watch,
  Keyboard,
  Zap,
  Mouse,
  Speaker,
  Cpu,
  BatteryCharging,
  Shirt,
  Scissors,
  Layers,
  Wind,
  Sun,
  Wheat,
  Coffee,
  Droplet,
  Sparkles,
  Nut,
  Leaf,
  LampDesk,
  CupSoda,
  Square,
  BookOpen,
  Laptop,
  Package,
};

export default function ProductVisual({
  image,
  alt = 'Product image',
  icon = 'Package',
  category = 'Others',
  accentBg = '#F5F5F7',
  size = 'md',
  className = '',
}) {
  const [imgError, setImgError] = useState(false);
  const IconComponent = ICON_MAP[icon] || Package;
  const iconSizes = {
    sm: 'h-7 w-7',
    md: 'h-14 w-14',
    lg: 'h-24 w-24',
  };

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-xl bg-[#F5F5F7] ${className}`}
      style={{ backgroundColor: accentBg || '#F5F5F7' }}
    >
      {image && !imgError ? (
        <img
          src={image}
          alt={alt}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />
          <IconComponent
            className={`${iconSizes[size] || iconSizes.md} text-[#1D1D1F]/80 transition-transform duration-300 group-hover:scale-105`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </>
      )}
      {size === 'lg' && (
        <span className="absolute bottom-3 right-3 rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-medium text-[#6E6E73] backdrop-blur-sm">
          {category}
        </span>
      )}
    </div>
  );
}
