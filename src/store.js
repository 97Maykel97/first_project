import { create } from 'zustand';

export const useStore = create(set => ({
	showUsers: false,
	toggleShowUsers: () => set(state => ({ showUsers: !state.showUsers })),
}));
