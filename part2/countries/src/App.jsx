/**
 * @typedef {import('react')} React
 */

import { useEffect, useState } from 'react';

import apiService from './services/api';

const App = () => {
	// Old search term as string
	const [searchValue, setSearchValue] = useState('');

	const [country, setCountry] = useState(/** @type {string|null} */ (null));
	const [countryData, setCountryData] = useState(null);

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

	// TODO: Implement initial array and decision of array element shape
	// TODO: Implement partial match searching

	return (
		<div>
			<p>Hello World</p>
			<form onSubmit={onSearch}>
				search: <input value={searchValue} onChange={handleChange} />
				<button type="submit">Get Data</button>
			</form>
			{countryData ? <pre>{JSON.stringify(countryData, null, 2)}</pre> : ''}
			<pre></pre>
		</div>
	);
};
export default App;
