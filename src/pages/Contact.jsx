import { useState } from "react"
import { Mail, MapPin, Phone } from "lucide-react"

const contactInfo = [
  { icon: <Mail size={20} />, label: "Email", value: "hello@pontclothing.com" },
  { icon: <Phone size={20} />, label: "Phone", value: "+95 123 456 789" },
  { icon: <MapPin size={20} />, label: "Store", value: "No. 42, Bo Aung Kyaw St, Yangon" },
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="mx-auto max-w-2xl py-10">
      <div className="mb-10 text-center">
        <h2 className="text-xl">Contact Us</h2>
        <p className="mt-3 text-xs text-muted-foreground">
          Questions about sizing, orders, or returns? Drop us a line.
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-4">
        {contactInfo.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-4 rounded-2xl bg-card px-5 py-4 ring-1 ring-foreground/10"
          >
            <div className="text-brand-text-primary">{item.icon}</div>
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                {item.label}
              </span>
              <span className="text-[15px] font-medium text-brand-text-primary">
                {item.value}
              </span>
            </div>
          </div>
        ))}
      </div>

      {sent ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl bg-card px-6 py-10 text-center ring-1 ring-foreground/10">
          <span className="text-xl">Thanks, {form.name || "there"}!</span>
          <p className="text-xs text-muted-foreground">
            Your message has been received. We will get back to you soon.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 rounded-2xl bg-card p-6 ring-1 ring-foreground/10"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-xs uppercase tracking-wider text-muted-foreground"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="h-9 rounded-lg border border-input bg-background px-3 text-[15px] text-foreground outline-none focus:border-ring focus:ring-3 focus:ring-ring/50"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-xs uppercase tracking-wider text-muted-foreground"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="h-9 rounded-lg border border-input bg-background px-3 text-[15px] text-foreground outline-none focus:border-ring focus:ring-3 focus:ring-ring/50"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="message"
              className="text-xs uppercase tracking-wider text-muted-foreground"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              required
              className="rounded-lg border border-input bg-background px-3 py-2 text-[15px] text-foreground outline-none focus:border-ring focus:ring-3 focus:ring-ring/50"
            />
          </div>

          <button
            type="submit"
            className="h-10 rounded-xl bg-brand-primary text-[15px] font-medium text-brand-cream transition hover:opacity-90"
          >
            Send Message
          </button>
        </form>
      )}
    </div>
  )
}
