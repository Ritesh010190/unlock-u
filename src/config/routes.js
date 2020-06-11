import React, { Fragment } from 'react';
import { Route } from 'react-router';
import { Switch } from 'react-router-dom';
import SignIn from '../containers/SignIn';
import MyGoal from '../containers/MyGoal';
import Header from '../containers/Header';
import Dashboard from '../containers/Dashboard';
import AlignmentMap from '../containers/AlignmentMap';
import People from '../containers/People';

export default function AppRoutes() {
	const SecureRoute = (props) => {
		return (
			<Fragment>
				<div className='wrapper'>
					<Header />
					{props.children}
				</div>
			</Fragment>
		);
	};

	return (
		<Switch>
			<Route path='/' exact component={SignIn} />
			<Route path='/unauthorized' exact />
			<SecureRoute>
				<Route path='/unlock-me' exact component={Dashboard} />
				<Route path='/my-goal' exact component={MyGoal} />
				<Route path='/alignment-map' exact component={AlignmentMap} />
				<Route path='/people' exact component={People} />
			</SecureRoute>
		</Switch>
	);
}
