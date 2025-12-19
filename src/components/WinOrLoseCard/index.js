// Write your code here.
const WinOrLoseCard = props => {
  const {isWon, score, onClickPlayButton} = props

  const clickPlay = () => {
    onClickPlayButton()
  }

  return (
    <div className="lose-container">
      {score === 12 || isWon === true ? (
        <>
          <div>
            <h1 className="heading">You Won</h1>
            <p className="Para">Best Score</p>
            <p className="top-score">{score}</p>
            <p>/12</p>
            <button type="button" className="Play-btn" onClick={clickPlay}>
              Play Again
            </button>
          </div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/won-game-img.png"
            className="won-lose-img"
            alt="win or lose"
          />
        </>
      ) : (
        <>
          <div>
            <h1 className="heading">You Lose</h1>
            <p className="Para">Score</p>
            <p className="top-score">{score}/12</p>
            <button type="button" className="Play-btn" onClick={clickPlay}>
              Play Again
            </button>
          </div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/lose-game-img.png"
            className="won-lose-img"
            alt="win or lose"
          />
        </>
      )}
    </div>
  )
}

export default WinOrLoseCard
