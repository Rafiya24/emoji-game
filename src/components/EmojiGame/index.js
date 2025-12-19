/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.
import {Component} from 'react'
import './index.css'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'

class EmojiGame extends Component {
  constructor(props) {
    super(props)
    const {emojisList} = props
    this.state = {
      list: emojisList,
      clickedEmojiList: [],
      score: 0,
      topScore: 0,
      result: true,
      isWon: false,
    }
  }

  setTopScoreAndFinishGame = topScore => {
    this.setState(prevState => ({
      topScore: topScore > prevState.topScore ? topScore : prevState.topScore,
      result: !prevState.result,
    }))
  }

  clickedEmoji = id => {
    const {clickedEmojiList} = this.state
    const {emojisList} = this.props
    const shuffledEmojisList = () => {
      console.log(emojisList)
      return emojisList.sort(() => Math.random() - 0.5)
    }

    this.setState({
      list: shuffledEmojisList(),
    })

    const isEmojiPresent = clickedEmojiList.includes(id)

    const clickedEmojiListLength = clickedEmojiList.length

    if (isEmojiPresent) {
      this.setTopScoreAndFinishGame(clickedEmojiListLength)
    } else {
      const newLength = clickedEmojiListLength + 1
      if (newLength === emojisList.length) {
        this.setTopScoreAndFinishGame(newLength)
        this.setState(prevState => ({
          isWon: prevState.isWon,
          result: false,
        }))
      }
      if (emojisList.length === clickedEmojiListLength) {
        this.setState(prevState => ({isWon: !prevState.isWon}))
      }
      this.setState(prevState => ({
        clickedEmojiList: [...prevState.clickedEmojiList, id],
        score: prevState.score + 1,
      }))
    }
  }

  onClickPlayButton = () => {
    this.setState(prevState => ({
      result: !prevState.result,
      clickedEmojiList: [],
      score: 0,
    }))
  }

  render() {
    const {list, score, topScore, result, isWon} = this.state

    return (
      <div className="bg-container">
        <div>
          <NavBar score={score} topScore={topScore} result={result} />
        </div>

        <ul className="ul-container">
          {result ? (
            list.map(each => (
              <EmojiCard
                key={each.id}
                details={each}
                clickedEmoji={this.clickedEmoji}
              />
            ))
          ) : (
            <WinOrLoseCard
              score={score}
              isWon={isWon}
              onClickPlayButton={this.onClickPlayButton}
            />
          )}
        </ul>
      </div>
    )
  }
}

export default EmojiGame
