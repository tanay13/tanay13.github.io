import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scroll to top on route change; honor section scroll from nav state. */
const ScrollOnNavigate = () => {
  const location = useLocation()

  useEffect(() => {
    if (location.state?.scrollTo) {
      document.getElementById(location.state.scrollTo)?.scrollIntoView()
      return
    }
    window.scrollTo(0, 0)
  }, [location.key, location.pathname, location.state])

  return null
}

export default ScrollOnNavigate
