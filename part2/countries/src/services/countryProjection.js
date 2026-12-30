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

		/**
		 * @type {import("../types/typedefs.js").AppCoordinates | null}
		 */
		let appCapitalCoordinates;

		if (hasValidCoords(country)) {
			appCapitalCoordinates =
				/** @type {import("../types/typedefs.js").CapitalInfo} */ (
					country.capitalInfo
				).latlng;
		} else {
			appCapitalCoordinates = null;
		}

		const capitalCoordinates = appCapitalCoordinates
			? normaliseCoordinates(appCapitalCoordinates)
			: null;

		const countryCoordinates = country.latlng
			? normaliseCoordinates(country.latlng)
			: null;

		const appCountry = {
			cca3: country.cca3,
			name: country.name.official,
			common: country.name.common,
			capital: capital,
			area: country.area,
			languages: languages,
			flags: country.flags,
			capitalInfo: capitalCoordinates,
			countryCoordinates: countryCoordinates
		};

		return appCountry;
	});
	return searchableSet;
}

/**
 *
 * @param {import("../types/typedefs.js").Country} country
 * @returns {boolean}
 */
const hasValidCoords = country => {
	return (
		Number.isFinite(country?.capitalInfo?.latlng?.[0]) &&
		Number.isFinite(country?.capitalInfo?.latlng?.[1])
	);
};

/**
 *
 * @param {import("../types/typedefs.js").AppCoordinates } coordinates
 * @returns {import("../types/typedefs.js").NormalisedCoordinates}
 */
const normaliseCoordinates = coordinates => {
	return {
		latitude: coordinates[0],
		longitude: coordinates[1]
	};
};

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
