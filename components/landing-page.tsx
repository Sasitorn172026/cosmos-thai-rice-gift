import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import {
  contact,
  highlightImages,
  productImages,
  riceStepImages,
  soapColors,
  type Content,
} from "@/content/shared";

/** แบ่งหัวข้อเป็นวลีด้วย | (ใส่ " |" ถ้าต้องการเว้นวรรค) คำไทยจะได้ไม่ขาดกลางบรรทัด */
function Phrases({ text }: { text: string }) {
  if (!text.includes("|")) return text;
  return text.split("|").map((part) => (
    <Fragment key={part}>
      <span className="inline-block">{part.trim()}</span>
      {part.endsWith(" ") && " "}
    </Fragment>
  ));
}

/** คำที่ต้องอยู่บรรทัดเดียวกันเสมอ */
const keepTogether =
  /(Cosmos & Harmony|Khao Thammachad|Chiang Rai|Hom Mali|Herbal-Floral|ข้าวกล้องหอมมะลิ|ข้าวหอมมะลิ|ข้าวไรซ์เบอร์รี่|ข้าวธรรมชาติ|เชียงราย|สายพันธุ์|เจอราเนียม|ลูกจันทน์เทศ|เรียบง่าย|ระบบนิเวศในนา|ระบบนิเวศ|โรงสี|ส่งต่อ|ข้าวก่ำ|ข้าวไทย|ของขวัญ|สารสกัด|น้ำมันธรรมชาติ|ผ้ารองสิ่งของ|ความหลากหลาย|ไปจนถึง|คนสำคัญ|คำขอบคุณ|รูปแบบ|ทำความสะอาด|เยื่อหุ้มเมล็ดข้าว|เพาะปลูก|ดูแลผิว|สิ่งแวดล้อม|องค์กร|คร่าว ๆ|เล็ก ๆ|ใหม่ ๆ|สารต้านอนุมูลอิสระ|ภูมิปัญญา|หล่อเลี้ยง|ปรารถนาดี|ชีวิตประจำวัน|ความชุ่มชื้น)/;

function Text({ children }: { children: string }) {
  return children.split(keepTogether).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function Heading({ hand, title }: { hand?: string; title: string }) {
  return (
    <>
      {hand && (
        <p className="mb-2 font-hand text-hand" lang="en">
          {hand}
        </p>
      )}
      <h2 className="text-title">
        <Phrases text={title} />
      </h2>
    </>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return items.map((item) => (
    <p key={item}>
      <Text>{item}</Text>
    </p>
  ));
}

function Logo({ className = "" }: { className?: string }) {
  return (
    <Image src="/images/logo.png" alt="Cosmos & Harmony" width={189} height={58} className={`h-auto w-[104px] ${className}`} />
  );
}

export function LandingPage({ t }: { t: Content }) {
  return (
    <>
      <header className="sticky top-0 z-20 bg-cream">
        <div className="wrap flex items-center justify-between gap-3 py-3">
          <a href="#top" className="flex min-h-11 items-center gap-3">
            <Logo />
            <span className="hidden border-l border-earth pl-3 font-display text-small leading-tight sm:block">{t.header.partner}</span>
          </a>
          <div className="flex items-center gap-2">
            {/* เปลี่ยนภาษาต้องโหลดหน้าใหม่ เพราะแต่ละภาษามี <html lang> ของตัวเอง */}
            <a
              href={t.header.switchHref}
              hrefLang={t.lang === "th" ? "en" : "th"}
              lang={t.lang === "th" ? "en" : "th"}
              aria-label={t.header.switchLabel}
              className="flex min-h-11 min-w-11 items-center justify-center px-2 font-display text-small font-medium underline decoration-earth underline-offset-4 hover:decoration-ink"
            >
              {t.header.switchTo}
            </a>
            <a href={contact.line} className="btn btn-main min-h-11 px-4 py-2 text-small sm:px-5">
              {t.header.line}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* 01 ส่วนหัว */}
        <section className="overflow-hidden">
          <div className="wrap grid items-center gap-7 pt-5 pb-16 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-14">
            <div className="relative z-10">
              <p className="mb-2 font-hand text-hand" lang="en">
                {t.hero.hand}
              </p>
              <h1 className="max-w-[12em] text-hero">
                <Phrases text={t.hero.title} />
              </h1>
              <div className="mt-5 max-w-[34rem] space-y-1 text-lead">
                <Paragraphs items={t.hero.lead} />
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={contact.line} className="btn btn-main">
                  {t.hero.line}
                </a>
                <a href="#corporate" className="btn btn-second">
                  {t.hero.corporate}
                </a>
              </div>
              <p className="mt-7 max-w-[34rem]">
                <Text>{t.hero.more}</Text>
              </p>
              <p className="mt-3 font-semibold" lang="en">
                {t.hero.tagline}
              </p>
            </div>
            <div className="parcel order-first lg:order-none">
              <Image
                src="/images/gift-wrapped.webp"
                alt={t.hero.alt}
                width={1075}
                height={1058}
                preload
                fetchPriority="high"
                sizes="(min-width: 64rem) 528px, 240px"
                className="relative h-auto w-full"
              />
            </div>
          </div>
        </section>

        {/* จุดเด่น 3 ข้อ */}
        <section className="bg-paper py-16 lg:py-24">
          <div className="wrap grid gap-12 md:grid-cols-3 md:gap-10">
            {t.highlights.map((item, i) => (
              <article key={item.title} className="grid grid-cols-[6.5rem_1fr] items-start gap-6 md:block">
                <div
                  className="grain relative ml-2 h-36 w-24 md:mb-10 md:h-60 md:w-40"
                  style={{ "--tilt": highlightImages[i].tilt } as CSSProperties}
                >
                  <Image src={highlightImages[i].src} alt={item.alt} fill sizes="(min-width: 48rem) 400px, 240px" className="object-cover" />
                </div>
                <div>
                  <h2 className="text-item">
                    <Phrases text={item.title} />
                  </h2>
                  <p className="mt-2">
                    <Text>{item.body}</Text>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 02 เรื่องราวของข้าวธรรมชาติ */}
        <section className="py-20 lg:py-28">
          <div className="wrap">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
              <div>
                <Heading hand={t.roots.hand} title={t.roots.title} />
              </div>
              <div className="space-y-4">
                <Paragraphs items={t.roots.paragraphs} />
              </div>
            </div>
            <ol className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
              {t.roots.steps.map((step, i) => (
                <li key={step.name}>
                  <Image
                    src={riceStepImages[i].src}
                    alt={`${t.roots.stepAlt}: ${step.name}`}
                    width={riceStepImages[i].width}
                    height={riceStepImages[i].height}
                    sizes="(min-width: 64rem) 270px, 45vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <h3 className="mt-4 text-item">{step.name}</h3>
                  <p className="text-small">{step.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-small text-bark">
              <Text>{t.roots.credit}</Text>
            </p>
          </div>
        </section>

        {/* 03 คุณค่าของข้าว */}
        <section className="bg-ink text-cream lg:grid lg:grid-cols-2">
          <div className="relative aspect-[5/4] lg:order-last lg:aspect-auto lg:min-h-[40rem]">
            <Image src="/images/black-rice.webp" alt={t.beyond.alt} fill sizes="(min-width: 64rem) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="half self-center py-16 lg:py-24">
            <Heading hand={t.beyond.hand} title={t.beyond.title} />
            <div className="mt-6 space-y-4">
              <Paragraphs items={t.beyond.paragraphs} />
              <p className="font-semibold" lang="en">
                {t.beyond.tagline}
              </p>
            </div>
          </div>
        </section>

        {/* 04 สินค้าในชุดและราคา */}
        <section id="inside" className="bg-paper py-20 lg:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Heading hand={t.inside.hand} title={t.inside.title} />
              <Image
                src="/images/gift-box.webp"
                alt={t.inside.alt}
                width={1063}
                height={1051}
                sizes="(min-width: 64rem) 510px, 90vw"
                className="mt-6 h-auto w-full"
              />
              <div className="mt-6">
                <p className="font-display text-item">{t.inside.setName}</p>
                <p className="font-display text-title">{t.inside.price}</p>
                <p className="mt-1">{t.inside.priceNote}</p>
                <a href={contact.line} className="btn btn-main mt-5 w-full sm:w-auto">
                  {t.hero.line}
                </a>
              </div>
            </div>

            <ul className="divide-y divide-husk border-y border-husk">
              {t.inside.products.map((item, i) => {
                const image = productImages[i];
                return (
                  <li
                    key={item.name}
                    className={`grid gap-5 py-9 ${image.kind === "soap" ? "" : "sm:grid-cols-[13rem_1fr] sm:gap-8"}`}
                  >
                    {image.kind === "soap" && (
                      <Image src={image.src} alt={item.alt} width={1976} height={528} sizes="(min-width: 64rem) 590px, 90vw" className="h-auto w-full" />
                    )}
                    {image.kind === "photo" && (
                      <Image src={image.src} alt={item.alt} width={550} height={485} sizes="208px" className="h-auto w-52" />
                    )}
                    {image.kind === "cutout" && (
                      <div className="relative h-72 bg-cream sm:h-auto sm:min-h-72">
                        <Image src={image.src} alt={item.alt} fill sizes="(min-width: 40rem) 208px, 90vw" className="object-contain p-4 mix-blend-multiply" />
                      </div>
                    )}
                    <div>
                      <h3 className="text-item">{item.name}</h3>
                      <p className="text-small text-bark">
                        {item.english && <span lang="en">{item.english}, </span>}
                        {item.size}
                      </p>
                      <p className="mt-3">
                        <Text>{item.body}</Text>
                      </p>
                      {image.kind === "soap" && (
                        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:flex sm:flex-wrap sm:gap-x-6">
                          {t.inside.rices.map((rice, r) => (
                            <li key={rice} className="flex items-center gap-2.5 text-small">
                              <span aria-hidden className="grain h-6 w-3.5 shrink-0" style={{ background: soapColors[r] }} />
                              {rice}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* 05 บรรจุภัณฑ์ */}
        <section className="bg-husk lg:grid lg:grid-cols-2">
          <div className="relative aspect-[5/4] lg:aspect-auto lg:min-h-[38rem]">
            <Image src="/images/cloth-knot.webp" alt={t.wrap.alt} fill sizes="(min-width: 64rem) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="half half-right self-center py-16 lg:py-24">
            <Heading hand={t.wrap.hand} title={t.wrap.title} />
            <div className="mt-6 space-y-4">
              <Paragraphs items={t.wrap.paragraphs} />
            </div>
          </div>
        </section>

        {/* คำถามที่พบบ่อย */}
        <section className="py-20 lg:py-28">
          <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <Heading title={t.faq.title} />
            <div className="divide-y divide-husk border-y border-husk">
              {t.faq.items.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lead [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <svg aria-hidden viewBox="0 0 20 20" className="size-5 shrink-0 transition-transform group-open:rotate-45">
                      <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </summary>
                  <p className="max-w-[38rem] pb-6">
                    <Text>{faq.a}</Text>
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 06 ปิดท้ายและติดต่อ */}
        <section id="contact" className="overflow-hidden bg-band pt-16 pb-20 text-black lg:py-28">
          <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <Heading hand={t.closing.hand} title={t.closing.title} />
              <div className="mt-5 max-w-[34rem] space-y-4">
                <Paragraphs items={t.closing.paragraphs} />
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={contact.line} className="btn btn-main hover:bg-black hover:text-cream">
                  {t.closing.order}
                </a>
                <a href="#corporate" className="btn btn-second">
                  {t.closing.corporate}
                </a>
              </div>
              <Image src="/images/dancers.svg" alt="" width={276} height={250} unoptimized className="mt-10 hidden h-auto w-72 lg:block" />
            </div>
            <div className="self-start bg-cream p-6 text-ink sm:p-10">
              <h3 className="text-item">{t.contact.title}</h3>
              <a href={contact.line} className="btn btn-main mt-5 w-full px-2">
                {t.hero.line}
              </a>
              <dl className="mt-6 divide-y divide-husk">
                {[
                  { label: t.contact.phone, text: contact.phone, href: contact.tel },
                  { label: "Facebook", text: "CosmosAndHarmony", href: contact.facebook },
                  { label: "Instagram", text: "CosmosAndHarmony", href: contact.instagram },
                  { label: t.contact.website, text: "CosmosAndHarmony.com", href: contact.website },
                ].map((row) => (
                  <div key={row.label} className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <dt className="text-small text-bark">{row.label}</dt>
                    <dd>
                      <a href={row.href} className="inline-block py-3 underline decoration-earth underline-offset-4 hover:decoration-ink">
                        {row.text}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
              <div id="corporate" className="mt-8 scroll-mt-28 border-t-2 border-ink pt-6">
                <h3 className="text-item">{t.contact.corporateTitle}</h3>
                <p className="mt-2">
                  <Text>{t.contact.corporateBody}</Text>
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <a href={contact.line} className="btn btn-second px-4">
                    {t.contact.corporateLine}
                  </a>
                  <a href={contact.tel} className="btn btn-second px-4">
                    {t.contact.corporateCall}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink py-10 text-cream">
        <div className="wrap flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Logo className="brightness-0 invert" />
            <span className="border-l border-earth pl-3 font-display text-small">
              {t.lang === "th" ? "ข้าวธรรมชาติ (Khao Thammachad)" : "Khao Thammachad"}
            </span>
          </div>
          <p className="text-small">© 2026 Cosmos &amp; Harmony</p>
        </div>
      </footer>
    </>
  );
}
