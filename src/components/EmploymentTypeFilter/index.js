import './index.css'

const EmploymentTypeFilter = props => {
  const {employmentType, changeEmploymentType, isChecked} = props
  const {label, employmentTypeId} = employmentType

  const onChangeEmploymentType = event => {
    changeEmploymentType(employmentTypeId, event.target.checked)
  }

  return (
    <li className="employment-type-item">
      <input
        type="checkbox"
        id={employmentTypeId}
        className="employment-type-input"
        checked={isChecked}
        onChange={onChangeEmploymentType}
      />
      <label htmlFor={employmentTypeId} className="employment-type-label">
        {label}
      </label>
    </li>
  )
}

export default EmploymentTypeFilter
