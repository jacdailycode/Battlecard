'use client';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';
import { useSession } from '@/lib/session';
import { toast } from 'sonner';
import { Dialog, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import Link from 'next/link';

export default function LobbiesPage(){
  const { session } = useSession();
  const [bet, setBet] = useState('0.25');
  const [joinId, setJoinId] = useState('');
  const [createdLobby, setCreatedLobby] = useState<number | null>(null);
  const [pr, setPr] = useState<any | null>(null);

  async function createLobby(){
    try {
      if(!session.user_id) throw new Error('Sign in first');
      const res:any = await api.createLobby({ creator_user_id: Number(session.user_id), bet_amount_sol: Number(bet) });
      setCreatedLobby(res.lobby_id);
      toast.success(`Lobby #${res.lobby_id} created`);
    } catch(e:any){
      if (e?.x402) setPr(e.x402); else toast.error(e.message || 'Failed');
    }
  }
  async function joinLobby(){
    try {
      if(!session.user_id) throw new Error('Sign in first');
      if(!joinId) throw new Error('Enter lobby ID');
      const res:any = await api.joinLobby(Number(joinId), { user_id: Number(session.user_id) });
      toast.success(`Joined lobby #${res.lobby_id}`);
    } catch(e:any){
      if (e?.x402) setPr(e.x402); else toast.error(e.message || 'Failed');
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="glass p-5">
        <div className="text-lg font-semibold mb-2">Create Lobby</div>
        <div className="grid gap-2">
          <label className="text-sm text-white/70">Bet (SOL)</label>
          <Input value={bet} onChange={e=>setBet(e.target.value)} placeholder="0.25" />
          <Button onClick={createLobby}>Create</Button>
          {createdLobby ? <Link href={`/match/${createdLobby}`} className="underline text-white/80">Go to lobby / match</Link> : null}
        </div>
      </div>
      <div className="glass p-5">
        <div className="text-lg font-semibold mb-2">Join Lobby</div>
        <div className="grid gap-2">
          <label className="text-sm text-white/70">Lobby ID</label>
          <Input value={joinId} onChange={e=>setJoinId(e.target.value)} placeholder="123" />
          <Button variant="secondary" onClick={joinLobby}>Join</Button>
        </div>
      </div>

      <Dialog open={!!pr} onClose={()=>setPr(null)}>
        <DialogTitle>Payment Required</DialogTitle>
        <pre className="bg-black/30 rounded p-3 overflow-auto max-h-64 text-xs">{JSON.stringify(pr, null, 2)}</pre>
        <p className="text-white/70 mt-2 text-sm">Complete payment then retry with X-PAYMENT header (Live Mode).</p>
        <DialogFooter><Button variant="secondary" onClick={()=>setPr(null)}>Close</Button></DialogFooter>
      </Dialog>
    </div>
  );
}
