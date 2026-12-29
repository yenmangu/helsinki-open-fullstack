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
 * @typedef {object} Country
 * @property {string} cca3
 * @property {CountryName} name
 * @property {string[]} capital
 * @property {number} area
 * @property {Languages} languages
 * @property {Flags} flags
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
 */

/**
 * @typedef {object} ListCountryProps
 * @property {string} name
 */

export {};
