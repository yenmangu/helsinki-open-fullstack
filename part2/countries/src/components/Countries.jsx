import { useState } from 'react';
import { WeatherView } from './WeatherView';

/**
 *
 * @param {{languages:string[]}} param0
 */
const Languages = ({ languages }) => {
	if (languages.length === 0) {
		return <p>No Languages to show</p>;
	}
	return (
		<ul className="languages">
			{languages.map((lang, idx) => (
				<li className="language" key={idx}>
					{lang}
				</li>
			))}
		</ul>
	);
};

/**
 *
 * @param {{flags:import("../types/typedefs").Flags}} param0
 * @returns
 */
const Flag = ({ flags }) => {
	const src = flags?.png || null;
	const alt = flags?.alt || 'No image for this country found.';

	if (!src) {
		return <p>{alt}</p>;
	}

	return (
		<div className="flag">
			<img src={src} alt={alt} />
		</div>
	);
};

/**
 *
 * @param {{name: string}} param0
 * @returns
 */
const CountryLabel = ({ name }) => {
	return (
		<div className="country-label">
			<p>{name}</p>
		</div>
	);
};

/**
 *
 * @param {{countryData: import("../types/typedefs").AppCountry, isShowAll: boolean}} param0
 * @returns
 */
const FullCountry = ({ countryData, isShowAll }) => {
	const {
		common,
		capital,
		area,
		languages,
		flags,
		capitalInfo,
		countryCoordinates
	} = countryData;

	let coordinatesFromCity = true;
	let coords;
	if (!capitalInfo) {
		coords = countryCoordinates;
		coordinatesFromCity = false;
	} else {
		coords = capitalInfo;
	}

	return (
		<div className={`full-country ${isShowAll ? ' in-list' : ''}`}>
			<h2>{common}</h2>
			<p>Capital: {capital ? capital : 'No Capital found'}</p>
			<p>Area: {area}</p>
			<h3>Languages</h3>
			<Languages languages={languages}></Languages>
			<Flag flags={flags}></Flag>
			{coords ? (
				<WeatherView
					coords={coords}
					locationName={coordinatesFromCity ? capital || common : common}
				></WeatherView>
			) : null}
		</div>
	);
};

/**
 *
 * @param {{countryData: import("../types/typedefs").AppCountry}} param0

 */
const CountryListItem = ({ countryData }) => {
	const [showFull, setShowFull] = useState(false);

	const { common } = countryData;
	/**
	 *
	 * @param {import("react").MouseEvent} event
	 */
	const onClick = event => {
		event.preventDefault();
		setShowFull(value => !value);
	};

	return (
		<>
			<div className="country-list-item">
				<CountryLabel name={common}></CountryLabel>
				<button onClick={onClick}>{showFull ? 'Hide' : 'Show'}</button>
			</div>

			{showFull ? (
				<FullCountry countryData={countryData} isShowAll={true}></FullCountry>
			) : null}
		</>
	);
};

/**
 *
 * @param {{countries: import("../types/typedefs").AppCountry[], inputHasValue:boolean, className: string}} param0
 * @returns
 */
const CountryResults = ({ countries, inputHasValue, className }) => {
	const matchCount = countries.length;

	if (!inputHasValue) {
		return null;
	}

	if (matchCount === 0) {
		return <p className={className}>No matches found</p>;
	}

	if (matchCount === 1) {
		return (
			<FullCountry isShowAll={false} countryData={countries[0]}></FullCountry>
		);
	}

	if (matchCount > 10) {
		return <p>Too many matches, please be more specific</p>;
	}

	return countries.map(country => (
		<CountryListItem key={country.cca3} countryData={country}></CountryListItem>
	));
};

export { CountryResults };
