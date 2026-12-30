/**
 * @typedef {object} WeatherCoordinates
 * @property {number} lon
 * @property {number} lat
 */

/**
 * @typedef {object} WeatherCondition
 * @property {number} id
 * @property {string} main
 * @property {string} description
 * @property {string} icon
 */

/**
 * @typedef {object} WeatherMain
 * @property {number} temp
 * @property {number} feels_like
 * @property {number} temp_min
 * @property {number} temp_max
 * @property {number} pressure
 * @property {number} humidity
 * @property {number} [sea_level]
 * @property {number} [grnd_level]
 */

/**
 * @typedef {object} WeatherWind
 * @property {number} speed
 * @property {number} deg
 * @property {number} [gust]
 */

/**
 * @typedef {object} WeatherClouds
 * @property {number} all
 */

/**
 * @typedef {object} WeatherSystem
 * @property {number} [type]
 * @property {number} [id]
 * @property {string} country
 * @property {number} sunrise
 * @property {number} sunset
 */

/**
 * @typedef {object} WeatherResponse
 * @property {WeatherCoordinates} coord
 * @property {WeatherCondition[]} weather
 * @property {string} base
 * @property {WeatherMain} main
 * @property {number} visibility
 * @property {WeatherWind} wind
 * @property {WeatherClouds} clouds
 * @property {number} dt
 * @property {WeatherSystem} sys
 * @property {number} timezone
 * @property {number} id
 * @property {string} name
 * @property {number} cod
 */

/**
 * @typedef {object} AppWeatherProjection
 * @property {number} temp
 * @property {number} windSpeed
 * @property {string} description
 * @property {string} icon
 */

export {};
