import quizCompleteImg from '../assets/quiz-complete.png'
import QUESTIONS from '../question'

export default function Summary({ userAnswers }) {
  const skippedAnswerArr = userAnswers.filter(answer => answer === null)
  const correctAnswerArr = userAnswers.filter(
    (answer, i) => answer === QUESTIONS[i].answers[0]
  )

  const skippedAnswerPercent = Math.round(
    (skippedAnswerArr.length / QUESTIONS.length) * 100
  )
  const correctAnswerPercent = Math.round(
    (correctAnswerArr.length / QUESTIONS.length) * 100
  )

  const inCorrectAnswerPercent =
    100 - skippedAnswerPercent - correctAnswerPercent

  return (
    <div id="summary">
      <img src={quizCompleteImg} alt="Trophy icon" />
      <h2>Quiz completed!</h2>
      <div id="summary-stats">
        <p>
          <span className="number">{skippedAnswerPercent}%</span>
          <span className="text">skipped</span>
        </p>
        <p>
          <span className="number">{correctAnswerPercent}%</span>
          <span className="text">answered correctly</span>
        </p>
        <p>
          <span className="number">{inCorrectAnswerPercent}%</span>
          <span className="text">answered incorrectly</span>
        </p>
      </div>
      <ol>
        {userAnswers.map((answer, i) => {
          let classes = 'user-answer'

          if (answer === null) {
            classes += ' skipped'
          } else if (answer === QUESTIONS[i].answers[0]) {
            classes += ' correct'
          } else {
            classes += ' wrong'
          }

          return (
            <li key={i}>
              <h3>{i + 1}</h3>
              <p className="question">{QUESTIONS[i].text}</p>
              <p className={classes}>{answer ?? 'skipped'}</p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
