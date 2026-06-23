import { useState, useEffect, useRef } from 'react'

export function useTypewriter(text, { speed = 22, enabled = false, onComplete } = {}) {
  const [displayed, setDisplayed] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useEffect(() => {
    if (!enabled || !text) {
      setDisplayed('')
      setIsTyping(false)
      return
    }

    setIsTyping(true)
    setDisplayed('')
    let index = 0

    const intervalId = setInterval(() => {
      index += 1
      setDisplayed(text.slice(0, index))

      if (index >= text.length) {
        clearInterval(intervalId)
        setIsTyping(false)
        onCompleteRef.current?.(text)
      }
    }, speed)

    return () => clearInterval(intervalId)
  }, [text, speed, enabled])

  return { displayed, isTyping }
}
