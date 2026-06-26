import { useStore } from '../store';
import '.././App.css';
function Cr() {
	const showUsers = useStore(state => state.showUsers);
	if (!showUsers) {
		return (
			<div>
				<hr />
				<p>Данных пока нет</p>
			</div>
		);
	}

	return (
		<div>
			<hr />
			<p>Я получаю данные из контекста.</p>
		</div>
	);
}

export default Cr;
