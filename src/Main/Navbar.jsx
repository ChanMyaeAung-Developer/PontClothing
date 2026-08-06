import { useState } from "react"
import { NavLink } from "react-router"
import { Menu, ShoppingCart, X } from "lucide-react"

import { ThemeToggle } from "@/components/theme-toggle"
import { useCart } from "@/components/cart-context"
import { Button } from "@/components/ui/button"

const navItems = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
]

export default function Navbar() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)

  return (
    <header className="w-full h-20 flex items-center justify-between gap-4">
      <NavLink to="/" onClick={() => setOpen(false)}>
        <h1 className="text-lg">Pont - Clothing</h1>
      </NavLink>

      <nav className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className="text-[15px] font-medium text-brand-text-primary hover:underline underline-offset-4 aria-[current=page]:underline"
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <ThemeToggle />

        <Button asChild variant="ghost" size="icon" aria-label="View cart">
          <NavLink to="/cart" className="relative">
            <ShoppingCart className="size-5" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-primary text-[11px] text-brand-cream">
                {count}
              </span>
            )}
          </NavLink>
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {open && (
        <div className="absolute top-20 left-0 right-0 z-50 flex flex-col gap-2 border-b border-border bg-background px-6 py-4 md:hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="text-[15px] font-medium text-brand-text-primary aria-[current=page]:underline"
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
