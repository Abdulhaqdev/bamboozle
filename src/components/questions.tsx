import { useState } from 'react'
import { useSelector } from 'react-redux'
import { QuestionModal, type QuestionModalData } from './QuestionModal'
import type { RootState } from '../redux/store'

const MAX_QUESTION_CARDS = 16

type OpenModal = {
  question: QuestionModalData
  order: number
}

export const Questions = () => {
  const { game } = useSelector((state: RootState) => state.game)
  const visibleQuestions = game.questions.slice(0, MAX_QUESTION_CARDS)
  const usedSet = new Set(game.usedQuestionIds)
  const [modal, setModal] = useState<OpenModal | null>(null)

  return (
    <section className="questions-board" aria-label="Savollar ro'yxati">
      <h2 className="questions-board__title">Savollar</h2>
      <div className="questions-board__grid">
        {visibleQuestions.map((question, index) => {
          const used = usedSet.has(question.id)
          return (
            <button
              key={question.id}
              type="button"
              className={
                used
                  ? 'question-card question-card--used'
                  : 'question-card'
              }
              disabled={used}
              onClick={() =>
                setModal({ question, order: index + 1 })
              }
              aria-label={
                used
                  ? `Savol ${index + 1} — ishlatilgan`
                  : `Savol ${index + 1} — ochish`
              }
            >
              <span className="question-card__number" aria-hidden="true">
                {index + 1}
              </span>
            </button>
          )
        })}
      </div>

      {modal ? (
        <QuestionModal
          open
          order={modal.order}
          question={modal.question}
          onClose={() => setModal(null)}
        />
      ) : null}
    </section>
  )
}
