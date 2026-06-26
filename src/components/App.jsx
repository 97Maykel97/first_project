import { useEffect } from 'react';
import { useStore } from '../store';
import { getData } from '../api/api';
import '../App.css';

function App() {
	const showUsers = useStore(state => state.showUsers);
	const toggleShowUsers = useStore(state => state.toggleShowUsers);
	const users = useStore(state => state.users);
	const setUsers = useStore(state => state.setUsers);

	useEffect(() => {
		getData().then(data => setUsers(data));
	}, [setUsers]);

	const requiredFirstDigit = '1';

	const formatPhone = phone => phone.split(' x')[0];

	const filteredUsers = users.filter(user => {
		const firstDigit = user.phone.replace(/\D/g, '')[0];
		return firstDigit === requiredFirstDigit;
	});

	return (
		<div className='app'>
			<h1>Users</h1>
			<button onClick={toggleShowUsers}>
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
