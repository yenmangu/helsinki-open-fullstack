/**
 * @typedef {object} CountryName
 * @property {string} common
 * @property {string} official
 */

/**
 * @typedef {object} Flags
 * @property {string} [png]
 * @property {string} [svg]
 * @property {string} [alt]
 */

/**
 * @typedef {{[languageCode: string]: string}} Languages
 */

/**
 * @typedef {[latitude: number, longitude: number]} AppCoordinates
 */

/**
 * @typedef {object} CapitalInfo
 * @property {AppCoordinates} latlng
 */

/**
 * @typedef {object} AppCapitalInfo
 * @property {AppCoordinates} latlng
 */

/**
 * @typedef {CapitalInfo | undefined} CapitalInfoUnconfirmed
 */

/**
 * @typedef {object} NormalisedCoordinates
 * @property {number} latitude
 * @property {number} longitude
 */

/**
 * @typedef {object} Country
 * @property {string} cca3
 * @property {CountryName} name
 * @property {string[]} capital
 * @property {number} area
 * @property {Languages} languages
 * @property {Flags} flags
 * @property {CapitalInfoUnconfirmed} capitalInfo
 * @property {AppCoordinates} latlng
 */

/**
 * @typedef {object} AppCountry
 * @property {string} cca3
 * @property {string} name
 * @property {string} common
 * @property {string | null} capital
 * @property {number} area
 * @property {string[]} languages
 * @property {Flags} flags
 * @property {NormalisedCoordinates | null} capitalInfo
 * @property {NormalisedCoordinates | null} countryCoordinates
 */

/**
 * @typedef {object} ListCountryProps
 * @property {string} name
 */

/**
 * @typedef {'metric' | 'standard' | 'imperial'} AppWeatherUnits
 */

export {};
