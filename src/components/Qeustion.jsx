import QuestionTimer from './QuestionTimer'
import Answers from './Answers'
import { useState } from 'react'

export default function Qeustion({ index, setUserAnswers, QUESTIONS }) {
  const [answerState, setAnswerState] = useState('')

  function handleSelectAnswer(selectedAnswer) {
    if (selectedAnswer === QUESTIONS[index].answers[0]) {
      setAnswerState('correct')
    } else {
      setAnswerState('wrong')
    }

    setTimeout(() => {
      setUserAnswers(prevUserAnswers => [...prevUserAnswers, selectedAnswer])
      setAnswerState('')
    }, 1500)
  }

  function handleSkipAnswer() {
    setUserAnswers(prevUserAnswers => [...prevUserAnswers, null])
  }

  return (
    <>
      <QuestionTimer
        timer={5000}
        onTimeout={handleSkipAnswer}
        answerState={answerState}
      />
      <h2>{QUESTIONS[index].text}</h2>
      <Answers
        QUESTIONS={QUESTIONS}
        index={index}
        onSelect={handleSelectAnswer}
        answerState={answerState}
      />
    </>
  )
}
