import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="premium-card animate-pulse">
      <div className="aspect-[4/3] bg-brand-100" />
      <div className="p-4 space-y-4">
        <div className="flex justify-between gap-4">
          <div className="h-6 bg-brand-100 rounded w-2/3" />
          <div className="h-6 bg-brand-100 rounded w-1/4" />
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-brand-100 rounded w-full" />
          <div className="h-4 bg-brand-100 rounded w-5/6" />
        </div>
        <div className="flex gap-4 pt-2">
          <div className="h-3 bg-brand-100 rounded w-12" />
          <div className="h-3 bg-brand-100 rounded w-12" />
        </div>
        <div className="h-10 bg-brand-100 rounded w-full mt-2" />
      </div>
    </div>
  );
};

export default SkeletonCard;
