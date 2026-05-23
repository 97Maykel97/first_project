import { useEffect, useState } from 'react';
import './App.css';

function App() {
	const [users, setUsers] = useState([]);
	const [showUsers, setShowUsers] = useState(false);

	const formatPhone = phone => phone.split(' x')[0];

	useEffect(() => {
		async function getData() {
			const res = await fetch('https://jsonplaceholder.typicode.com/users');
			const data = await res.json();
			setUsers(data);
		}

		getData();
	}, []);

	const filteredUsers = users.filter(user => {
		const firstDigit = user.phone.replace(/\D/g, '')[0];
		return firstDigit === '1';
	});

	return (
		<div className='app'>
			<h1>Users</h1>
			<button onClick={() => setShowUsers(prev => !prev)}>
				{showUsers ? 'Скрыть данные' : 'Показать данные'}
			</button>
			{showUsers && (
				<div className='users-list'>
					{filteredUsers.map(user => (
						<div className='user-item' key={user.id}>
							<br />
							{user.name} {user.email} <br /> {formatPhone(user.phone)}
						</div>
					))}
				</div>
			)}
		</div>
	);
}

export default App;
