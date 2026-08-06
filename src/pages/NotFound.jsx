import { Link } from "react-router"
import { Button } from "@/components/ui/button"

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center gap-4 py-20 text-center">
      <h2 className="text-xl">Page not found</h2>
      <p className="text-xs text-muted-foreground">
        The page you are looking for does not exist.
      </p>
      <Button asChild className="rounded-xl bg-brand-primary text-brand-cream">
        <Link to="/">Go Home</Link>
      </Button>
    </div>
  )
}
