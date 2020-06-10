import React, { Fragment } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { createBrowserHistory } from 'history';
import './styles/base.scss';
import Header from './containers/Header';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import AppRoutes from './config/routes';

const history = createBrowserHistory();

const App = (props) => {
	return (
		<Fragment>
			<AppRoutes {...props} />
		</Fragment>
		// <>
		// 	<Router history={history}>
		// 		<Header />
		// 		<Navigation />
		// 		<AppRoutes />
		// 	</Router>
		// 	<Footer />
		// </>
	);
};

export default App;
