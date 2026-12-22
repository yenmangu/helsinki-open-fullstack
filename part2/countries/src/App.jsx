import { useEffect, useState } from 'react';
import countriesService from './countriesService';

const App = () => {
	const [searchValue, setSearchValue] = useState('');
	const [country, setCountry] = useState(null);
	const [countryData, setCountryData] = useState(null);

	useEffect(() => {
		console.log('Effect run, country is now: ', country);

		if (country) {
			console.log('Fetching country data');

			countriesService
				.getByName(country)
				.then(countryData => setCountryData(countryData));
		}
	}, [country]);

	const handleChange = event => {
		setSearchValue(event.target.value);
	};

	const onSearch = event => {
		event.preventDefault();
		setCountry(searchValue);
	};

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
