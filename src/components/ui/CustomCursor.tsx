"use client"
import { useEffect, useRef } from "react"

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0 })
  const smoothPos = useRef({ x: 0, y: 0 })
  const rafId = useRef<number>(0)
  const isHovering = useRef(false)

  useEffect(() => {
    document.body.classList.add("custom-cursor")

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      }
    }

    const onEnter = () => {
      isHovering.current = true
      cursorRef.current?.classList.add("scale-[2.5]", "opacity-50")
    }

    const onLeave = () => {
      isHovering.current = false
      cursorRef.current?.classList.remove("scale-[2.5]", "opacity-50")
    }

    const loop = () => {
      smoothPos.current.x += (pos.current.x - smoothPos.current.x) * 0.12
      smoothPos.current.y += (pos.current.y - smoothPos.current.y) * 0.12
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${smoothPos.current.x}px, ${smoothPos.current.y}px)`
      }
      rafId.current = requestAnimationFrame(loop)
    }

    rafId.current = requestAnimationFrame(loop)
    window.addEventListener("mousemove", onMove)

    const interactables = document.querySelectorAll("a, button, [data-cursor-hover]")
    interactables.forEach((el) => {
      el.addEventListener("mouseenter", onEnter)
      el.addEventListener("mouseleave", onLeave)
    })

    return () => {
      document.body.classList.remove("custom-cursor")
      cancelAnimationFrame(rafId.current)
      window.removeEventListener("mousemove", onMove)
      interactables.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter)
        el.removeEventListener("mouseleave", onLeave)
      })
    }
  }, [])

  return (
    <>
      {/* Outer ring — lagged */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 transition-[width,height,opacity,transform] duration-[50ms] ease-out"
        style={{ willChange: "transform" }}
      >
        <div className="h-8 w-8 rounded-full border border-dsg-binafsha-secondary mix-blend-difference" />
      </div>
      {/* Inner dot — instant */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-dsg-binafsha-secondary"
        style={{ willChange: "transform" }}
      />
    </>
  )
}
