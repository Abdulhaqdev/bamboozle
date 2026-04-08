import '../App.css'
import '../styles/game-ui.css'
import { Header } from '../components/header'
import { Questions } from '../components/questions'

export function HomePage() {
  return (
    <section className="game-page">
      <Header />
      <Questions />
    </section>
  )
}
