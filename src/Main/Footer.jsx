import { Link } from "react-router"

const footerLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
]

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border px-4 py-10">
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm flex flex-col gap-3">
          <h3 className="text-lg">Pont - Clothing</h3>
          <p className="text-xs text-muted-foreground">
            Curated everyday essentials. Designed for comfort, made to last.
          </p>
        </div>

        <div className="flex gap-16">
          <div className="flex flex-col gap-3">
            <span className="text-xs text-muted-foreground uppercase">Pages</span>
            {footerLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[15px] font-medium text-brand-text-primary hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs text-muted-foreground uppercase">Contact</span>
            <span className="text-[15px] font-medium text-brand-text-primary">
              hello@pontclothing.com
            </span>
            <span className="text-[15px] font-medium text-brand-text-primary">
              +95 123 456 789
            </span>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Pont Clothing. All rights reserved.
      </div>
    </footer>
  )
}
