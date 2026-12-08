
function UnitToggle({ unit, onUnitChange }) {

  return (
    <div className="unit-toggle-container">

      <span className="unit-label">
        Temperature Unit
      </span>

      <div className="unit-toggle">

        <button
          type="button"
          className={unit === 'metric' ? 'selected' : ''}
          onClick={() => onUnitChange('metric')}
        >
          °C
        </button>

        <button
          type="button"
          className={unit === 'imperial' ? 'selected' : ''}
          onClick={() => onUnitChange('imperial')}
        >
          °F
        </button>

      </div>

    </div>
  );
}

export default UnitToggle;
