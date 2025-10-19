import './index.css'

const CommentItem = props => {
  const {commentDetails, toggleLike, deleteComment} = props
  const {id, name, comment, isLiked, date, initialClassName} = commentDetails

  const likeImgUrl = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'
  const likeClass = isLiked ? 'button liked' : 'button'

  const onLikeClick = () => {
    toggleLike(id)
  }

  const onDeleteClick = () => {
    deleteComment(id)
  }

  const initial = name ? name[0].toUpperCase() : ''

  return (
    <li className="comment-item">
      <div className="comment-header">
        <p className={`initial ${initialClassName}`}>{initial}</p>
        <div className="comment-details">
          <p className="username">{name}</p>
          <p className="date">{date} ago</p>
        </div>
      </div>
      <p className="comment-text">{comment}</p>
      <div className="comment-actions">
        <button className={likeClass} onClick={onLikeClick} type="button">
          <img src={likeImgUrl} alt="like" className="icon" />
          Like
        </button>
        <button
          className="button"
          onClick={onDeleteClick}
          type="button"
          data-testid="delete"
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            alt="delete"
            className="icon"
          />
        </button>
      </div>
    </li>
  )
}

export default CommentItem
