import React, { Fragment, useState } from 'react';
import { Route, Redirect, useHistory } from 'react-router';
import { Switch } from 'react-router-dom';
import SignIn from '../containers/SignIn';
import MyGoal from '../containers/MyGoal';
import Header from '../containers/Header';
import Dashboard from '../containers/Dashboard';
import AlignmentMap from '../containers/AlignmentMap';
import People from '../containers/People';
import Organization from '../containers/Admin/Organization';
import Roles from '../containers/Admin/Roles';
import Users from '../containers/Admin/Users';
import { getLocalStorageItem, setLocalStorageItem } from '../services/StorageService';
<<<<<<< HEAD
import { ORGANIZATIONS, HOME, INSIGHT } from './app-url';
=======
import { ORGANIZATIONS, HOME, USER_ROUTES, ADMIN_ROUTES } from './app-url';
>>>>>>> 6fd385087eac11c341bb5ac9d8559829bbdf3ee2
import { updateRoute } from '../action/common';
import store from '../store/configureStore';
import Reports from '../containers/Reports';

export default function AppRoutes(props) {
	const history = useHistory();
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [loginAs, setLoginAs] = useState(
		userDetail && userDetail.loggedInAs && userDetail.loggedInAs === 'Admin' ? 'admin' : 'user'
	);
	const switchUser = (e, type) => {
		e.preventDefault();
		if (type === 'admin') {
			setLocalStorageItem('LoginAs', 'admin');
			setLoginAs('admin');
			history.push(ORGANIZATIONS);

			store.dispatch(updateRoute(ORGANIZATIONS));
		} else if (type === 'user') {
			setLocalStorageItem('LoginAs', 'user');
			setLoginAs('user');
			store.dispatch(updateRoute(HOME));
			history.push(HOME);
		}
	};

	/** render route with header */
	const RenderRoute = (props) => {
		let url = props.location.pathname;
		url = url.replace('/', '');
		checkForAuthorization(url);
		return (
			<Fragment>
				<div
					className={
						getLocalStorageItem('LoginAs') === 'admin'
							? `${url}-wrapper admin-wrapper wrapper`
							: `${url}-wrapper user-wrapper wrapper`
					}
				>
					<Header {...props} switchUser={switchUser} loginAs={loginAs} />
					<main role='main' className='main-wrapper'>
						{props.children}
					</main>
				</div>
			</Fragment>
		);
	};

	const checkForAuthorization = (url) => {
		if (getLocalStorageItem('LoginAs') === 'user') {
			if (USER_ROUTES.findIndex((item) => item === url) === -1) {
				localStorage.clear();
				history.push('/');
			}
		} else if (getLocalStorageItem('LoginAs') === 'admin') {
			if (ADMIN_ROUTES.findIndex((item) => item === url) === -1) {
				localStorage.clear();
				history.push('/');
			}
		}
	};

	/** render router only when user is loggedIn */
	const PrivateRoute = ({ component: Component, ...rest }) => (
		<Route
			{...rest}
			render={(props) =>
				getLocalStorageItem('userDetail') ? (
					<Component {...props} />
				) : (
					<Redirect
						to={{
							pathname: '/',
							state: { from: props.location },
						}}
					/>
				)
			}
		/>
	);

	const SignInComponent = () => <SignIn {...props} />;

	return (
		<Switch>
			<Route path='/' exact component={SignInComponent} />
			<Route path='/unauthorized' exact />
			<RenderRoute>
				<PrivateRoute path='/unlock-me' exact component={Dashboard} />
				<PrivateRoute path='/my-goal' exact component={MyGoal} />
				<PrivateRoute path='/alignment-map' exact component={AlignmentMap} />
				<PrivateRoute path='/people' exact component={People} />
				<PrivateRoute path='/organization' exact component={Organization} />
				<PrivateRoute path='/roles' exact component={Roles} />
				<PrivateRoute path='/users' exact component={Users} />
				<PrivateRoute path='/people-view' exact component={MyGoal} />
				<PrivateRoute path={INSIGHT} exact component={Reports} />
			</RenderRoute>
		</Switch>
	);
}
