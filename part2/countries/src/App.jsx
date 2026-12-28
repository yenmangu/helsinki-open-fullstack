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
	// Old search term as string
	// 1
	const [searchValue, setSearchValue] = useState('');

	// 2
	const [country, setCountry] = useState(/** @type {string|null} */ (null));

	// 3
	const [countryData, setCountryData] = useState(null);

	// 4
	const [searchableCountries, setSearchableCountries] = useState(
		/** @type {AppCountry[] | null} */ (null)
	);

	// 5
	const [foundCountries, setFoundCountries] = useState(
		/** @type {AppCountry[] | null} */ (null)
	);

	useEffect(() => {
		console.log('Before api call');

		let ignore = false;

		console.log('after api call');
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

	useEffect(() => {
		console.log('Effect run, country is now: ', country);

		if (country) {
			console.log('Fetching country data');

			apiService
				.getByName(country)
				.then(countryData => setCountryData(countryData));
		}
	}, [country]);

	/**
	 *
	 * @param {React.ChangeEvent<HTMLInputElement, HTMLInputElement>} event
	 */
	const handleChange = event => {
		setSearchValue(event.target.value);
	};

	/**
	 *
	 * @param {React.SubmitEvent<HTMLFormElement>} event
	 */
	const onSearch = event => {
		event.preventDefault();
		setCountry(searchValue);
	};

	// TODO: Implement partial match searching

	/**
	 *
	 * @param {React.SubmitEvent<HTMLFormElement>} event
	 * @returns
	 */
	const onInternalSearch = event => {
		event.preventDefault();
		if (!searchableCountries) {
			console.log('SearchableCountries null');

			return;
		}

		console.log('Search Value: ', searchValue);

		const foundCountries = searchService.searchSet(
			searchValue,
			searchableCountries
		);

		if (foundCountries) {
			setFoundCountries(foundCountries);
		}
	};

	return (
		<div>
			<p>Hello World</p>
			<form onSubmit={onSearch}>
				search: <input value={searchValue} onChange={handleChange} />
				<button type="submit">Get Data</button>
			</form>
			<form style={{ marginTop: '1rem' }} onSubmit={onInternalSearch}>
				Search V2: <button type="submit">Search Countries</button>
			</form>

			{foundCountries ? (
				<pre>{JSON.stringify(foundCountries, null, 2)}</pre>
			) : (
				''
			)}

			{countryData ? <pre>{JSON.stringify(countryData, null, 2)}</pre> : ''}
			<pre></pre>
		</div>
	);
};
export default App;
