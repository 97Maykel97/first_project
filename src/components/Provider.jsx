import { Children, createContext, useState } from 'react';
import { useGetData } from '../hooks/useGetData';

export const AppContext = createContext(null);

function Provider({ children }) {
	const [showUsers, setShowUsers] = useState(false);

	const users = useGetData(showUsers);

	const value = {
		users,
		showUsers,
		setShowUsers,
	};

	return (
		<AppContext.Provider value={value}>
			<div className='provider-wrapper'>{children}</div>
		</AppContext.Provider>
	);
}

export default Provider;
