"use client"

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

const VIEWBOX_WIDTH = 1858

export function SiteFooterInteractiveLogotype() {
  const shouldReduceMotion = useReducedMotion()

  const gradientX1Raw = useMotionValue(0.5)
  const gradientX1 = useSpring(
    useTransform(gradientX1Raw, [0, 1], [0, VIEWBOX_WIDTH]),
    {
      stiffness: 150,
      damping: 25,
    }
  )

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return

    const containerRect = event.currentTarget.getBoundingClientRect()
    gradientX1Raw.set(
      (event.clientX - containerRect.left) / containerRect.width
    )
  }

  const handleMouseLeave = () => {
    if (shouldReduceMotion) return
    gradientX1Raw.set(0.5)
  }

  return (
    <div className="screen-line-bottom after:z-1 after:bg-foreground/15">
      <div
        className="overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="flex w-full translate-y-[22%] items-center justify-center">
          <svg
            className="container size-full"
            viewBox="0 0 1858 258"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M1 65H161V97H129V129H97V97H1ZM65 129H97V161H65ZM33 161H65V193H33ZM1 193H33V225H161V257H1ZM193 65H225V225H193ZM321 65H353V257H225V225H321ZM385 1H417V65H513V97H417V257H385ZM513 97H545V257H513ZM609 65H737V257H705V225H673V193H705V97H609ZM577 97H609V225H577ZM609 225H673V257H609ZM769 1H865V33H801V225H865V257H769ZM865 193H897V225H865ZM897 65H929V193H897ZM865 33H897V65H865ZM1025 65H1185V97H1153V129H1121V97H1025ZM1089 129H1121V161H1089ZM1057 161H1089V193H1057ZM1025 193H1057V225H1185V257H1025ZM1249 65H1377V257H1345V225H1313V193H1345V97H1249ZM1217 97H1249V225H1217ZM1249 225H1313V257H1249ZM1409 1H1441V65H1537V97H1441V257H1409ZM1537 97H1569V257H1537ZM1633 1H1665V33H1633ZM1601 65V97H1633V257H1665V65H1601ZM1697 1H1793V33H1729V225H1793V257H1697ZM1793 193H1825V225H1793ZM1825 65H1857V193H1825ZM1793 33H1825V65H1793Z"
              fill="url(#paint0_linear_1145_73)"
            />
            <path
              className="stroke-foreground/10"
              d="M1 65H161V97H129V129H97V97H1ZM65 129H97V161H65ZM33 161H65V193H33ZM1 193H33V225H161V257H1ZM193 65H225V225H193ZM321 65H353V257H225V225H321ZM385 1H417V65H513V97H417V257H385ZM513 97H545V257H513ZM609 65H737V257H705V225H673V193H705V97H609ZM577 97H609V225H577ZM609 225H673V257H609ZM769 1H865V33H801V225H865V257H769ZM865 193H897V225H865ZM897 65H929V193H897ZM865 33H897V65H865ZM1025 65H1185V97H1153V129H1121V97H1025ZM1089 129H1121V161H1089ZM1057 161H1089V193H1057ZM1025 193H1057V225H1185V257H1025ZM1249 65H1377V257H1345V225H1313V193H1345V97H1249ZM1217 97H1249V225H1217ZM1249 225H1313V257H1249ZM1409 1H1441V65H1537V97H1441V257H1409ZM1537 97H1569V257H1537ZM1633 1H1665V33H1633ZM1601 65V97H1633V257H1665V65H1601ZM1697 1H1793V33H1729V225H1793V257H1697ZM1793 193H1825V225H1793ZM1825 65H1857V193H1825ZM1793 33H1825V65H1793Z"
              strokeWidth="2"
            />
            <defs>
              <motion.linearGradient
                id="paint0_linear_1145_73"
                x1={gradientX1}
                y1="1"
                x2="929"
                y2="257"
                gradientUnits="userSpaceOnUse"
              >
                <stop
                  offset="0.35"
                  stopColor="var(--foreground)"
                  stopOpacity="0"
                />
                <stop offset="1" stopColor="var(--foreground)" />
              </motion.linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-1/2 hidden h-px w-[50%] max-w-full -translate-x-1/2 dark:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(255, 255, 255, 0) 0%, rgba(228, 228, 231, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
        }}
        aria-hidden
      />
    </div>
  )
}
