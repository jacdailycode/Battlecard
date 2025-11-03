'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useSession } from '@/lib/session';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useState } from 'react';

export default function DecksPage(){
  const { session } = useSession();
  const qc = useQueryClient();
  const decksQ = useQuery({ queryKey:['decks', session.user_id], queryFn: () => api.decks(Number(session.user_id)), enabled: !!session.user_id });

  const [name, setName] = useState('Alpha');
  const [cards, setCards] = useState<{card_id:number, qty:number}[]>([{card_id:1,qty:2},{card_id:2,qty:3},{card_id:3,qty:5}]);

  const createM = useMutation({
    mutationFn: () => api.createDeck({ user_id: Number(session.user_id), name, cards }),
    onSuccess: () => { toast.success('Deck created'); qc.invalidateQueries({ queryKey:['decks', session.user_id] }); },
    onError: (e:any) => toast.error(e.message || 'Failed')
  });
  const setActiveM = useMutation({
    mutationFn: (deck_id:number) => api.setActiveDeck({ user_id: Number(session.user_id), deck_id }),
    onSuccess: () => toast.success('Active deck set'),
    onError: (e:any) => toast.error(e.message || 'Failed')
  });

  if (!session.user_id) return <p>Please sign in first.</p>;

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="glass p-5">
        <div className="text-lg font-semibold mb-2">Your Decks</div>
        <div className="space-y-3">
          {decksQ.data?.decks?.map((d:any)=> (
            <div key={d.id} className="flex items-center justify-between border-b border-white/10 pb-2">
              <div>
                <div className="font-medium">{d.name}</div>
                <div className="text-xs text-white/60">Deck ID: {d.id}</div>
              </div>
              <Button variant="secondary" onClick={()=>setActiveM.mutate(d.id)}>Set Active</Button>
            </div>
          ))}
        </div>
      </div>

      <div className="glass p-5">
        <div className="text-lg font-semibold mb-2">Create Deck (exactly 10 cards)</div>
        <div className="grid gap-2">
          <label className="text-sm text-white/70">Deck Name</label>
          <Input value={name} onChange={e=>setName(e.target.value)} />
          <div className="text-xs text-white/60 mt-2">For a quick start, this demo uses a preset selection (2x#1, 3x#2, 5x#3). Adjust in code as needed or build a full picker.</div>
          <Button onClick={()=>createM.mutate()}>Create Deck</Button>
        </div>
      </div>
    </div>
  );
}
