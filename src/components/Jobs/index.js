import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsSearch} from 'react-icons/bs'
import Header from '../Header'
import Profile from '../Profile'
import EmploymentTypeFilter from '../EmploymentTypeFilter'
import SalaryRangeFilter from '../SalaryRangeFilter'
import JobItem from '../JobItem'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Jobs extends Component {
  state = {
    profileData: {},
    jobsData: [],
    apiStatusProfile: apiStatusConstants.initial,
    apiStatusJobs: apiStatusConstants.initial,
    employmentType: [],
    minimumPackage: '',
    searchInput: '',
  }

  componentDidMount() {
    this.getProfileData()
    this.getJobsData()
  }

  getProfileData = async () => {
    this.setState({apiStatusProfile: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/profile'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        const profileData = {
          name: data.profile_details.name,
          profileImageUrl: data.profile_details.profile_image_url,
          shortBio: data.profile_details.short_bio,
        }
        this.setState({
          profileData,
          apiStatusProfile: apiStatusConstants.success,
        })
      } else {
        this.setState({apiStatusProfile: apiStatusConstants.failure})
      }
    } catch (error) {
      this.setState({apiStatusProfile: apiStatusConstants.failure})
    }
  }

  getJobsData = async () => {
    this.setState({apiStatusJobs: apiStatusConstants.inProgress})
    const {employmentType, minimumPackage, searchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const employmentTypeString = employmentType.join(',')
    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentTypeString}&minimum_package=${minimumPackage}&search=${searchInput}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        const jobsData = data.jobs.map(job => ({
          companyLogoUrl: job.company_logo_url,
          employmentType: job.employment_type,
          id: job.id,
          jobDescription: job.job_description,
          location: job.location,
          packagePerAnnum: job.package_per_annum,
          rating: job.rating,
          title: job.title,
        }))
        this.setState({jobsData, apiStatusJobs: apiStatusConstants.success})
      } else {
        this.setState({apiStatusJobs: apiStatusConstants.failure})
      }
    } catch (error) {
      this.setState({apiStatusJobs: apiStatusConstants.failure})
    }
  }

  changeEmploymentType = (typeId, isChecked) => {
    this.setState(prevState => {
      const {employmentType} = prevState
      if (isChecked) {
        return {
          employmentType: [...employmentType, typeId],
        }
      }
      return {
        employmentType: employmentType.filter(id => id !== typeId),
      }
    }, this.getJobsData)
  }

  changeSalaryRange = salaryRangeId => {
    this.setState({minimumPackage: salaryRangeId}, this.getJobsData)
  }

  changeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onEnterSearchInput = event => {
    if (event.key === 'Enter') {
      this.getJobsData()
    }
  }

  renderProfileSection = () => {
    const {apiStatusProfile, profileData} = this.state
    return (
      <Profile
        apiStatus={apiStatusProfile}
        profileData={profileData}
        getProfileData={this.getProfileData}
      />
    )
  }

  renderFiltersSection = () => {
    const {employmentTypesList, salaryRangesList} = this.props
    const {employmentType, minimumPackage} = this.state

    return (
      <div className="filters-section">
        <hr className="separator" />
        <h1 className="filter-heading">Type of Employment</h1>
        <ul className="filters-list">
          {employmentTypesList.map(eachType => (
            <EmploymentTypeFilter
              key={eachType.employmentTypeId}
              employmentType={eachType}
              changeEmploymentType={this.changeEmploymentType}
              isChecked={employmentType.includes(eachType.employmentTypeId)}
            />
          ))}
        </ul>
        <hr className="separator" />
        <h1 className="filter-heading">Salary Range</h1>
        <ul className="filters-list">
          {salaryRangesList.map(eachRange => (
            <SalaryRangeFilter
              key={eachRange.salaryRangeId}
              salaryRange={eachRange}
              changeSalaryRange={this.changeSalaryRange}
              isSelected={minimumPackage === eachRange.salaryRangeId}
            />
          ))}
        </ul>
      </div>
    )
  }

  renderSearchInput = () => {
    const {searchInput} = this.state

    return (
      <div className="search-input-container">
        <input
          type="search"
          className="search-input"
          placeholder="Search"
          value={searchInput}
          onChange={this.changeSearchInput}
          onKeyDown={this.onEnterSearchInput}
        />
        <button
          type="button"
          data-testid="searchButton"
          className="search-button"
          onClick={this.getJobsData}
        >
          <BsSearch className="search-icon" />
        </button>
      </div>
    )
  }

  renderJobsSection = () => {
    const {apiStatusJobs, jobsData} = this.state

    switch (apiStatusJobs) {
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      case apiStatusConstants.success:
        return jobsData.length > 0
          ? this.renderJobsListView()
          : this.renderNoJobsView()
      case apiStatusConstants.failure:
        return this.renderJobsFailureView()
      default:
        return null
    }
  }

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderJobsListView = () => {
    const {jobsData} = this.state

    return (
      <ul className="jobs-list">
        {jobsData.map(job => (
          <JobItem jobData={job} key={job.id} />
        ))}
      </ul>
    )
  }

  renderNoJobsView = () => (
    <div className="no-jobs-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
        className="no-jobs-img"
      />
      <h1 className="no-jobs-heading">No Jobs Found</h1>
      <p className="no-jobs-description">
        We could not find any jobs. Try other filters.
      </p>
    </div>
  )

  renderJobsFailureView = () => (
    <div className="jobs-failure-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="jobs-failure-img"
      />
      <h1 className="jobs-failure-heading">Oops! Something Went Wrong</h1>
      <p className="jobs-failure-description">
        We cannot seem to find the page you are looking for.
      </p>
      <button type="button" className="retry-button" onClick={this.getJobsData}>
        Retry
      </button>
    </div>
  )

  render() {
    return (
      <>
        <Header />
        <div className="jobs-container">
          <div className="jobs-content">
            <div className="profile-and-filters-container">
              {this.renderProfileSection()}
              {this.renderFiltersSection()}
            </div>
            <div className="search-input-and-jobs-container">
              {this.renderSearchInput()}
              {this.renderJobsSection()}
            </div>
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
