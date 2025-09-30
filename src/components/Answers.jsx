import Button from './Button'
import { useRef } from 'react'

export default function Answers({ QUESTIONS, index, onSelect, answerState }) {
  const shuffledQuestions = useRef()

  if (!shuffledQuestions.current) {
    shuffledQuestions.current = [...QUESTIONS[index].answers]
    shuffledQuestions.current.sort(() => Math.random() - 0.5)
  }

  return (
    <ul id="answers">
      {shuffledQuestions.current.map(answer => (
        <li key={answer} className="answer">
          <Button
            answer={answer}
            onSelect={onSelect}
            answerState={answerState}
          />
        </li>
      ))}
    </ul>
  )
}
