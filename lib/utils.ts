import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function shortAddr(addr?: string, head=6, tail=4){
  if(!addr) return '';
  return addr.slice(0,head) + '…' + addr.slice(-tail);
}

export function rarityLabel(rarity:number){
  return ['','Common','Uncommon','Rare','Mythical','Immortal'][rarity] || String(rarity);
}
export function rarityClass(rarity:number){
  switch(rarity){
    case 1: return 'bg-white/10 border-white/10';
    case 2: return 'bg-sky-500/15 border-sky-400/20';
    case 3: return 'bg-fuchsia-500/15 border-fuchsia-400/20';
    case 4: return 'bg-amber-500/15 border-amber-400/20';
    case 5: return 'bg-emerald-500/15 border-emerald-400/20';
    default: return 'bg-white/10 border-white/10';
  }
}
