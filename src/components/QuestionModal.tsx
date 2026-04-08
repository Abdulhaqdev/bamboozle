import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { finishRound } from '../redux/gameSlice'
import type { AppDispatch, RootState } from '../redux/store'

export type QuestionModalData = {
  id: number
  text: string
  answer: string
  points: number
}

type Props = {
  open: boolean
  order: number
  question: QuestionModalData
  onClose: () => void
}

type Phase = 'question' | 'revealed'

export function QuestionModal({ open, order, question, onClose }: Props) {
  const dispatch = useDispatch<AppDispatch>()
  const activeTeam = useSelector((state: RootState) => {
    const { teams, currentTeamIndex } = state.game.game
    return teams[currentTeamIndex]
  })

  const [phase, setPhase] = useState<Phase>('question')

  useEffect(() => {
    if (open) setPhase('question')
  }, [open, question.id])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (phase === 'question') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, phase, onClose])

  if (!open) return null

  const resolve = (awardPoints: boolean) => {
    dispatch(
      finishRound({
        questionId: question.id,
        points: question.points,
        awardPoints,
      }),
    )
    onClose()
  }

  const backdropClick =
    phase === 'question' ? () => onClose() : undefined

  return (
    <div
      className="question-modal-backdrop"
      role="presentation"
      onClick={backdropClick}
    >
      <div
        className="question-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="question-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {phase === 'question' ? (
          <button
            type="button"
            className="question-modal__close"
            onClick={onClose}
            aria-label="Yopish"
          >
            ×
          </button>
        ) : null}

        <p className="question-modal__meta">
          Savol {order} · {question.points} ball
        </p>
        <p className="question-modal__turn">Navbat: {activeTeam.name}</p>

        <h2 id="question-modal-title" className="question-modal__question">
          {question.text}
        </h2>

        {phase === 'revealed' ? (
          <div className="question-modal__answer">
            <span className="question-modal__answer-label">Javob</span>
            <p className="question-modal__answer-text">{question.answer}</p>
          </div>
        ) : null}

        <div className="question-modal__actions">
          {phase === 'question' ? (
            <button
              type="button"
              className="question-modal__btn question-modal__btn--primary"
              onClick={() => setPhase('revealed')}
            >
              Tekshirish
            </button>
          ) : (
            <div className="question-modal__row">
              <button
                type="button"
                className="question-modal__btn question-modal__btn--danger"
                onClick={() => resolve(false)}
              >
                Oops
              </button>
              <button
                type="button"
                className="question-modal__btn question-modal__btn--success"
                onClick={() => resolve(true)}
              >
                Okay
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
