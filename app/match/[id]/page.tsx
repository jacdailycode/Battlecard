'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { api } from '@/lib/api';
import { useSession } from '@/lib/session';
import { Zone, HandCard } from '@/components/match/Board';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

type MatchState = any;

export default function MatchPage(){
  const params = useParams<{id:string}>();
  const id = Number(params.id);
  const { session } = useSession();
  const [state, setState] = useState<MatchState | null>(null);

  async function refresh(){
    if (!session.user_id) return;
    try {
      const s = await api.matchState(id, Number(session.user_id));
      setState(s);
    } catch (e:any) {
      toast.error(e.message);
    }
  }

  useEffect(()=>{
    const t = setInterval(refresh, 1500);
    return ()=>clearInterval(t);
  }, [id, session.user_id]);

  if (!session.user_id) return <p>Sign in first.</p>;
  if (!state) return <div className="text-white/70">Waiting for state…</div>;

  const you = Number(session.user_id);
  const meSide = state.players[you];
  const oppId = Object.keys(state.players).map(Number).find(x => x !== you)!;
  const opp = state.players[oppId];

  async function summon(instId:number, pos:'ATTACK'|'DEFENSE'='ATTACK'){
    try { await api.summon(id, { user_id: you, instance_id: instId, position: pos }); await refresh(); }
    catch (e:any) { toast.error(e.message); }
  }
  async function endTurn(){
    try { await api.endTurn(id, { user_id: you }); await refresh(); }
    catch (e:any) { toast.error(e.message); }
  }

  return (
    <div className="grid gap-6">
      <div className="text-white/80">Turn #{state.turn_no} — Current: <span className="text-white">{state.current_turn_user_id}</span></div>

      {/* Opponent field */}
      <div className="grid grid-cols-5 gap-3">
        {[1,2,3,4,5].map(zone=>{
          const card = opp.field.find((c:any)=>c.zone===zone);
          return <Zone key={zone} card={card} />;
        })}
      </div>

      {/* Your field */}
      <div className="grid grid-cols-5 gap-3">
        {[1,2,3,4,5].map(zone=>{
          const card = meSide.field.find((c:any)=>c.zone===zone);
          return <Zone key={zone} card={card} />;
        })}
      </div>

      {/* Your hand */}
      <div className="overflow-x-auto flex gap-3 py-2">
        {Array.isArray(meSide.hand) ? meSide.hand.map((c:any)=>(
          <HandCard key={c.instance_id} card={c} onSummon={()=>summon(c.instance_id,'ATTACK')} />
        )) : <div className="text-white/60">Hand size: {meSide.hand.count}</div>}
      </div>

      <div className="flex gap-3">
        <Button onClick={endTurn}>End Turn</Button>
      </div>
    </div>
  );
}
