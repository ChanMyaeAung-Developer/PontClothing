import { ShieldCheck, Truck, ReplyAll, Gift } from "lucide-react"

const values = [
  {
    icon: <ShieldCheck size={40} />,
    title: "High Quality",
    text: "We source durable fabrics and inspect every seam before it ships.",
  },
  {
    icon: <ReplyAll size={40} />,
    title: "Fast Reply",
    text: "Our team answers every message within a few hours.",
  },
  {
    icon: <Truck size={40} />,
    title: "Fast Delivery",
    text: "Orders leave the studio within 24 hours, delivered right to your door.",
  },
  {
    icon: <Gift size={40} />,
    title: "Gift Voucher",
    text: "Surprise someone special with a Pont voucher for their next favorite piece.",
  },
]

export default function AboutPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 py-10">
      <div className="flex flex-col gap-3 text-center">
        <h2 className="text-xl">About Pont Clothing</h2>
        <p className="text-xs uppercase tracking-wider text-muted-foreground">
          Our story
        </p>
      </div>

      <p className="text-[15px] leading-relaxed text-brand-text-primary">
        Pont Clothing started with a simple idea: everyday basics should feel
        considered. We design quiet, versatile pieces in a warm, natural palette —
        made from premium fabrics that get better with every wear.
      </p>

      <p className="text-[15px] leading-relaxed text-muted-foreground">
        Everything we make is produced in small batches with trusted partners, so
        each garment keeps its shape, holds its color, and stays in your rotation
        for years — not seasons.
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        {values.map((value) => (
          <div
            key={value.title}
            className="flex flex-col gap-4 rounded-2xl bg-card p-6 ring-1 ring-foreground/10"
          >
            <div className="text-brand-text-primary">{value.icon}</div>
            <span className="text-xl">{value.title}</span>
            <p className="text-xs text-muted-foreground">{value.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
