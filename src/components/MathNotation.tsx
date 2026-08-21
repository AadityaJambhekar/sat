import type { ReactNode } from 'react'

export function Frac({ n, d }: { n: ReactNode; d: ReactNode }) {
  return (
    <span className="mx-0.5 inline-flex flex-col items-center align-middle text-center leading-none">
      <span className="px-1 pb-0.5">{n}</span>
      <span className="w-full border-t px-1 pt-0.5" style={{ borderColor: 'currentColor' }}>
        {d}
      </span>
    </span>
  )
}

export function Sup({ children }: { children: ReactNode }) {
  return <sup className="text-[0.7em]">{children}</sup>
}

export function Sub({ children }: { children: ReactNode }) {
  return <sub className="text-[0.7em]">{children}</sub>
}

export function Sqrt({ children }: { children: ReactNode }) {
  return (
    <span className="mx-0.5 inline-flex items-start align-middle">
      <span className="pr-0.5 text-[1.1em]">√</span>
      <span className="border-t px-0.5" style={{ borderColor: 'currentColor' }}>
        {children}
      </span>
    </span>
  )
}
