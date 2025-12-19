// Write your code here.
import './index.css'

const NavBar = props => {
  const {score, topScore, result} = props
  return (
    <nav className="navbar">
      <div className="sub-nav-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji logo"
          className="emoji-logo"
        />
        <h1 className="nav-headings">Emoji Game</h1>
      </div>
      {result ? (
        <>
          <p className="score">Score: {score}</p>
          <p className="score">Top Score: {topScore}</p>
        </>
      ) : null}
    </nav>
  )
}

export default NavBar
