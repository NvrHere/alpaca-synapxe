import { useEffect, useState, useRef } from 'react'

const CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><'

interface ScrambleTextProps {
  text: string
  isHovered: boolean
  className?: string
}

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)]
}

export default function ScrambleText({
  text,
  isHovered,
  className,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text)
  const frameRef = useRef(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    if (!isHovered) {
      setDisplay(text)
      return
    }

    frameRef.current = 0

    intervalRef.current = setInterval(() => {
      frameRef.current += 1
      // 4 frames per character
      const revealed = Math.floor(frameRef.current / 4)

      if (revealed >= text.length) {
        setDisplay(text)
        if (intervalRef.current) clearInterval(intervalRef.current)
        return
      }

      let result = ''
      for (let i = 0; i < text.length; i++) {
        if (text[i] === ' ') {
          result += ' '
        } else if (i < revealed) {
          result += text[i]
        } else {
          result += randomChar()
        }
      }
      setDisplay(result)
    }, 25)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isHovered, text])

  return <span className={className}>{display}</span>
}
