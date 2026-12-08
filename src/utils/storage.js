
// Local Storage key for temperature preference
const UNIT_STORAGE_KEY = 'weathernow-unit';

// Get the saved temperature unit
export function getSavedUnit() {

  const savedUnit = localStorage.getItem(UNIT_STORAGE_KEY);

  // Check whether the saved value is valid
  if (savedUnit === 'metric' || savedUnit === 'imperial') {
    return savedUnit;
  }

  // Use Celsius by default
  return 'metric';
}

// Save the selected temperature unit
export function saveUnit(unit) {

  localStorage.setItem(UNIT_STORAGE_KEY, unit);

}
