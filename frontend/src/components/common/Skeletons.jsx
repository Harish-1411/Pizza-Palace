import React from 'react';

export const PizzaCardSkeleton = () => (
  <div className="card overflow-hidden animate-pulse">
    <div className="skeleton h-48 rounded-none" />
    <div className="p-4 space-y-3">
      <div className="skeleton h-5 w-3/4 rounded" />
      <div className="skeleton h-4 w-full rounded" />
      <div className="skeleton h-4 w-2/3 rounded" />
      <div className="flex justify-between items-center pt-2">
        <div className="skeleton h-6 w-16 rounded" />
        <div className="skeleton h-9 w-20 rounded-xl" />
      </div>
    </div>
  </div>
);

export const OrderCardSkeleton = () => (
  <div className="card p-5 animate-pulse space-y-3">
    <div className="flex justify-between">
      <div className="skeleton h-5 w-32 rounded" />
      <div className="skeleton h-5 w-20 rounded-full" />
    </div>
    <div className="skeleton h-4 w-48 rounded" />
    <div className="skeleton h-4 w-full rounded" />
    <div className="flex justify-between pt-2">
      <div className="skeleton h-6 w-20 rounded" />
      <div className="skeleton h-8 w-24 rounded-lg" />
    </div>
  </div>
);

export const StatCardSkeleton = () => (
  <div className="card p-5 animate-pulse space-y-3">
    <div className="skeleton h-4 w-24 rounded" />
    <div className="skeleton h-8 w-32 rounded" />
    <div className="skeleton h-3 w-16 rounded" />
  </div>
);
