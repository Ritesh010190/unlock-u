import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { createBrowserHistory } from 'history';
import './styles/base.scss';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './containers/Home';

const history = createBrowserHistory();
const about = () => <div>about</div>;

const App = () => {
	return (
		<>
			<Router history={history}>
				<Header />
				<Navigation />
				<Switch>
					<Route path='/' exact component={Home} />
					<Route path='/about' exact component={about} />
					<Route path='/unauthorized' exact />
				</Switch>
			</Router>
			<Footer />
		</>
	);
};

export default App;
