import axios from 'axios';

const BASE_URL = import.meta.env.VITE_COUNTRIES_API;
const ALL_PATH = 'all';

const getAll = () => {
	return axios.get(`${BASE_URL}${ALL_PATH}`).then(response => response.data);
};

export default {
	getAll
};
