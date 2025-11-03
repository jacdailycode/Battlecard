'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Badge } from '@/components/ui/badge';

export default function StatusBar(){
  const { data:status } = useQuery({ queryKey:['status'], queryFn: api.status, refetchInterval: 10000 });
  const { data:rpc } = useQuery({ queryKey:['rpc'], queryFn: () => fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/v1/solana/health`).then(r=>r.json()), refetchInterval: 15000 });

  return (
    <div className="max-w-6xl mx-auto px-4 py-2 flex gap-2">
      <Badge className="bg-emerald-500/15 border border-emerald-400/20">API: OK</Badge>
      <Badge className={status?.test_mode ? 'bg-sky-500/15 border border-sky-500/20' : 'bg-amber-500/15 border border-amber-500/20'}>
        {status?.test_mode ? 'Test Mode' : 'Live Mode'}
      </Badge>
      <Badge className="bg-white/10 border border-white/20">RPC slot: {rpc?.slot ?? '...'}</Badge>
    </div>
  );
}
