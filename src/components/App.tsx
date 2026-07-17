import { useState } from 'react';
import { useGetData } from '../hooks/useGetData';

import '../App.css';

function App() {
	const [showUsers, setShowUsers] = useState(false);

	const users = useGetData(showUsers);

	const requiredFirstDigit = '1';

	const formatPhone = (phone: string) => phone.split(' x')[0];

	const filteredUsers = users.filter(user => {
		const firstDigit = user.phone.replace(/\D/g, '')[0];
		return firstDigit === requiredFirstDigit;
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
