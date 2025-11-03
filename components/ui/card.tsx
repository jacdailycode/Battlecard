import { cn } from '@/lib/utils';
export function Card({ className='', children }: { className?: string, children: React.ReactNode }) {
  return <div className={cn('glass p-5', className)}>{children}</div>;
}
export function CardTitle({children}:{children:React.ReactNode}) { return <h3 className="text-lg font-semibold">{children}</h3>; }
export function CardDescription({children}:{children:React.ReactNode}) { return <p className="text-sm text-white/70">{children}</p>; }
