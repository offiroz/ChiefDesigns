import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { site } from '@/data/site'

/*
 * הירו על הפס הנייבי (surface-inverse), עם הסימן on-dark בגדול: על רקע
 * כהה החוטים האנכיים לבנים, וזה השינוי היחיד בחוק הצבע.
 */
export function Hero() {
  return (
    <section
      id="home"
      className="on-inverse relative overflow-hidden bg-surface-inverse pb-12 pt-28 sm:pb-[72px] sm:pt-32"
    >
      <div className="container-content grid items-center gap-space-xl lg:grid-cols-[1.15fr_1fr]">
        <div className="animate-fade-up">
          <p className="font-display text-eyebrow uppercase text-on-inverse-accent">
            {site.tagline}
          </p>

          <h1 className="mt-space-xs text-display-sm text-on-inverse sm:text-display">
            לא בונים אתרים,{' '}
            <span className="text-on-inverse-teal">מעצבים.</span>
          </h1>

          <p className="mt-space-sm max-w-[52ch] text-lede text-on-inverse-muted">
            מיתוג, אתרים וכלים דיגיטליים — מהרעיון ועד ה-AI שמפעיל אותו.
          </p>

          <div className="mt-space-lg flex flex-wrap gap-space-sm">
            <Button href="#contact" size="lg" variant="turquoise">
              בואו נדבר
            </Button>
            <Button href="#portfolio" size="lg" variant="inverse">
              לתיק העבודות
            </Button>
          </div>
        </div>

        {/* הסימן: רגע מותג, דקורטיבי — השם כבר בראש האתר */}
        <div aria-hidden="true" className="flex justify-center lg:justify-end">
          <Image
            src="/brand/chief-mark-on-dark.svg"
            alt=""
            width={320}
            height={320}
            priority
            className="h-36 w-36 sm:h-48 sm:w-48 lg:h-[260px] lg:w-[260px]"
          />
        </div>
      </div>
    </section>
  )
}
