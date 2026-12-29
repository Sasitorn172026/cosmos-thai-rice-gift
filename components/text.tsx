import { Fragment } from "react";

/** แบ่งหัวข้อเป็นวลีด้วย | (ใส่ " |" ถ้าต้องการเว้นวรรค) คำไทยจะได้ไม่ขาดกลางบรรทัด */
export function Phrases({ text }: { text: string }) {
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

export function Text({ children }: { children: string }) {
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
