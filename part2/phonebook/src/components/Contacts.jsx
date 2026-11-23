const Contact = ({ id, name, number, onDelete }) => {
	const triggerDelete = () => {
		return onDelete(id, name);
	};
	return (
		<p style={{ marginBlock: '0' }}>
			<span>{name}</span>
			&nbsp;
			<span>{number}</span>
			&nbsp;
			<button onClick={triggerDelete}>delete</button>
		</p>
	);
};

const Contacts = ({ contacts, handleDelete }) => {
	return (
		<>
			<h2>Numbers</h2>
			{contacts.map(person => (
				<Contact
					key={person.id}
					id={person.id}
					name={person.name}
					number={person.number}
					onDelete={handleDelete}
				/>
			))}
		</>
	);
};

export default Contacts;
