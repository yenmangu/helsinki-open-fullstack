const weatherMapIconUrl = import.meta.env.VITE_WEATHERMAP_ICON_URL;

if (!weatherMapIconUrl) {
	throw new Error('[Weather]: Open Weather Map icon url missing.');
}

/**
 *
 * @param {string} iconCode
 */
const getEncodedIconUrl = iconCode => {
	const url = `${weatherMapIconUrl}${iconCode}.png`;
	const encodedUrl = encodeURI(url);
	return encodedUrl;
};

/**
 *
 * @param {import("../types/weatherTypedefs.js").WeatherResponse} weatherResponse
 * @return {import("../types/weatherTypedefs.js").AppWeatherProjection}
 */
function projectWeather(weatherResponse) {
	const weatherSystem = weatherResponse.weather[0];
	const weatherMain = weatherResponse.main;
	const wind = weatherResponse.wind;
	/**
	 * @type {import("../types/weatherTypedefs.js").AppWeatherProjection}
	 */
	const projection = {
		temp: weatherMain.temp,
		windSpeed: wind.speed,
		description: weatherSystem.description,
		icon: weatherSystem.icon
	};

	return projection;
}

export { projectWeather, getEncodedIconUrl };
