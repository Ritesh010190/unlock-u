import React, { Fragment, useState } from 'react';
import { Route, useHistory } from 'react-router';
import { Switch } from 'react-router-dom';
import SignIn from '../containers/Guest/SignIn';
import ForgotPassword from '../containers/Guest/ForgotPassword';
import MyGoal from '../containers/MyGoal';
import Header from '../containers/Header';
import Dashboard from '../containers/Dashboard';
import AlignmentMap from '../containers/AlignmentMap';
import People from '../containers/People';
import Organization from '../containers/Admin/Organization';
import Roles from '../containers/Admin/Roles';
import Users from '../containers/Admin/Users';
import { getLocalStorageItem, setLocalStorageItem, removeLocalStorageItem, clearLocalStorage } from '../services/StorageService';
import { ORGANIZATIONS, HOME, USER_ROUTES, ADMIN_ROUTES, INSIGHT } from './app-url';
import { updateRoute } from '../action/common';
import store from '../store/configureStore';
import Reports from '../containers/Reports';
import ResetPassword from '../containers/Guest/ResetPassword';
import CustomLogin from '../containers/Guest/CustomDomain';
import SsoLogin from '../containers/SsoLogin';
import Forbidden from '../containers/Forbidden';

export default function AppRoutes(props) {
	const history = useHistory();
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [loginAs, setLoginAs] = useState(
		userDetail && userDetail.loggedInAs && userDetail.loggedInAs === 'Admin' ? 'admin' : 'user'
	);
	const switchUser = (e, type) => {
		e.preventDefault();
		removeLocalStorageItem('currentUser');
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
					<div className='building-img'></div>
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
				clearLocalStorage();
				history.push('/');
			}
		} else if (getLocalStorageItem('LoginAs') === 'admin') {
			if (ADMIN_ROUTES.findIndex((item) => item === url) === -1) {
				clearLocalStorage();
				history.push('/');
			}
		} else {
			//==== if user is accessing page
			//==== user is not autorized then  
			if (USER_ROUTES.findIndex((item) => item === url) > -1 || 
				ADMIN_ROUTES.findIndex((item) => item === url) > -1) {
					setLocalStorageItem('redirectUrl', url);
			}
		}	
	};

	/** render router only when user is loggedIn */
	const PrivateRoute = ({ component: Component, ...rest }) => (
		<Route {...rest} render={(props) => (getLocalStorageItem('userDetail') ? <Component {...props} /> : '')} />
	);

	const SignInComponent = () => <SignIn {...props} />;
	const ForgotPasswordComponent = () => <ForgotPassword {...props} />;
	const ResetPasswordComponent = () => <ResetPassword {...props} />;
	const CustomDomainComponent = () => <CustomLogin {...props} />;

	return (
		<Switch>
			<Route path='/secretlogin' exact component={SignInComponent} />
			<Route path='/sso-login' exact component={SsoLogin} />
			<Route path='/forgot-password' exact component={ForgotPasswordComponent} />
			<Route path='/reset-password' exact component={ResetPasswordComponent} />
			<Route path='/custom-login' exact component={CustomDomainComponent} />
			<Route path='/unauthorized' exact />

			<RenderRoute>
				<Route path='/' exact component={Dashboard} />
				<PrivateRoute path='/forbidden' exact component={Forbidden} />
				<PrivateRoute path='/unlock-me' exact component={Dashboard} />
				<PrivateRoute path='/my-goal' exact component={MyGoal} />
				<PrivateRoute path='/goal-map' exact component={AlignmentMap} />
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
