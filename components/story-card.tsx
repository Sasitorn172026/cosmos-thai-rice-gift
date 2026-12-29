import Image from "next/image";
import { soapColors, type Content } from "@/content/shared";
import { Phrases, Text } from "./text";

function CardLogo({ className = "" }: { className?: string }) {
  return <Image src="/images/logo.png" alt="Cosmos & Harmony" width={189} height={58} className={`h-auto ${className}`} />;
}

function CardItem({ name, size, children }: { name: string; size?: string; children?: React.ReactNode }) {
  return (
    <div>
      <h5 className="font-display font-medium" lang="en">
        {name}
        {size && (
          <>
            {" "}
            <span className="font-normal whitespace-nowrap">| {size}</span>
          </>
        )}
      </h5>
      {children}
    </div>
  );
}

/** การ์ดหน้า-หลัง จัดวางตามโปสการ์ดของแบรนด์: ภาพใหญ่ โลโก้ด้านล่าง แสตมป์ และเส้นคั่น */
export function StoryCard({ card }: { card: Content["card"] }) {
  const { front, back } = card;
  return (
    <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-10">
      <figure className="flex flex-col">
        <div className="postcard flex grow flex-col p-4 sm:p-7">
          <div className="relative flex min-h-[27rem] flex-col justify-between overflow-hidden bg-band text-black sm:min-h-[32rem]">
            <div className="p-5 sm:p-8">
              <p className="postcard-label text-small leading-snug" lang="en">
                Grains of Goodness
                <br />
                Thai Rice Gift Set
              </p>
              <h3 className="mt-4 max-w-[9.5em] text-title">
                <Phrases text={front.title} />
              </h3>
            </div>
            <Image
              src="/images/heart-figure.svg"
              alt=""
              width={98}
              height={140}
              unoptimized
              className="absolute right-[9%] bottom-[43%] h-auto w-14 sm:w-20"
            />
            <Image src="/images/harvest-ink.webp" alt="" width={1274} height={836} sizes="(min-width: 64rem) 500px, 85vw" className="h-auto w-full" />
          </div>
          <div className="mt-6 grow space-y-3 text-small">
            {front.paragraphs.map((item) => (
              <p key={item}>
                <Text>{item}</Text>
              </p>
            ))}
            <p className="pt-3 font-hand text-hand" lang="en">
              {front.wish}
            </p>
          </div>
          <div className="mt-8 flex items-end justify-between gap-4">
            <CardLogo className="w-32 sm:w-40" />
            <p className="text-small leading-snug" lang="en">
              Cosmos &amp; Harmony
              <br />× Khao Thammachad
            </p>
          </div>
        </div>
        <figcaption className="mt-4 text-small text-bark">{card.frontLabel}</figcaption>
      </figure>

      <figure className="flex flex-col">
        <div className="postcard flex grow flex-col p-6 text-small sm:p-9">
          <div className="flex items-start justify-between gap-5">
            <div>
              <h3 className="text-title" lang="en">
                {back.heading}
              </h3>
              {back.sub && (
                <p className="mt-2">
                  <Text>{back.sub}</Text>
                </p>
              )}
            </div>
            <Image src="/images/stamp.webp" alt="" width={127} height={197} unoptimized className="h-auto w-20 shrink-0 sm:w-24" />
          </div>

          <h4 className="postcard-label mt-8" lang="en">
            Nourish Within
          </h4>
          <div className="mt-3">
            <CardItem name={back.within.name} size={back.within.size}>
              <p>
                <Text>{back.within.body}</Text>
              </p>
            </CardItem>
          </div>

          <hr className="my-8 border-t-[3px] border-black" />

          <h4 className="postcard-label" lang="en">
            Care Beyond
          </h4>
          <div className="mt-3 space-y-5">
            <CardItem name={back.soap.name}>
              {back.soap.body && <p>{back.soap.body}</p>}
              <ul className="mt-2 grid gap-x-4 gap-y-2 sm:grid-cols-2">
                {back.soap.rices.map((rice, i) => (
                  <li key={rice.name} className="flex items-center gap-2.5">
                    <span aria-hidden className="grain h-6 w-3.5 shrink-0" style={{ background: soapColors[i] }} />
                    <span className="leading-snug">
                      <span lang="en">{rice.name}</span>
                      {rice.sub && <span className="block">{rice.sub}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </CardItem>
            {back.care.map((item) => (
              <CardItem key={item.name} name={item.name} size={item.size}>
                <p>
                  <Text>{item.body}</Text>
                </p>
              </CardItem>
            ))}
          </div>

          <h4 className="postcard-label mt-8" lang="en">
            Wrapped with Care
          </h4>
          <p className="mt-2">
            <Text>{back.wrapped}</Text>
          </p>

          <div className="mt-8 grow">
            <p className="font-display font-medium" lang="en">
              {back.discover}
            </p>
            {back.discoverSub && (
              <p>
                <Text>{back.discoverSub}</Text>
              </p>
            )}
            <p className="mt-4 font-hand text-hand" lang="en">
              {back.share}
            </p>
          </div>
          <CardLogo className="mx-auto mt-10 w-28" />
        </div>
        <figcaption className="mt-4 text-small text-bark">{card.backLabel}</figcaption>
      </figure>
    </div>
  );
}
