import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import { contact, faqs, highlights, phone, price, products, riceSteps, soapRices } from "./content";

/** แบ่งหัวข้อเป็นวลีด้วย | (ใส่ " |" ถ้าต้องการเว้นวรรค) คำไทยจะได้ไม่ขาดกลางบรรทัด */
function Phrases({ text }: { text: string }) {
  return text.split("|").map((part) => (
    <Fragment key={part}>
      <span className="inline-block">{part.trim()}</span>
      {part.endsWith(" ") && " "}
    </Fragment>
  ));
}

/** คำที่ต้องอยู่บรรทัดเดียวกันเสมอ */
const keepTogether =
  /(Cosmos & Harmony|ข้าวกล้องหอมมะลิ|ข้าวธรรมชาติ|เชียงราย|หลายสายพันธุ์|สายพันธุ์|เจอราเนียม|ลูกจันทน์เทศ|เรียบง่าย|ระบบนิเวศ|เยื่อหุ้มเมล็ด|วิธีเพาะปลูก|ดูแลผิว|สิ่งแวดล้อม|ในนา(?!ม)|องค์กร|คร่าว ๆ|เล็ก ๆ)/;

function Thai({ children }: { children: string }) {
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

function Logo({ className = "" }: { className?: string }) {
  return (
    <Image src="/images/logo.png" alt="Cosmos & Harmony" width={189} height={58} className={`h-auto w-[104px] ${className}`} />
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-20 bg-cream">
        <div className="wrap flex items-center justify-between gap-4 py-3">
          <a href="#top" className="flex items-center gap-3">
            <Logo />
            <span className="border-l border-earth pl-3 font-display text-small leading-tight">ข้าวธรรมชาติ</span>
          </a>
          <a href={contact.line} className="btn btn-main min-h-11 px-5 py-2 text-small">
            ทักไลน์
          </a>
        </div>
      </header>

      <main id="top">
        {/* ส่วนหัว */}
        <section className="overflow-hidden">
          <div className="wrap grid items-center gap-7 pt-5 pb-16 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-14">
            <div className="relative z-10">
              <p className="mb-3 font-hand text-[2rem] leading-none text-bark lg:text-[2.5rem]" lang="en">
                Grains of Goodness
              </p>
              <h1 className="text-hero">
                <Phrases text="จากเมล็ดข้าว|สู่ของขวัญ|ที่หล่อเลี้ยงชีวิต" />
              </h1>
              <p className="mt-5 max-w-[34rem] text-lead"><Thai>{"Thai Rice Gift Set ชุดของขวัญจาก Cosmos & Harmony และข้าวธรรมชาติ เชียงราย มีทั้งข้าวไว้หุงกิน และของดูแลผิวจากข้าวไทย ห่อด้วยผ้าที่ใช้ต่อได้"}</Thai></p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={contact.line} className="btn btn-main">
                  ทักไลน์เลย @cosmosandharmony
                </a>
                <a href="#corporate" className="btn btn-second">
                  สอบถามของขวัญสำหรับองค์กร
                </a>
              </div>
            </div>
            <div className="parcel order-first lg:order-none">
              <Image
                src="/images/gift-wrapped.webp"
                alt="กล่องของขวัญห่อผ้าลายทางสีครีมน้ำตาล คาดด้วยสายสีแดงอมส้มของ Cosmos & Harmony"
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
        <section className="bg-paper py-20 lg:py-28">
          <div className="wrap">
            <h2 className="text-title">
              <Phrases text="ทำไมของขวัญ|ถึงเป็นข้าว" />
            </h2>
            <p className="mt-4 max-w-[38rem] text-lead"><Thai>{"ข้าวอยู่ในมื้ออาหารของเราทุกวัน และเป็นส่วนหนึ่งของภูมิปัญญาดูแลผิวของชาวเอเชียมานาน เราเลยชวนสองเรื่องนี้มาอยู่ในกล่องเดียวกัน"}</Thai></p>
            <div className="mt-14 grid gap-14 md:grid-cols-3 md:gap-10">
              {highlights.map((item) => (
                <article key={item.title} className="grid grid-cols-[6.5rem_1fr] items-start gap-6 md:block">
                  <div
                    className="grain relative ml-2 h-36 w-24 md:mb-10 md:h-60 md:w-40"
                    style={{ "--tilt": item.tilt } as CSSProperties}
                  >
                    <Image src={item.image} alt={item.alt} fill sizes="(min-width: 48rem) 400px, 240px" className="object-cover" />
                  </div>
                  <div>
                    <h3 className="text-item">
                      <Phrases text={item.title} />
                    </h3>
                    <p className="mt-2"><Thai>{item.body}</Thai></p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* เรื่องราวของข้าวธรรมชาติ */}
        <section className="py-20 lg:py-28">
          <div className="wrap">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
              <h2 className="text-title">
                <Phrases text="ข้าวที่ดี |เริ่มต้นจาก|ระบบนิเวศที่ดี" />
              </h2>
              <div className="space-y-4">
                <p><Thai>{"ข้าวธรรมชาติ จังหวัดเชียงราย คือชาวนา โรงสี และผู้ผลิตข้าวที่รวมตัวกันเพราะอยากส่งต่อข้าวที่ดี และดูแลทุกชีวิตที่อยู่ระหว่างทาง"}</Thai></p>
                <p><Thai>{"พวกเขาใส่ใจตั้งแต่ดิน น้ำ สิ่งมีชีวิตเล็ก ๆ ในนา ไปจนถึงสุขภาพของคนปลูก และช่วยกันปรับวิธีเพาะปลูกจากการใช้สารเคมี ไปสู่ทางที่เป็นมิตรกับธรรมชาติมากขึ้น"}</Thai></p>
              </div>
            </div>
            <ol className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
              {riceSteps.map((step) => (
                <li key={step.name}>
                  <Image
                    src={step.image}
                    alt={`ภาพวาดชาวนา: ${step.body}`}
                    width={step.width}
                    height={step.height}
                    sizes="(min-width: 64rem) 270px, 45vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <h3 className="mt-4 text-item">{step.name}</h3>
                  <p className="text-small">{step.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-small text-bark"><Thai>{"ภาพวาดเล่าวิถีทำนาแบบดั้งเดิม จาก Cosmos & Harmony"}</Thai></p>
          </div>
        </section>

        {/* สินค้าในชุด */}
        <section id="inside" className="bg-paper py-20 lg:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="text-title">
                <Phrases text="เปิดกล่องมา|เจออะไรบ้าง" />
              </h2>
              <Image
                src="/images/gift-open.webp"
                alt="กล่อง Thai Rice Gift Set เปิดให้เห็นข้าวกล้อง สบู่ ครีมบำรุงมือ และน้ำมันบำรุงผิว"
                width={1063}
                height={1051}
                sizes="(min-width: 64rem) 510px, 90vw"
                className="mt-8 h-auto w-full"
              />
              <div className="mt-8">
                <p className="font-display text-item">Thai Rice Gift Set</p>
                <p className="font-display text-title">ชุดละ {price}</p>
                <p className="mt-1"><Thai>{"ทักไลน์เพื่อสั่งซื้อและเช็กจำนวนที่มี"}</Thai></p>
                <a href={contact.line} className="btn btn-main mt-5 w-full sm:w-auto">
                  ทักไลน์เลย @cosmosandharmony
                </a>
              </div>
            </div>

            <ul className="divide-y divide-husk border-y border-husk">
              {products.map((item) => (
                <li key={item.name} className={`grid gap-5 py-8 ${item.soap ? "" : "grid-cols-[7rem_1fr] sm:grid-cols-[11rem_1fr] sm:gap-8"}`}>
                  {item.soap ? (
                    <Image src={item.image} alt={item.alt} width={1976} height={528} sizes="(min-width: 64rem) 590px, 90vw" className="h-auto w-full" />
                  ) : (
                    <div className={`relative ${item.wide ? "aspect-[550/485]" : "aspect-[4/5]"}`}>
                      <Image src={item.image} alt={item.alt} fill sizes="(min-width: 40rem) 176px, 112px" className="object-cover" />
                    </div>
                  )}
                  <div>
                    <h3 className="text-item">{item.name}</h3>
                    <p className="text-small text-bark">
                      <span lang="en">{item.english}</span>, {item.size}
                    </p>
                    <p className="mt-3"><Thai>{item.body}</Thai></p>
                    {item.soap && (
                      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:flex sm:flex-wrap sm:gap-x-6">
                        {soapRices.map((rice) => (
                          <li key={rice.name} className="flex items-center gap-2.5 text-small">
                            <span aria-hidden className="grain h-6 w-3.5 shrink-0" style={{ background: rice.color }} />
                            {rice.name}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ผ้าห่อ */}
        <section className="bg-husk lg:grid lg:grid-cols-2">
          <div className="relative aspect-[5/4] lg:aspect-auto lg:min-h-[36rem]">
            <Image src="/images/cloth-knot.webp" alt="ผ้าห่อของขวัญผูกเป็นปมทับสายคาดสีแดง" fill sizes="(min-width: 64rem) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="mx-auto w-[min(100%-2.5rem,34rem)] self-center py-16">
            <h2 className="text-title">
              <Phrases text="แกะกล่องแล้ว |ผ้ายังใช้ต่อได้" />
            </h2>
            <p className="mt-5"><Thai>{"เก็บไว้ห่อของขวัญชิ้นต่อไป ใช้รองของบนโต๊ะ หรือเอาไปทำอย่างอื่นตามใจผู้รับ ความสุขของการให้เลยไม่จบลงตอนเปิดกล่อง"}</Thai></p>
            <p className="mt-5 font-semibold"><Thai>{"มอบเป็นของขวัญปีใหม่ แทนคำขอบคุณ ให้คนสำคัญ หรือให้ลูกค้าและพนักงานขององค์กร"}</Thai></p>
          </div>
        </section>

        {/* คำถามที่พบบ่อย */}
        <section className="py-20 lg:py-28">
          <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <h2 className="text-title">คำถามที่พบบ่อย</h2>
            <div className="divide-y divide-husk border-y border-husk">
              {faqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lead [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <svg aria-hidden viewBox="0 0 20 20" className="size-5 shrink-0 transition-transform group-open:rotate-45">
                      <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </summary>
                  <p className="max-w-[38rem] pb-6"><Thai>{faq.a}</Thai></p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ติดต่อเรา */}
        <section id="contact" className="overflow-hidden bg-band pt-16 pb-20 lg:py-28">
          <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-title">
                <Phrases text="อยากส่งต่อ|ความปรารถนาดีให้ใคร |ทักมาคุยกัน" />
              </h2>
              <Image src="/images/dancers.svg" alt="" width={276} height={250} unoptimized className="mt-6 h-auto w-56 lg:w-96" />
            </div>
            <div className="bg-cream p-6 sm:p-10">
              <h3 className="text-item">ติดต่อเรา</h3>
              <a href={contact.line} className="btn btn-main mt-5 w-full px-3">
                ทักไลน์เลย @cosmosandharmony
              </a>
              <dl className="mt-6 divide-y divide-husk">
                {[
                  { label: "โทร", text: phone, href: contact.tel },
                  { label: "Facebook", text: "CosmosAndHarmony", href: contact.facebook },
                  { label: "Instagram", text: "CosmosAndHarmony", href: contact.instagram },
                  { label: "เว็บไซต์", text: "CosmosAndHarmony.com", href: contact.website },
                ].map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4">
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
                <h3 className="text-item">ของขวัญสำหรับองค์กร</h3>
                <p className="mt-2"><Thai>{"บอกจำนวนชุด วันที่ต้องใช้ และงบต่อชุดคร่าว ๆ มาทางไลน์ หรือโทรคุยกันก่อนก็ได้"}</Thai></p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <a href={contact.line} className="btn btn-second px-4">
                    ทักไลน์
                  </a>
                  <a href={contact.tel} className="btn btn-second px-4">
                    โทร {phone}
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
            <span className="border-l border-earth pl-3 font-display text-small">ข้าวธรรมชาติ (Khao Thammachad)</span>
          </div>
          <p className="text-small">© 2026 Cosmos &amp; Harmony</p>
        </div>
      </footer>
    </>
  );
}
