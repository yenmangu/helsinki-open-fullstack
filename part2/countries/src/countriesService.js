import axios from 'axios';

const BASE_URL = 'https://studies.cs.helsinki.fi/restcountries/api/';
const ALL_PATH = 'all';
const NAME_PATH = 'name';

/**
 *
 * @param {string} stringName
 * @returns
 */
const getNameQuery = stringName => {
	return `${BASE_URL}${NAME_PATH}/${stringName}`;
};

const getAll = () => {
	return axios.get(`${BASE_URL}${ALL_PATH}`).then(response => response.data);
};

/**
 *
 * @param {string} searchTerm
 * @returns
 */
const getByName = searchTerm => {
	console.log(`getByName invoked with: ${searchTerm}`);

	const nameQueryUrl = getNameQuery(searchTerm);
	return axios.get(nameQueryUrl).then(response => response.data);
};

export default {
	getAll,
	getByName
};
