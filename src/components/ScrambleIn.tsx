import { useEffect, useState, useRef } from 'react'

const CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><'

interface ScrambleInProps {
  text: string
  delay: number
  triggered: boolean
}

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)]
}

export default function ScrambleIn({ text, delay, triggered }: ScrambleInProps) {
  const [display, setDisplay] = useState('')
  const [started, setStarted] = useState(false)
  const frameRef = useRef(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (!triggered) {
      setDisplay('')
      setStarted(false)
      return
    }

    const timeout = setTimeout(() => {
      setStarted(true)
      frameRef.current = 0

      intervalRef.current = setInterval(() => {
        frameRef.current += 1
        const revealed = Math.floor(frameRef.current * 0.5)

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
          } else if (i < revealed + 3) {
            result += randomChar()
          }
        }
        setDisplay(result)
      }, 25)
    }, delay)

    return () => {
      clearTimeout(timeout)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [triggered, delay, text])

  if (!started) {
    return <span>&nbsp;</span>
  }

  return <span>{display}</span>
}
