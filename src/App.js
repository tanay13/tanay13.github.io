import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import ScrollOnNavigate from './components/ScrollToTop/ScrollOnNavigate'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Projects from './components/Projects/Projects'
import PostList from './components/PostList/PostList'
import BlogPost from './components/BlogPost/BlogPost'
import BlogsPage from './pages/BlogsPage/BlogsPage'
import Footer from './components/Footer/Footer'
import { blogs } from './portfolio'
import { getFeaturedBlogs } from './utils/blogs'
import './App.css'

const Home = () => (
  <main>
    <Hero />
    <Projects />
    <section id="writing" className="section">
      <h2 className="section__title">Writing</h2>
      <PostList posts={getFeaturedBlogs(blogs)} />
    </section>
  </main>
)

const App = () => (
  <Router>
    <ScrollOnNavigate />
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Routes>
      <Footer />
    </div>
  </Router>
)

export default App
