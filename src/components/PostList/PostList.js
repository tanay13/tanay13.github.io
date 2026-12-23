import { Link } from 'react-router-dom'
import { formatBlogDate } from '../../utils/blogs'
import './PostList.css'

const PostList = ({ posts }) => (
  <ul className="posts">
    {posts.map(({ title, description, url, date, platform, isExternal }) => (
      <li key={url}>
        <h3>
          {isExternal ? (
            <a href={url} target="_blank" rel="noreferrer">
              {title}
            </a>
          ) : (
            <Link to={url}>{title}</Link>
          )}
        </h3>
        <p>{description}</p>
        <p className="posts__meta">
          {formatBlogDate(date)}
          {isExternal && `, on ${platform}`}
        </p>
      </li>
    ))}
  </ul>
)

export default PostList
