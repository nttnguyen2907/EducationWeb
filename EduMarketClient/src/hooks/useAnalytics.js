import ReactGA from 'react-ga4'

export const useAnalytics = () => {
  // Track page view
  const trackPageView = (page) => {
    ReactGA.send({ hitType: "pageview", page })
  }

  // Track user registration
  const trackRegistration = (username, email) => {
    ReactGA.event({
      category: 'User',
      action: 'Registration',
      label: username,
      value: 1
    })
  }

  // Track user login
  const trackLogin = (username) => {
    ReactGA.event({
      category: 'User',
      action: 'Login',
      label: username,
      value: 1
    })
  }

  // Track course view
  const trackCourseView = (courseName, courseId) => {
    ReactGA.event({
      category: 'Course',
      action: 'View',
      label: courseName,
      value: 1
    })
  }

  // Track course purchase (access key activation)
  const trackCoursePurchase = (courseName, courseId, price) => {
    ReactGA.event({
      category: 'Ecommerce',
      action: 'Purchase',
      label: courseName,
      value: price
    })
  }

  // Track search
  const trackSearch = (searchTerm) => {
    ReactGA.event({
      category: 'Search',
      action: 'Search',
      label: searchTerm,
      value: 1
    })
  }

  return {
    trackPageView,
    trackRegistration,
    trackLogin,
    trackCourseView,
    trackCoursePurchase,
    trackSearch
  }
} 