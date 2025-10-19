import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import {formatDistanceToNow} from 'date-fns'

import CommentItem from '../CommentItem'

import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

class Comments extends Component {
  state = {
    commentsList: [],
    name: '',
    comment: '',
  }

  onChangeName = event => {
    this.setState({name: event.target.value})
  }

  onChangeComment = event => {
    this.setState({comment: event.target.value})
  }

  onAddComment = event => {
    event.preventDefault()
    const {name, comment} = this.state

    if (name !== '' && comment !== '') {
      const initialClassName = initialContainerBackgroundClassNames[
        Math.floor(Math.random() * initialContainerBackgroundClassNames.length)
      ]
      const newComment = {
        id: uuidv4(),
        name,
        comment,
        isLiked: false,
        date: formatDistanceToNow(new Date()),
        initialClassName,
      }

      this.setState(prevState => ({
        commentsList: [...prevState.commentsList, newComment],
        name: '',
        comment: '',
      }))
    }
  }

  toggleLike = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.map(comment =>
        comment.id === id
          ? {...comment, isLiked: !comment.isLiked}
          : comment,
      ),
    }))
  }

  deleteComment = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.filter(comment => comment.id !== id),
    }))
  }

  render() {
    const {commentsList, name, comment} = this.state

    return (
      <div className="app-container">
        <div className="comments-container">
          <h1 className="heading">Comments</h1>
          <div className="form-image-container">
            <form className="form" onSubmit={this.onAddComment}>
              <p className="form-description">Say something about 4.0 Technologies</p>
              <input
                type="text"
                className="input"
                placeholder="Your Name"
                value={name}
                onChange={this.onChangeName}
              />
              <textarea
                className="textarea"
                rows="6"
                placeholder="Your Comment"
                value={comment}
                onChange={this.onChangeComment}
              />
              <button type="submit" className="button">
                Add Comment
              </button>
            </form>
            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
              alt="comments"
              className="comments-image"
            />
          </div>
          <hr className="separator" />
          <p className="comments-count">
            <span className="count">{commentsList.length}</span> Comments
          </p>
          <ul className="comments-list">
            {commentsList.map(each => (
              <CommentItem
                key={each.id}
                commentDetails={each}
                toggleLike={this.toggleLike}
                deleteComment={this.deleteComment}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Comments
