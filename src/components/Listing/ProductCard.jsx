import React from 'react';
import { Star, ArrowRight } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white border border-brand-200 rounded-lg overflow-hidden group hover:border-brand-400 transition-all duration-200 flex flex-col">
      <div className="relative aspect-[4/3] sm:aspect-[3/2] overflow-hidden grayscale-[0.2] group-hover:grayscale-0 transition-all duration-300">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-1 bg-white/90 backdrop-blur-md rounded border border-brand-200 flex items-center gap-1.5 shadow-sm">
          <Star size={10} className="text-accent-500 fill-accent-500" />
          <span className="text-[10px] font-black text-brand-950">{product.rating}</span>
        </div>

        {product.discountPercentage > 15 && (
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-brand-950 text-white text-[8px] sm:text-[9px] font-black uppercase tracking-tighter rounded border border-white/20">
            Offer
          </div>
        )}
      </div>

      <div className="p-3 sm:p-4 flex-1 flex flex-col">
        <div className="mb-2">
          <p className="text-[8px] sm:text-[10px] font-bold text-accent-600 uppercase tracking-widest mb-0.5">{product.brand}</p>
          <h3 className="text-sm sm:text-base font-black text-brand-900 leading-tight group-hover:text-accent-600 transition-colors uppercase tracking-tight truncate">
            {product.title}
          </h3>
        </div>

        <div className="mt-auto pt-2.5 sm:pt-3 border-t border-brand-100 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[7px] sm:text-[8px] font-bold text-brand-400 uppercase tracking-widest leading-none">Price</span>
            <span className="text-base sm:text-lg font-black text-brand-950 tracking-tighter">
              ${product.price.toLocaleString()}
            </span>
          </div>
          <button className="p-1.5 sm:p-2 bg-brand-50 hover:bg-brand-950 text-brand-900 hover:text-white rounded-md transition-all border border-brand-200">
            <ArrowRight size={14} strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
