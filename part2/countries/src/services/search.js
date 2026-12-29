/**
 *
 * @param {import("../types/typedefs.js").Country[]} countryList
 * @return {import("../types/typedefs.js").AppCountry[]}
 */
function buildSearchableList(countryList) {
	/** Projection of countryList into searchable dataset */

	const searchableSet = countryList.map(country => {
		const capital = country.capital?.[0] || null;

		const languages = country.languages ? Object.values(country.languages) : [];

		return {
			cca3: country.cca3,
			name: country.name.official,
			common: country.name.common,
			capital: capital,
			area: country.area,
			languages: languages,
			flags: country.flags
		};
	});
	return searchableSet;
}

/**
 *
 * @param {string} searchString
 * @param {import("../types/typedefs.js").AppCountry[]} searchableCountries
 * @returns {import("../types/typedefs.js").AppCountry[]}
 */
function searchSet(searchString, searchableCountries) {
	const normalisedString = searchString.trim().toLowerCase();

	let found = [];
	if (!normalisedString.length) {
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
