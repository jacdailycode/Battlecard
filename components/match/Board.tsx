'use client';
import { Button } from '@/components/ui/button';

export function Zone({card, onClick}:{card:any,onClick?:()=>void}){
  return (
    <div onClick={onClick} className="aspect-[3/4] rounded-lg border border-white/10 bg-black/20 flex items-center justify-center text-xs text-white/60">
      {card ? <div className="p-1 text-center">
        <div className="text-white text-sm font-semibold">#{card.instance_id}</div>
        <div>{card.name}</div>
        <div>{card.position} Z{card.zone}</div>
      </div> : '—'}
    </div>
  );
}

export function HandCard({card, onSummon}:{card:any, onSummon:()=>void}){
  return (
    <div className="min-w-[120px] aspect-[3/4] rounded-lg border border-white/10 bg-gradient-to-br from-accent-from/20 to-accent-to/20 p-2">
      <div className="text-xs">#{card.instance_id}</div>
      <div className="text-sm font-semibold mt-1">{card.name}</div>
      <div className="mt-2 flex gap-2">
        <Button size="sm" onClick={()=>onSummon()}>Summon</Button>
      </div>
    </div>
  );
}
