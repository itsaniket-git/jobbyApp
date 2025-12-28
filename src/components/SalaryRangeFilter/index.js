import './index.css'

const SalaryRangeFilter = props => {
  const {salaryRange, changeSalaryRange, isSelected} = props
  const {label, salaryRangeId} = salaryRange

  const onChangeSalaryRange = () => {
    changeSalaryRange(salaryRangeId)
  }

  return (
    <li className="salary-range-item">
      <input
        type="radio"
        id={salaryRangeId}
        name="salary-range"
        className="salary-range-input"
        checked={isSelected}
        onChange={onChangeSalaryRange}
      />
      <label htmlFor={salaryRangeId} className="salary-range-label">
        {label}
      </label>
    </li>
  )
}

export default SalaryRangeFilter
