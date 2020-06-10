import React from 'react';
import { Route } from 'react-router';
import { BrowserRouter as Router, Switch } from 'react-router-dom';
import Header from '../containers/Header';
import SignIn from '../containers/SignIn';

export default function AppRoutes() {
	return (
		<Router>
			<Switch>
				<Route path='/' exact component={SignIn} />
				<Route path='/unlock-me' exact component={Header} />
				<Route path='/unauthorized' exact />
			</Switch>
		</Router>
	);
}
