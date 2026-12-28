/**
 * @typedef {object} CountryName
 * @property {string} common
 * @property {string} official
 */

/**
 * @typedef {object} Country
 * @property {CountryName} name
 */

/**
 * @typedef {object} AppCountry
 * @property {string} name
 * @property {string} common
 */

/**
 *
 * @param {Country[]} countryList
 * @return {AppCountry[]}
 */
function buildSearchableList(countryList) {
	console.log('In the search service', countryList);
	console.log('typeof countryList: ', typeof countryList);

	/** Projection of countryList into searchable dataset */

	const searchableSet = countryList.map(country => ({
		name: country.name.official,
		common: country.name.common
	}));
	console.dir(searchableSet);
	return searchableSet;
}

/**
 *
 * @param {string} searchString
 * @param {AppCountry[]} searchableCountries
 * @returns {AppCountry[]}
 */
function searchSet(searchString, searchableCountries) {
	console.log('In searchSet, with search term: ', searchString);

	const normalisedString = searchString.trim().toLowerCase();

	let found = [];
	if (!searchString.length) {
		return [];
	}

	for (const country of searchableCountries) {
		const { name, common } = country;
		if (
			name.toLowerCase().includes(normalisedString) ||
			common.toLowerCase().includes(normalisedString)
		) {
			found.push(country);
		}
	}

	return found;
}

export default { buildSearchableList, searchSet };
