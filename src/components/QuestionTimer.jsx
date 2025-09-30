import { useEffect, useState } from 'react'

export default function ({ timer, onTimeout, answerState }) {
  const [remainingTime, setRemainingTime] = useState(timer)
  const isAnswered = answerState === '' ? false : true

  useEffect(() => {
    if (!isAnswered) return
    setRemainingTime(1500)
  }, [isAnswered])

  useEffect(() => {
    const timeout = setTimeout(onTimeout, timer)

    return () => {
      clearTimeout(timeout)
    }
  }, [timer, onTimeout])

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime(prevTime => prevTime - 100)
    }, 100)
    return () => {
      clearInterval(interval)
    }
  }, [isAnswered])

  return (
    <progress
      className={isAnswered ? 'answered' : ''}
      id="question-time"
      value={remainingTime}
      max={isAnswered ? 1500 : timer}
    ></progress>
  )
}
