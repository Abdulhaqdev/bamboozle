import { useSelector } from 'react-redux'
import type { RootState } from '../redux/store'

export const Header = () => {
  const { teams, currentTeamIndex } = useSelector(
    (state: RootState) => state.game.game,
  )
  return (
    <div className="team-scoreboard" role="region" aria-label="Jamoa ballari">
      {teams.map((team, index) => (
        <div
          key={team.id}
          className={
            index === currentTeamIndex
              ? 'team-scoreboard__card team-scoreboard__card--active'
              : 'team-scoreboard__card'
          }
        >
          <span className="team-scoreboard__name">{team.name}</span>
          {index === currentTeamIndex ? (
            <span className="team-scoreboard__badge">navbat</span>
          ) : null}
          <span className="team-scoreboard__score">{team.score}</span>
        </div>
      ))}
    </div>
  )
}
