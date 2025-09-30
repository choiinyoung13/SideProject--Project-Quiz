import { useState } from 'react'
import QUESTIONS from '../question'
import Qeustion from './Qeustion'
import Summary from './Summary'

export default function Quiz() {
  const [userAnswers, setUserAnswers] = useState([])

  const activeQuestionIndex = userAnswers.length
  const quizIsComplete = activeQuestionIndex === QUESTIONS.length

  if (quizIsComplete) {
    return <Summary userAnswers={userAnswers} />
  }

  return (
    <div id="quiz">
      <div id="question">
        <Qeustion
          key={activeQuestionIndex}
          index={activeQuestionIndex}
          setUserAnswers={setUserAnswers}
          QUESTIONS={QUESTIONS}
        />
      </div>
    </div>
  )
}
