'use client';
import { useWallet } from '@solana/wallet-adapter-react';
import { Button } from '@/components/ui/button';
import { shortAddr } from '@/lib/utils';
import { api } from '@/lib/api';
import { useSession } from '@/lib/session';
import { toast } from 'sonner';

export default function WalletConnectGate(){
  const { publicKey, signMessage, connected } = useWallet();
  const { session, setSession, clear } = useSession();

  async function doLogin(){
    try {
      if (!publicKey) throw new Error('Connect wallet first');
      if (!signMessage) throw new Error('Your wallet does not support signMessage');
      const wallet = publicKey.toBase58();
      const nonce = await api.nonce(wallet);
      const msg = nonce.message as string;
      const sig = await signMessage!(new TextEncoder().encode(msg));
      // Adapter returns Uint8Array; encode base58
      // lazy import bs58 to keep bundle small
      const { default: bs58 } = await import('bs58');
      const signature = bs58.encode(sig);
      const result = await api.verify({ wallet, chain: 'solana', signature, message: msg });
      setSession({ user_id: result.user_id, wallet, username: result.username || null });
      toast.success(`Logged in as ${result.username || shortAddr(wallet)}`);
    } catch (e:any) {
      toast.error(e.message || 'Login failed');
    }
  }

  if (!connected) {
    return <div className="flex items-center gap-3">
      <p className="text-white/70">Connect your wallet to continue.</p>
    </div>;
  }
  if (session.user_id) return null;

  return <Button onClick={doLogin}>Sign In</Button>;
}
