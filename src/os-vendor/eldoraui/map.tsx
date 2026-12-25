"use client"

import { motion } from "motion/react"
import sample3 from "../../assets/sample-3.jpeg"
import sample4 from "../../assets/sample-4.jpeg"
import sample5 from "../../assets/sample-5.jpeg"
import sample6 from "../../assets/sample-6.jpeg"

function Marker({
  src,
  top,
  offset,
  delay,
}: {
  src: string
  top: number
  offset: number
  delay: number
}) {
  return (
    <motion.div
      variants={{
        idle: { scale: 0.9, opacity: 1, y: 0 },
        active: { y: [-12, 0, 3, 0], scale: [0.85, 1], opacity: [0.85, 1] },
      }}
      transition={{ duration: 0.25, delay, ease: "easeOut" }}
      style={{ "--offset": `${offset}px`, top } as React.CSSProperties}
      className="absolute left-[calc(50%+var(--offset))] size-[32px] drop-shadow-[0_3px_1px_rgba(0,0,0,.25)]"
    >
      <svg fill="none" viewBox="0 0 38 38" className="absolute size-full">
        <path
          d="M29.607 5.193c5.858 5.857 5.858 15.355 0 21.213l-9.9 9.9-.707.706-.708-.708-9.899-9.898c-5.857-5.858-5.857-15.356 0-21.213 5.858-5.858 15.356-5.858 21.214 0Z"
          className="fill-sky-400/20"
        />
        <path
          d="m28.9 25.698-9.9 9.9-9.9-9.9C3.634 20.232 3.634 11.367 9.1 5.9 14.569.432 23.433.432 28.9 5.9c5.467 5.468 5.467 14.332 0 19.8Z"
          className="fill-white"
        />
      </svg>
      <img
        alt=""
        src={src}
        className="absolute top-[3px] left-[6px] size-5 rounded-full object-cover"
      />
    </motion.div>
  )
}

export function Map() {
  return (
    <motion.div
      initial="idle"
      whileHover="active"
      variants={{ idle: {}, active: {} }}
      aria-hidden="true"
      className="relative size-full min-h-[120px] overflow-hidden rounded-lg bg-slate-950"
      style={{
        backgroundImage:
          "radial-gradient(rgba(56,189,248,0.28) 1px, transparent 1px), radial-gradient(circle at 50% 45%, rgba(56,189,248,0.16), transparent 65%)",
        backgroundSize: "14px 14px, 100% 100%",
      }}
    >
      <div className="absolute inset-0">
        <Marker src={sample3} top={22} offset={-78} delay={0.05} />
        <Marker src={sample4} top={48} offset={-16} delay={0.12} />
        <Marker src={sample5} top={28} offset={42} delay={0.2} />
        <Marker src={sample6} top={66} offset={24} delay={0.28} />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-slate-950 to-transparent" />
    </motion.div>
  )
}
