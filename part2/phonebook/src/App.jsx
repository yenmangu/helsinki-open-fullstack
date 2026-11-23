import { useEffect, useState } from 'react';
import Filter from './components/Filter.jsx';
import ContactForm from './components/ContactsForm.jsx';
import Contacts from './components/Contacts.jsx';
import contactService from './services/contacts.js';

const App = () => {
	const [persons, setPersons] = useState([]);
	const [newContact, setNewContact] = useState({
		name: '',
		number: ''
	});

	const getAll = () => {
		contactService.getAll().then(contacts => {
			setPersons(contacts);
		});
	};

	useEffect(() => {
		getAll();
	}, []);
	console.log('render', persons.length, 'persons');

	const [searchValue, setSearchValue] = useState('');

	const handleSearchChange = event => {
		const searchTerm = event.target.value;
		setSearchValue(searchTerm);
	};

	const addPerson = event => {
		event.preventDefault();
		const contactObject = {
			name: newContact.name,
			number: newContact.number
		};
		const found = persons.find(contact => contact.name === newContact.name);
		if (!found) {
			contactService.create(contactObject).then(returnedContact => {
				setPersons(previousPersons => previousPersons.concat(returnedContact));
			});

			setNewContact({ name: '', number: '' });
		} else {
			const name = newContact.name;
			updateContact(name, found);
		}
	};

	const updateContact = (name, foundContact) => {
		const confirmation = window.confirm(
			`${name} is already in the phonebook, replace the old number with a new one?`
		);

		if (confirmation) {
			const changedContact = { ...foundContact, number: newContact.number };
			contactService
				.update(foundContact.id, changedContact)
				.then(returnedContact => {
					setPersons(previousPersons =>
						previousPersons.map(person =>
							returnedContact.id === person.id ? returnedContact : person
						)
					);
				});
		}
	};

	const handleNameChange = event => {
		const name = event.target.value;
		setNewContact(previousContact => ({
			...previousContact,
			name
		}));
	};

	const handleNumberChange = event => {
		const number = event.target.value;
		setNewContact(previousContact => ({
			...previousContact,
			number
		}));
	};

	const handleContactDelete = (id, name) => {
		if (window.confirm(`Delete ${name}?`)) {
			contactService.deleteContact(id).then(() => {
				setPersons(previousPersons => {
					return previousPersons.filter(person => person.id !== id);
				});
			});
		}
	};

	const searchTerm = searchValue.toLowerCase().trim();

	const filteredContacts = persons.filter(person => {
		const nameMatches = person.name.toLowerCase().trim().includes(searchTerm);
		const numberMatches = person.number.includes(searchTerm);
		return nameMatches || numberMatches;
	});

	return (
		<div>
			<h1>Phonebook</h1>
			<Filter searchValue={searchValue} onSearchChange={handleSearchChange} />
			<h2>Add New Contact</h2>
			<ContactForm
				newContact={newContact}
				onNameChange={handleNameChange}
				onNumberChange={handleNumberChange}
				onSubmit={addPerson}
			/>
			<Contacts
				contacts={filteredContacts}
				handleDelete={handleContactDelete}
			/>
		</div>
	);
};

export default App;
