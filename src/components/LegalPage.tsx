import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string
  /** תאריך עדכון אחרון, בפורמט DD.MM.YYYY */
  updated: string
  children: React.ReactNode
}) {
  return (
    <>
      <Header />
      <main id="main">
        <div className="container-content max-w-3xl pb-space-lg pt-28">
          <h1 className="text-display-sm sm:text-display">{title}</h1>
          <p className="mt-space-xs text-body text-ink">
            עודכן לאחרונה:{' '}
            <time dateTime={updated.split('.').reverse().join('-')}>{updated}</time>
          </p>
        </div>

        <article className="container-content max-w-3xl pb-12 sm:pb-[72px]">
          <div className="card legal-prose p-space-lg sm:p-space-xl">{children}</div>
        </article>
      </main>
      <Footer />
    </>
  )
}
