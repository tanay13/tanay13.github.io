import PostList from '../../components/PostList/PostList'
import { blogs } from '../../portfolio'
import { sortBlogsByDate } from '../../utils/blogs'
import './BlogsPage.css'

const BlogsPage = () => (
  <main className="blogs-page">
    <h1>Writing</h1>
    <p className="blogs-page__intro">
      Notes on systems, software, and whatever I&apos;m learning.
    </p>
    <PostList posts={sortBlogsByDate(blogs)} />
  </main>
)

export default BlogsPage
