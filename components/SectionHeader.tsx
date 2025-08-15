
export default function SectionHeader({ eyebrow, title, lead }:{ eyebrow?: string, title: string, lead?: string }){
  return (
    <div className="mb-8">
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h2 className="text-2xl sm:text-3xl font-semibold text-slatebrand mt-1">{title}</h2>
      {lead && <p className="text-slate-600 mt-2">{lead}</p>}
    </div>
  )
}
