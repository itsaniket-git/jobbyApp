// components/ProtectedRoute/index.js
import {Route, Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

const ProtectedRoute = ({component: Component, render, ...rest}) => {
  const token = Cookies.get('jwt_token')

  return (
    <Route
      {...rest}
      render={props => {
        if (!token) {
          return <Redirect to="/login" />
        }

        if (render) {
          return render(props)
        }

        return <Component {...props} />
      }}
    />
  )
}

export default ProtectedRoute
