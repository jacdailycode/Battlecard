'use client';
import * as React from 'react';
import { cn } from '@/lib/utils';

export function Dialog({open, onClose, children}:{open:boolean, onClose:()=>void, children:React.ReactNode}){
  if(!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative z-10 glass p-6 w-[min(96vw,560px)]">{children}</div>
    </div>
  );
}
export function DialogTitle({children}:{children:React.ReactNode}){
  return <h3 className="text-xl font-semibold mb-2">{children}</h3>;
}
export function DialogFooter({children}:{children:React.ReactNode}){
  return <div className="mt-4 flex justify-end gap-2">{children}</div>;
}
