import { StrictMode } from 'react'
// import { useLocation } from 'react-router-dom'
// import ReactGA from 'react-ga4'
import AppRoutes from './routes'

// Component riêng để track page views - tạm thời comment
// function PageTracker() {
//   const location = useLocation()

//   useEffect(() => {
//     // Track page view khi route thay đổi
//     ReactGA.send({ hitType: "pageview", page: location.pathname })
//   }, [location])

//   return null
// }

function App() {
  return (
    <StrictMode>
      {/* <PageTracker /> */}
      <AppRoutes />
    </StrictMode>
  )
}

export default App
