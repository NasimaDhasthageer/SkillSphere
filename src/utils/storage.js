const PREFIX = 'skillsphere_';

/**
 * Safely read a JSON value from localStorage.
 * @param {string} key
 * @param {*} fallback
 * @returns {*}
 */
export function getStorageItem(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(`${PREFIX}${key}`);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Safely write a JSON value to localStorage.
 * @param {string} key
 * @param {*} value
 */
export function setStorageItem(key, value) {
  try {
    window.localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

/**
 * Safely remove a key from localStorage.
 * @param {string} key
 */
export function removeStorageItem(key) {
  try {
    window.localStorage.removeItem(`${PREFIX}${key}`);
  } catch {
    // Ignore errors
  }
}
