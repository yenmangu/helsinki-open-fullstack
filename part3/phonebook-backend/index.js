const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const app = express();

/** For types */
const http = require('http');

const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

/**
 * Custom token registration -
 * however due to morgan escaping the body,
 * in order to produce a log output format
 * that matches the exercise exactly:
 * `POST /api/persons 200 68 - 2.325 ms {"name":"John Reese","number":"555-25-2323"}`
 * This can no longer be used.
 */
// morgan.token('body', req => {
// 	const expressRequest = /** @type {import('express').Request} */ (req);
// 	console.log(typeof expressRequest.body);

// 	return JSON.stringify(expressRequest.body);
// });

/**
 * Custom format using `body` token defined above
 */
// const tinyLikeFormat =
// 	':method :url :status :res[content-length] - :response-time ms :body';

/**
 *
 * @param {import('morgan').TokenIndexer} tokens
 * @param {http.IncomingMessage} request
 * @param {http.ServerResponse} response
 * @returns
 */
const customMorganFormat = (tokens, request, response) => {
	const expressRequest = /** @type {import('express').Request} */ (request);

	const standardLog = [
		tokens.method(request, response),
		tokens.url(request, response),
		tokens.status(request, response),
		tokens.res(request, response, 'content-length'),
		'-',
		tokens['response-time'](request, response),
		'ms'
	].join(' ');
	return `${standardLog} ${JSON.stringify(expressRequest.body)}`;
};

app.use(morgan(customMorganFormat));

let contacts = [
	{
		id: '1',
		name: 'Arto Hellas',
		number: '040-123456'
	},
	{
		id: '2',
		name: 'Ada Lovelace',
		number: '39-44-5323523'
	},
	{
		id: '3',
		name: 'Dan Abramov',
		number: '12-43-234345'
	},
	{
		id: '4',
		name: 'Mary Poppendieck',
		number: '39-23-6423122'
	}
];

app.get('/', (request, response) => {
	response.send('Reached api');
});

app.get('/api/info', (request, response) => {
	const date = new Date();

	const responseHtml = `<p>Phonebook has info for ${contacts.length} people</p>
	<p>${date.toString()}</p>
	`;

	response.send(responseHtml);
});

app.get('/api/persons', (request, response) => {
	response.json(contacts);
});

app.get('/api/persons/:id', (request, response) => {
	const id = request.params.id;
	const person = contacts.find(contact => contact.id === id);
	if (person) response.json(person);
	response.status(404).end();
});

app.delete('/api/persons/:id', (request, response) => {
	const id = request.params.id;
	contacts = contacts.filter(contact => contact.id !== id);
	console.log('Contacts: ', contacts);

	response.status(204).end();
});

const generateId = () => {
	const maxId = Math.floor(Math.random() * Number.MAX_SAFE_INTEGER + 1);
	return String(maxId);
};

app.post('/api/persons', (request, response) => {
	const body = request.body;

	if (!body.name) {
		return response.status(400).json({
			error: 'Name missing'
		});
	}
	if (!body.number) {
		return response.status(400).json({
			error: 'Number missing'
		});
	}

	const newContact = {
		name: body.name,
		number: body.number,
		id: generateId().toString()
	};

	contacts = contacts.concat(newContact);

	response.json(newContact);
});
app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});
