'use client';
import Link from 'next/link';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { shortAddr } from '@/lib/utils';
import { useSession } from '@/lib/session';
import { Button } from '@/components/ui/button';

export default function Navbar(){
  const { session } = useSession();
  return (
    <header className="sticky top-0 z-40 bg-bg/70 backdrop-blur border-b border-white/10">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-bold text-xl">Battlecard</Link>
          <nav className="hidden md:flex items-center gap-4 text-white/80">
            <Link href="/app">Dashboard</Link>
            <Link href="/packs">Packs</Link>
            <Link href="/cards">Cards</Link>
            <Link href="/decks">Decks</Link>
            <Link href="/lobbies">Lobbies</Link>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          {session.user_id ? (
            <div className="text-sm text-white/70">UID: <span className="text-white">{session.user_id}</span></div>
          ) : null}
          <WalletMultiButton className="!bg-white/10 hover:!bg-white/20 !rounded-md" />
          <Link href="/app"><Button variant="secondary" className="hidden md:inline-flex">Play</Button></Link>
        </div>
      </div>
    </header>
  );
}
