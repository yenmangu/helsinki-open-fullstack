/**
 * @typedef {import('react')} React
 */

import { useEffect, useState } from 'react';

import { getAllCountries } from './services/api';
import searchService from './services/countryProjection';
import { CountryResults } from './components/Countries';

const App = () => {
	const [searchValue, setSearchValue] = useState('');

	const [searchableCountries, setSearchableCountries] = useState(
		/** @type {import('./types/typedefs').AppCountry[] | null} */ (null)
	);

	useEffect(() => {
		let ignore = false;

		getAllCountries().then(allCountryData => {
			if (!ignore) {
				const searchableSet = searchService.buildSearchableList(allCountryData);
				setSearchableCountries(searchableSet);
			}
		});
		return () => {
			ignore = true;
		};
	}, []);

	/**
	 *
	 * @param {string} searchString
	 * @returns {import('./types/typedefs').AppCountry[]}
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

	const filteredCountries = searchCountries(searchValue);

	return (
		<div className="countries">
			<h1>Countries!</h1>
			<h3>Find Countries</h3>
			<input onChange={handleChange} />
			<div className="country-results">
				<CountryResults
					className="country-results"
					inputHasValue={!!searchValue.trim().length}
					countries={filteredCountries}
				></CountryResults>
			</div>
		</div>
	);
};
export default App;
