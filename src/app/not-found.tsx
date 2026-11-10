import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-screen items-center justify-center px-space-lg">
      <div className="text-center">
        <p className="font-display text-eyebrow uppercase text-accent-text">שגיאה 404</p>
        <h1 className="mt-space-xs text-display-sm sm:text-display">העמוד לא נמצא</h1>
        <p className="mt-space-sm text-lede text-ink">
          הקישור אולי השתנה, או שהעמוד כבר לא קיים.
        </p>
        <Button href="/" size="lg" className="mt-space-lg">
          חזרה לעמוד הבית
        </Button>
      </div>
    </main>
  )
}
