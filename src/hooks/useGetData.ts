import { useEffect, useState } from 'react';
import { type User } from '../types/user.type';
import { getData } from '../api/api';

export function useGetData(dep: boolean) {
	const [users, setUsers] = useState<User[]>([]);

	useEffect(() => {
		getData().then(data => setUsers(data));
	}, [dep]);

	return users;
}
