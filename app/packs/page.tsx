'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import PackCard from '@/components/packs/PackCard';
import { useSession } from '@/lib/session';
import { toast } from 'sonner';
import { useState } from 'react';
import { Dialog, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

export default function PacksPage(){
  const qc = useQueryClient();
  const packsQ = useQuery({ queryKey:['packs'], queryFn: api.packs });
  const { session } = useSession();
  const [pr, setPr] = useState<any | null>(null);
  const [opened, setOpened] = useState<any[] | null>(null);

  const buy = useMutation({
    mutationFn: (vars:{code:'NORMAL'|'SUPERIOR', qty:number}) => api.buyPacks({ user_id: Number(session.user_id), pack_code: vars.code, quantity: vars.qty }),
    onSuccess: (res:any) => {
      setOpened(res.opened || []);
      toast.success('Packs opened!');
      qc.invalidateQueries({ queryKey:['userCards', session.user_id] });
    },
    onError: (e:any) => {
      if (e?.x402) {
        setPr(e.x402);
      } else toast.error(e.message || 'Purchase failed');
    }
  });

  function onBuy(code:'NORMAL'|'SUPERIOR', qty:number){
    if(!session.user_id) return toast.error('Please sign in first');
    buy.mutate({ code, qty });
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {packsQ.data?.packs?.map((p:any)=>(
        <PackCard key={p.code} pack={p} onBuy={onBuy} />
      ))}

      {/* x402 modal */}
      <Dialog open={!!pr} onClose={()=>setPr(null)}>
        <DialogTitle>Payment Required</DialogTitle>
        <pre className="bg-black/30 rounded p-3 overflow-auto max-h-64 text-xs">{JSON.stringify(pr, null, 2)}</pre>
        <p className="text-white/70 mt-2 text-sm">In Live Mode, complete payment with your x402 facilitator, then retry this purchase with the provided <code>X-PAYMENT</code> header.</p>
        <DialogFooter>
          <Button variant="secondary" onClick={()=>setPr(null)}>Close</Button>
        </DialogFooter>
      </Dialog>

      {/* open results */}
      <Dialog open={!!opened} onClose={()=>setOpened(null)}>
        <DialogTitle>Pack Results</DialogTitle>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {opened?.map((c:any,i:number)=> (
            <div key={i} className="aspect-[3/4] rounded-lg border border-white/10 bg-gradient-to-br from-accent-from/20 to-accent-to/20 p-2">
              <div className="text-xs text-white/70">Card #{c.card_id}</div>
              <div className="text-sm font-semibold mt-1">Rarity {c.rarity}</div>
            </div>
          ))}
        </div>
        <DialogFooter><Button onClick={()=>setOpened(null)}>OK</Button></DialogFooter>
      </Dialog>
    </div>
  );
}
