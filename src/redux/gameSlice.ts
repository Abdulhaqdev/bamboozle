import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import defaultQuestions from '../data/questions'

type Team = { id: number; name: string; score: number }

const initialState = {
  game: {
    questions: defaultQuestions,
    teams: [
      { id: 1, name: 'Team 1', score: 0 },
      { id: 2, name: 'Team 2', score: 0 },
    ] as Team[],
    currentTeamIndex: 0,
    usedQuestionIds: [] as number[],
  },
}

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    finishRound: (
      state,
      action: PayloadAction<{
        questionId: number
        points: number
        awardPoints: boolean
      }>,
    ) => {
      const { questionId, points, awardPoints } = action.payload
      if (awardPoints) {
        const team = state.game.teams[state.game.currentTeamIndex]
        team.score += points
      }
      state.game.currentTeamIndex =
        (state.game.currentTeamIndex + 1) % state.game.teams.length
      if (!state.game.usedQuestionIds.includes(questionId)) {
        state.game.usedQuestionIds.push(questionId)
      }
    },
  },
})

export const { finishRound } = gameSlice.actions
export default gameSlice.reducer
