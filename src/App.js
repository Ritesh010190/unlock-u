import React, { Fragment } from 'react';
import { createBrowserHistory } from 'history';
import './styles/base.scss';
import AppRoutes from './config/routes';
import { Router } from 'react-router-dom';

export const customHistory = createBrowserHistory(); //This maintains custom history

const App = (props) => {
	return (
		<Fragment>
			<Router history={customHistory}>
				<AppRoutes {...props} />
			</Router>
		</Fragment>
	);
};

export default App;
