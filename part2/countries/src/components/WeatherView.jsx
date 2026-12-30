import { useEffect, useState } from 'react';
import { getByCoords } from '../services/api';
import { getEncodedIconUrl, projectWeather } from '../services/weather';

/**
 *
 * @param {{
 * coords: import
 * 	('../types/typedefs').NormalisedCoordinates,
 * locationName: string,
 * }} param0
 * @returns
 */
const WeatherView = ({ coords, locationName }) => {
	const [weatherData, setWeatherData] = useState(
		/** @type {import('../types/weatherTypedefs').AppWeatherProjection | null} */ (
			null
		)
	);

	useEffect(() => {
		getByCoords(coords).then(weatherResponse => {
			const appWeatherData = projectWeather(weatherResponse);
			setWeatherData(appWeatherData);
		});
	}, []);

	const hasTemp = Number.isFinite(weatherData?.temp);
	const hasWind = Number.isFinite(weatherData?.windSpeed);

	const weatherIcon = weatherData?.icon || null;

	return (
		<div>
			<h3>Weather in {locationName}</h3>
			{hasTemp !== null ? <p>Temperature {weatherData?.temp} Celsius</p> : null}
			{weatherIcon ? (
				<img
					src={getEncodedIconUrl(weatherIcon)}
					alt={`${weatherData?.description ?? 'missing'} icon`}
				/>
			) : null}
			{hasWind !== null ? <p>Wind {weatherData?.windSpeed} m/s</p> : null}
		</div>
	);
};

export { WeatherView };
