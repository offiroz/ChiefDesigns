import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/data/site'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="on-inverse bg-surface-inverse">
      <div className="container-content py-12">
        <div className="grid gap-space-xl sm:grid-cols-2 lg:grid-cols-3">
          <div>
            {/* הלוקאפ on-dark — קובץ צורות, לא טקסט מוקלד */}
            <Image
              src="/brand/chief-lockup-horizontal-on-dark.svg"
              alt={site.name}
              width={140}
              height={28}
              className="h-7 w-auto"
            />
            <p className="mt-space-sm text-body text-on-inverse-muted">{site.tagline}</p>

            {/*
              ערוץ מוצג רק אם יש לו כתובת — סעיף 21 ברשימת התיקונים.
              תוויות טקסט ולא אייקונים: הן נגישות מיידית לקורא מסך,
              ואין צורך לשחזר את הלוגואים של הפלטפורמות. אם תרצה
              אייקונים, כל פלטפורמה מפרסמת SVG רשמי בעמוד ה-brand
              resources שלה — להכניס ל-public/images/social/.
            */}
            {site.social.some((s) => s.url) && (
              <ul className="mt-space-lg flex flex-wrap gap-space-xs">
                {site.social
                  .filter((s) => s.url)
                  .map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer me"
                        className="inline-flex min-h-[44px] items-center rounded-pill
                                   border border-white/20 px-space-md py-space-xs text-body font-medium
                                   text-on-inverse-muted transition-colors
                                   hover:border-on-inverse-accent hover:text-on-inverse"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
              </ul>
            )}
          </div>

          <nav aria-label="ניווט בתחתית העמוד">
            <h2 className="font-display text-eyebrow uppercase text-on-inverse-teal">
              ניווט
            </h2>
            <ul className="mt-space-sm space-y-space-xs text-body">
              {site.nav.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="text-on-inverse-muted hover:text-on-inverse">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/*
            פרטי עסק גלויים — דרישת שלב 6.
            נשארים כאן גם אחרי עלייה לאוויר.
          */}
          <div>
            <h2 className="font-display text-eyebrow uppercase text-on-inverse-teal">
              פרטי העסק
            </h2>
            <address className="mt-space-sm space-y-space-xs text-body not-italic text-on-inverse-muted">
              <p>{site.business.legalName}</p>
              {/* המספר מופיע רק כשמולא ב-site.ts — סעיף 2 ברשימת התיקונים */}
              <p>
                {site.business.taxId
                  ? `${site.business.type} מס׳ ${site.business.taxId}`
                  : site.business.type}
              </p>
              <p>{site.business.address}</p>
              <p>
                <a
                  href={`tel:${site.contact.phoneIntl}`}
                  className="underline underline-offset-4 hover:text-on-inverse"
                >
                  {site.contact.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="underline underline-offset-4 hover:text-on-inverse"
                >
                  {site.contact.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-space-xl flex flex-col gap-space-md border-t border-white/10 pt-space-lg
                        text-caption text-on-inverse-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. כל הזכויות שמורות.</p>
          <ul className="flex flex-wrap gap-space-lg">
            {/* שלושת הקישורים האלה חייבים להיות חיים לפני עלייה לאוויר — שלב 6 */}
            <li>
              <Link href="/accessibility/" className="underline underline-offset-4 hover:text-on-inverse">
                הצהרת נגישות
              </Link>
            </li>
            <li>
              <Link href="/privacy/" className="underline underline-offset-4 hover:text-on-inverse">
                מדיניות פרטיות
              </Link>
            </li>
            <li>
              <Link href="/terms/" className="underline underline-offset-4 hover:text-on-inverse">
                תנאי שימוש
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
