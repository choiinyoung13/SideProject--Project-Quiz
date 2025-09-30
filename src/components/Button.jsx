import { useState } from 'react'

export default function Button({ answer, onSelect, answerState }) {
  const [isClicked, setIsClicked] = useState(false)

  function handleClickButton(e) {
    setIsClicked(true)
    onSelect(answer)
  }

  return (
    <button
      value={answer}
      className={isClicked ? answerState : ''}
      onClick={handleClickButton}
      disabled={answerState}
    >
      {answer}
    </button>
  )
}
