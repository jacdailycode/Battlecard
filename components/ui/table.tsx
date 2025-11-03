export function Table({ children }:{children:React.ReactNode}){return <table className="w-full text-sm">{children}</table>}
export function THead({ children }:{children:React.ReactNode}){return <thead className="text-white/70">{children}</thead>}
export function TRow({ children }:{children:React.ReactNode}){return <tr className="border-b border-white/10">{children}</tr>}
export function TH({ children }:{children:React.ReactNode}){return <th className="text-left py-2">{children}</th>}
export function TD({ children }:{children:React.ReactNode}){return <td className="py-2">{children}</td>}
