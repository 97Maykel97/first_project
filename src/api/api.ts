import { type User } from '../types/user.type';

export async function getData(): Promise<User[]> {
	const res = await fetch('https://jsonplaceholder.typicode.com/users');
	const data: User[] = await res.json();
	return data;
}
