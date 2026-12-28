/**
 * @typedef {import('react')} React
 */

/**
 * @typedef {import('./services/search').AppCountry} AppCountry
 */

import { useEffect, useState } from 'react';

import apiService from './services/api';
import searchService from './services/search';

const App = () => {
	// 1
	const [searchValue, setSearchValue] = useState('');

	// leaving in for now as will use later
	// const [countryData, setCountryData] = useState(null);

	// 2
	const [searchableCountries, setSearchableCountries] = useState(
		/** @type {AppCountry[] | null} */ (null)
	);

	useEffect(() => {
		let ignore = false;

		apiService.getAll().then(allCountryData => {
			if (!ignore) {
				const searchableSet = searchService.buildSearchableList(allCountryData);
				setSearchableCountries(searchableSet);
			}
			// setCountryObjects(allCountryData);
		});
		return () => {
			ignore = true;
		};
	}, []);

	/**
	 *
	 * @param {string} searchString
	 * @returns {AppCountry[] | []}
	 */
	const searchCountries = searchString => {
		if (!searchableCountries) {
			return [];
		}
		const foundCountries = searchService.searchSet(
			searchString,
			searchableCountries
		);
		return foundCountries;
	};

	/**
	 *
	 * @param {React.ChangeEvent<HTMLInputElement, HTMLInputElement>} event
	 */
	const handleChange = event => {
		const searchVal = event.target.value;
		setSearchValue(searchVal);
	};

	const filteredCountries = searchCountries(searchValue) || [];

	// TODO: Implement partial match searching

	return (
		<div>
			<p>Hello World</p>

			<input onChange={handleChange} />

			{filteredCountries.map(country => (
				<div key={country.common}></div>
			))}

			{filteredCountries ? (
				<pre>{JSON.stringify(filteredCountries, null, 2)}</pre>
			) : (
				''
			)}
		</div>
	);
};
export default App;
