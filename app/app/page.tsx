'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import WalletConnectGate from '@/components/WalletConnectGate';
import { useWallet } from '@solana/wallet-adapter-react';
import { useSession } from '@/lib/session';

export default function Dashboard(){
  const statusQ = useQuery({ queryKey:['status'], queryFn: api.status });
  const { publicKey, connected } = useWallet();
  const { session } = useSession();

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardTitle>Wallet & Profile</CardTitle>
        <CardDescription className="mt-2">Connect wallet and sign in.</CardDescription>
        <div className="mt-4 flex items-center gap-3">
          {connected ? <span className="text-white/80">Wallet: {publicKey?.toBase58()}</span> : <span>Wallet not connected</span>}
          <WalletConnectGate />
        </div>
        <div className="mt-3 text-white/70">User ID: <span className="text-white">{session.user_id ?? '—'}</span></div>
      </Card>

      <Card>
        <CardTitle>Packs</CardTitle>
        <CardDescription className="mt-2">Open packs and grow your collection.</CardDescription>
        <div className="mt-4 flex gap-3">
          <Link href="/packs"><Button>Go to Shop</Button></Link>
          {statusQ.data?.test_mode ? <Link href="/packs"><Button variant="secondary">Buy 1 Superior (Test)</Button></Link> : null}
        </div>
      </Card>

      <Card>
        <CardTitle>Lobbies</CardTitle>
        <CardDescription className="mt-2">Create or join a micro‑stakes lobby.</CardDescription>
        <div className="mt-4 flex gap-3">
          <Link href="/lobbies"><Button>Create Lobby</Button></Link>
          <Link href="/lobbies"><Button variant="secondary">Join Lobby</Button></Link>
        </div>
      </Card>

      <Card>
        <CardTitle>Inventory & Decks</CardTitle>
        <CardDescription className="mt-2">Build a 10‑card deck and set it active.</CardDescription>
        <div className="mt-4 flex gap-3">
          <Link href="/cards"><Button>My Cards</Button></Link>
          <Link href="/decks"><Button variant="secondary">Deck Builder</Button></Link>
        </div>
      </Card>
    </div>
  );
}
