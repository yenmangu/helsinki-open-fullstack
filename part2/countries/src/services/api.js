import axios from 'axios';
const countriesBaseUrl = import.meta.env.VITE_COUNTRIES_API;

const weatherBaseUrl = import.meta.env.VITE_OPEN_WEATHER_API;

const weatherApiKey = import.meta.env.VITE_OPEN_WEATHER_API_KEY;

const allPath = 'all';

const weatherPath = 'weather';

if (!weatherBaseUrl || !weatherApiKey) {
	throw new Error('[Weather]: API secrets missing.');
}

const getAllCountries = () => {
	if (!countriesBaseUrl) {
		throw new Error('[Countries]: API url missing.');
	}

	return axios
		.get(`${countriesBaseUrl}${allPath}`)
		.then(response => response.data);
};

/**
 *
 * @param {import('../types/typedefs.js').NormalisedCoordinates} coords
 * @param {import('../types/typedefs.js').AppWeatherUnits} [units='metric']
 * @return {string}
 */
const buildQueryString = (coords, units = 'metric') => {
	const lat = coords.latitude;
	const lon = coords.longitude;

	return `${weatherPath}?lat=${lat}&lon=${lon}&units=${units}&appid=${weatherApiKey}`;
};

/**
 *
 * @param {import('../types/typedefs.js').NormalisedCoordinates} coords
 * @param {import('../types/typedefs.js').AppWeatherUnits} [units='metric']
 * @returns {Promise<import('../types/weatherTypedefs.js').WeatherResponse>}
 */
const getByCoords = (coords, units = 'metric') => {
	const queryString = buildQueryString(coords, units);

	return axios
		.get(`${weatherBaseUrl}${queryString}`)
		.then(
			response =>
				/** @type {import('../types/weatherTypedefs.js').WeatherResponse} */ (
					response.data
				)
		);
};

export { getAllCountries, getByCoords };
