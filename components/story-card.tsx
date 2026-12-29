import Image from "next/image";
import { soapColors, type Content } from "@/content/shared";
import { Phrases, Text } from "./text";

type Card = Content["card"];

// ขนาดทุกอย่างบนการ์ดเป็น em ของการ์ดเอง การ์ดจึงย่อขยายทั้งใบโดยหน้าตาไม่เปลี่ยน

function CardLogo({ className = "" }: { className?: string }) {
  return <Image src="/images/logo.png" alt="Cosmos & Harmony" width={189} height={58} className={`h-auto ${className}`} />;
}

function CardItem({ name, size, children }: { name: string; size?: string; children?: React.ReactNode }) {
  return (
    <div>
      <p className="font-display font-medium" lang="en">
        {name}
        {size && (
          <>
            {" "}
            <span className="font-normal whitespace-nowrap">| {size}</span>
          </>
        )}
      </p>
      {children}
    </div>
  );
}

function Label({ children }: { children: string }) {
  return (
    <p className="postcard-label" lang="en">
      {children}
    </p>
  );
}

function FrontCopy({ front }: { front: Card["front"] }) {
  return (
    <>
      <div className="space-y-[0.5em]">
        {front.paragraphs.map((item) => (
          <p key={item}>
            <Text>{item}</Text>
          </p>
        ))}
      </div>
      <p className="mt-[0.45em] font-hand text-[1.95em] leading-none" lang="en">
        {front.wish}
      </p>
    </>
  );
}

function BackCopy({ back, riceClass }: { back: Card["back"]; riceClass: string }) {
  return (
    <>
      <div className="space-y-[0.35em]">
        <Label>Nourish Within</Label>
        <CardItem name={back.within.name} size={back.within.size}>
          <p>
            <Text>{back.within.body}</Text>
          </p>
        </CardItem>
      </div>
      <hr className="my-[1em] border-t-[0.2em] border-black" />
      <div className="space-y-[0.5em]">
        <Label>Care Beyond</Label>
        <CardItem name={back.soap.name}>
          {back.soap.body && <p>{back.soap.body}</p>}
          <ul className={`mt-[0.35em] grid gap-x-[0.8em] gap-y-[0.5em] ${riceClass}`}>
            {back.soap.rices.map((rice, i) => (
              <li key={rice.name} className="flex items-center gap-[0.5em]">
                <span aria-hidden className="grain h-[1.7em] w-[1em] shrink-0" style={{ background: soapColors[i] }} />
                <span className="text-[0.92em] leading-tight">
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
      <div className="mt-[0.9em]">
        <Label>Wrapped with Care</Label>
        <p className="mt-[0.2em]">
          <Text>{back.wrapped}</Text>
        </p>
      </div>
      <div className="mt-[0.9em]">
        <p className="font-display font-medium" lang="en">
          {back.discover}
        </p>
        {back.discoverSub && (
          <p>
            <Text>{back.discoverSub}</Text>
          </p>
        )}
      </div>
    </>
  );
}

function Side({
  label,
  read,
  copy,
  className,
  children,
}: {
  label: string;
  read: string;
  copy: React.ReactNode;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="w-full max-w-[36rem]">
      <div className="postcard-frame">
        <div className={`postcard ${className}`}>{children}</div>
      </div>
      <figcaption className="mt-4">
        <details className="group">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-small [&::-webkit-details-marker]:hidden">
            <span>{label}</span>
            <span className="font-semibold underline decoration-earth underline-offset-4 group-open:decoration-ink">{read}</span>
          </summary>
          <div className="mt-2 border-t border-husk pt-5">{copy}</div>
        </details>
      </figcaption>
    </figure>
  );
}

/** การ์ดหน้า-หลัง สัดส่วน 11 x 14.5 ซม. จัดวางตามโปสการ์ดของแบรนด์ */
export function StoryCard({ card }: { card: Card }) {
  const { front, back } = card;
  return (
    <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
      <Side label={card.frontLabel} read={card.read} copy={<FrontCopy front={front} />} className="p-[2.2em]">
        <div className="relative min-h-0 grow overflow-hidden bg-band text-black">
          <Image
            src="/images/harvest-ink.webp"
            alt=""
            width={1274}
            height={836}
            sizes="(min-width: 64rem) 500px, 90vw"
            className="absolute inset-x-0 top-[11.4em] h-auto w-full"
          />
          <Image
            src="/images/heart-figure.svg"
            alt=""
            width={98}
            height={140}
            unoptimized
            className="absolute top-[6.6em] right-[8%] h-auto w-[5.6em]"
          />
          <div className="absolute inset-x-[1.8em] top-[1.4em]">
            <p className="postcard-label leading-snug" lang="en">
              Grains of Goodness
              <br />
              Thai Rice Gift Set
            </p>
            <h3 className="mt-[0.3em] max-w-[11.5em] text-[2.15em] leading-[1.35]">
              <Phrases text={front.title} />
            </h3>
          </div>
        </div>
        <div className="mt-[1.1em]">
          <FrontCopy front={front} />
        </div>
        <div className="mt-[1.2em] flex items-end justify-between">
          <CardLogo className="w-[11em]" />
          <p className="leading-snug" lang="en">
            Cosmos &amp; Harmony
            <br />× Khao Thammachad
          </p>
        </div>
      </Side>

      <Side
        label={card.backLabel}
        read={card.read}
        copy={<BackCopy back={back} riceClass="grid-cols-2" />}
        className="postcard-back px-[2.2em] pt-[1.8em] pb-[1.8em]"
      >
        <div className="flex items-start justify-between gap-[1.5em]">
          <div className="pt-[0.4em]">
            <h3 className="text-[2.15em] leading-[1.35]" lang="en">
              {back.heading}
            </h3>
            {back.sub && (
              <p className="mt-[0.3em]">
                <Text>{back.sub}</Text>
              </p>
            )}
          </div>
          <Image src="/images/stamp.webp" alt="" width={127} height={197} unoptimized className="h-auto w-[5.4em] shrink-0" />
        </div>
        <div className="mt-[0.3em]">
          <BackCopy back={back} riceClass="grid-cols-[auto_auto_auto_auto] justify-between" />
        </div>
        <p className="mt-[0.35em] font-hand text-[1.95em] leading-none" lang="en">
          {back.share}
        </p>
        <CardLogo className="mx-auto mt-auto w-[8em]" />
      </Side>
    </div>
  );
}
