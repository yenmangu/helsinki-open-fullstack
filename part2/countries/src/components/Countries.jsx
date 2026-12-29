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
 * @param {{countryData: import("../types/typedefs").AppCountry}} param0

 */
const ListCountry = ({ countryData }) => {
	const { name } = countryData;
	return <div className="list-country">{name}</div>;
};

/**
 *
 * @param {{countryData: import("../types/typedefs").AppCountry}} param0
 * @returns
 */
const FullCountry = ({ countryData }) => {
	const { common, capital, area, languages, flags } = countryData;

	return (
		<div className="full-country">
			<h2>{common}</h2>
			<p>Capital: {capital}</p>
			<p>Area: {area}</p>

			<h3>Languages</h3>
			<Languages languages={languages}></Languages>
			<Flag flags={flags}></Flag>
		</div>
	);
};

/**
 *
 * @param {{countries: import("../types/typedefs").AppCountry[], inputHasValue:boolean}} param0
 * @returns
 */
const CountryResults = ({ countries, inputHasValue }) => {
	const matchCount = countries.length;

	if (!inputHasValue) {
		return null;
	}

	if (matchCount === 0) {
		return <p>No matches found</p>;
	}

	if (matchCount === 1) {
		return <FullCountry countryData={countries[0]}></FullCountry>;
	}

	if (matchCount > 10) {
		return <p>Too many matches, please be more specific</p>;
	}

	return countries.map(country => (
		<ListCountry key={country.cca3} countryData={country}></ListCountry>
	));
};

export { CountryResults };
