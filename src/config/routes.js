import React from 'react';
import { Route, Switch } from 'react-router-dom';
import Home from '../components/Home';


const about = () => <div>about</div>;

export default function routes() {
	return (
		<Switch>
			<Route path='/' exact component={Home} />
			<Route path='/about' exact component={about} />
			<Route path='/unauthorized' exact />
		</Switch>
	);
}
