import { useEffect, useState } from 'react';
import { getData } from '../api/api';

export function useGetData(dep) {
	const [users, setUsers] = useState([]);

	useEffect(() => {
		getData().then(data => setUsers(data));
	}, [dep]);

	return users;
}
