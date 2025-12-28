import Loader from 'react-loader-spinner'
import './index.css'

const Profile = props => {
  const {apiStatus, profileData, getProfileData} = props

  const renderProfileView = () => {
    const {name, profileImageUrl, shortBio} = profileData

    return (
      <div className="profile-container">
        <img src={profileImageUrl} alt="profile" className="profile-img" />
        <h1 className="profile-name">{name}</h1>
        <p className="profile-bio">{shortBio}</p>
      </div>
    )
  }

  const renderFailureView = () => (
    <div className="profile-failure-view">
      <button type="button" className="retry-button" onClick={getProfileData}>
        Retry
      </button>
    </div>
  )

  const renderLoadingView = () => (
    <div className="profile-loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  switch (apiStatus) {
    case 'SUCCESS':
      return renderProfileView()
    case 'FAILURE':
      return renderFailureView()
    case 'IN_PROGRESS':
      return renderLoadingView()
    default:
      return null
  }
}

export default Profile
