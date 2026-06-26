import { create } from 'zustand';

export const useStore = create(set => ({
	showUsers: false,
	users: [],
	toggleShowUsers: () => set(state => ({ showUsers: !state.showUsers })),
	setUsers: users => set({ users }),
}));
