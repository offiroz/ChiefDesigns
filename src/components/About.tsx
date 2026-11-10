import { site } from '@/data/site'

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-content grid gap-space-xl lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <p className="section-kicker">מי עומד מאחורי זה</p>
          <h2 className="section-title">אודות</h2>

          <div className="mt-space-sm space-y-space-sm text-lede text-ink">
            <p>
              <strong className="font-medium">{site.name}</strong> הוא סטודיו
              עיצוב שמוביל אופיר בעצמו — מהשיחה הראשונה ועד השורה האחרונה של
              קוד. כל פרויקט מקבל תשומת לב אישית, ולפי הצורך מצטרפת רשת שותפים
              ומומחים שבניתי לאורך הדרך.
            </p>
            <p>
              אנחנו גולשים על הגל של החדשנות: משלבים עיצוב קלאסי עם כלי AI
              ואוטומציה, כדי לתת איכות של סוכנות במחיר של פרילנסר.
            </p>
            <p>
              כל פרויקט — קטן כגדול — מטופל בקפידה, בלי בירוקרטיה מיותרת
              ובתקשורת ישירה.
            </p>
          </div>
        </div>

        {/*
          זמני: הסימן בגרסת הצבע על כרטיס בהיר, עד שתיכנס התמונה של אופיר.
          דקורטיבי — השם כבר בטקסט.
        */}
        <div
          aria-hidden="true"
          className="card mx-auto flex w-full max-w-sm items-center justify-center p-space-xl lg:max-w-none"
        >
          {/* במצב כהה הכרטיס כהה, ולכן הסימן עובר לגרסת on-dark */}
          <picture className="flex w-full justify-center">
            <source srcSet="/brand/chief-mark-on-dark.svg" media="(prefers-color-scheme: dark)" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/chief-mark-color.svg"
              alt=""
              width={240}
              height={240}
              className="h-auto w-1/2 max-w-[240px]"
            />
          </picture>
        </div>
      </div>
    </section>
  )
}
