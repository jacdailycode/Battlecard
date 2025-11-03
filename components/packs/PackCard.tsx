'use client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function PackCard({ pack, onBuy }:{ pack:any, onBuy: (code:'NORMAL'|'SUPERIOR', qty:number)=>void }){
  return (
    <div className="glass p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold">{pack.name}</div>
          <div className="text-white/70 text-sm">{pack.description}</div>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold">{Number(pack.price_sol)} SOL</div>
          <div className="text-white/60 text-xs">per pack</div>
        </div>
      </div>
      <div className="flex gap-2 flex-wrap">
        {pack.drop_rates?.map((r:any)=> (
          <Badge key={r.rarity} className="bg-white/10 border border-white/15">{`Rarity ${r.rarity}: ${r.weight}%`}</Badge>
        ))}
      </div>
      <div className="flex gap-2">
        <Button onClick={()=>onBuy(pack.code,1)}>Buy 1</Button>
        <Button variant="secondary" onClick={()=>onBuy(pack.code,3)}>Buy 3</Button>
      </div>
    </div>
  );
}
