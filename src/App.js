import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { createBrowserHistory } from 'history';
import './styles/base.scss';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import AppRoutes from './config/routes';

const history = createBrowserHistory();

const App = () => {
	return (
		<>
			<Router history={history}>
				<Header />
				<Navigation />
				<AppRoutes />
			</Router>
			<Footer />
		</>
	);
};

export default App;
