'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-h-[70vh] grid md:grid-cols-2 gap-6 items-center">
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold leading-tight"
        >
          PvP Battlecards with <span className="bg-clip-text text-transparent gradient-cta px-2 rounded">SOL Micro‑stakes</span>
        </motion.h1>
        <p className="text-white/70 mt-4">Server‑validated, Yu‑Gi‑Oh‑style turns. Off‑chain gameplay. RNG packs. Wallet login on Solana.</p>
        <div className="mt-6 flex gap-3">
          <Link href="/app"><Button className="card-glow">Play Now</Button></Link>
          <Link href="/packs"><Button variant="secondary">Open Packs</Button></Link>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="glass p-6 md:p-10"
      >
        <div className="grid grid-cols-5 gap-3">
          {Array.from({length:10}).map((_,i)=>(
            <div key={i} className="aspect-[3/4] rounded-xl bg-gradient-to-br from-accent-from/30 to-accent-to/30 border border-white/10"></div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
