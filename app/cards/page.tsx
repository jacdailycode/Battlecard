'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useSession } from '@/lib/session';
import { rarityLabel, rarityClass } from '@/lib/utils';

export default function CardsPage(){
  const { session } = useSession();
  const q = useQuery({
    queryKey:['userCards', session.user_id],
    queryFn: () => api.userCards(Number(session.user_id)),
    enabled: !!session.user_id
  });

  if (!session.user_id) return <p>Please connect wallet and sign in.</p>;
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {q.data?.cards?.map((c:any) => (
        <div key={c.card_id} className={`aspect-[3/4] rounded-xl border p-3 ${rarityClass(c.rarity)}`}>
          <div className="text-xs text-white/60">#{c.card_id}</div>
          <div className="mt-2 font-semibold">{c.name}</div>
          <div className="text-white/70 text-sm">{rarityLabel(c.rarity)}</div>
          <div className="mt-6 grid grid-cols-2 text-sm">
            <div>ATK</div><div className="text-right">{c.base_attack}</div>
            <div>DEF</div><div className="text-right">{c.base_defense}</div>
          </div>
          <div className="mt-3 text-right text-white/80">x{c.quantity}</div>
        </div>
      ))}
    </div>
  );
}
