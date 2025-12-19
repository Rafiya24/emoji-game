// Write your code here.
import './index.css'

const EmojiCard = props => {
  const {details, clickedEmoji} = props
  const {emojiName, emojiUrl, id} = details

  const onClickEmoji = () => {
    clickedEmoji(id)
  }

  return (
    <li className="list-item-container">
      <button type="button" className="emoji-btn">
        <img
          src={emojiUrl}
          alt={emojiName}
          className="emoji"
          onClick={onClickEmoji}
        />
      </button>
    </li>
  )
}

export default EmojiCard
