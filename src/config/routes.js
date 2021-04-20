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
import {
	getLocalStorageItem,
	setLocalStorageItem,
	removeLocalStorageItem,
	clearLocalStorage,
} from '../services/StorageService';
import {
	ORGANIZATIONS,
	HOME,
	USER_ROUTES,
	ADMIN_ROUTES,
	INSIGHT,
	ALIGNMENTMAPS,
	USER_VIEW,
	PRIVACY_POLICY,
	TERMS_OF_USE,
	SECRET_LOGIN,
	TEST,
	TEST2,
} from './app-url';
import { updateRoute } from '../action/common';
import store from '../store/configureStore';
import Reports from '../containers/Reports';
import ResetPassword from '../containers/Guest/ResetPassword';
import CustomLogin from '../containers/Guest/CustomDomain';
import SsoLogin from '../containers/SsoLogin';
import Forbidden from '../containers/Forbidden';
import { toLower } from 'lodash';
import { getParameterByName } from './utils';
import PrivacyPolicy from '../components/PrivacyPolicy';
import TermsOfUse from '../components/TermsOfUse';
import Syncfusion from '../components/AlignmentMap/Syncfusion/index';
import SyncfusionFunc from '../components/AlignmentMap/RelaxedMap/index-1';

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

	const setRedirectDetails = (url, empId) => {
		removeLocalStorageItem('currentUser');
		//==== if user is accessing page
		//==== user is not autorized then
		const urlItem = url.split('/');
		const urlType = Boolean(urlItem[0]) ? toLower(urlItem[0]) : '';
		if (urlType === 'feedback') {
			const type = Boolean(urlItem[1]) ? urlItem[1] : 0;
			const id = Boolean(urlItem[2]) ? urlItem[2] : 0;
			const notificationsBy = Boolean(urlItem[3]) ? urlItem[3] : 0;
			if (type && type === '3') {
				const employeeId = Boolean(urlItem[4]) ? urlItem[4] : 0;
				if (employeeId === empId) {
					//if request one to one Done on other's OKR
					setLocalStorageItem(
						'redirectUrl',
						JSON.stringify({
							url: `RequestOneOnOne/${id}`,
						})
					);
				} else {
					//if request one to one Done on self OKR
					setLocalStorageItem(
						'redirectUrl',
						JSON.stringify({
							url: USER_VIEW,
							objectiveId: id,
							goalType: notificationsBy,
							employeeId: employeeId,
						})
					);
				}
			} else {
				setLocalStorageItem(
					'redirectUrl',
					JSON.stringify({
						url: `Feedback/${type}/${id}`,
						notificationsBy: notificationsBy,
					})
				);
			}
			setLocalStorageItem('empId', empId);
		} else if (urlType === 'contributor') {
			const goalId = Boolean(urlItem[1]) ? urlItem[1] : 0;
			setLocalStorageItem(
				'redirectUrl',
				JSON.stringify({
					url: `Contributors/${goalId}`,
				})
			);
			setLocalStorageItem('empId', empId);
		} else if (urlType === 'organization') {
			const parentId = Boolean(urlItem[1]) ? urlItem[1] : 0;
			const orgId = Boolean(urlItem[2]) ? urlItem[2] : 0;
			setLocalStorageItem(
				'redirectUrl',
				JSON.stringify({
					url: `Organization/${parentId}/${orgId}`,
				})
			);
		} else if (urlType === 'comments') {
			const type = Boolean(urlItem[1]) ? urlItem[1] : 0;
			const id = Boolean(urlItem[2]) ? urlItem[2] : 0;
			const feedbackDetailId = Boolean(urlItem[3]) ? urlItem[3] : 0;
			setLocalStorageItem(
				'redirectUrl',
				JSON.stringify({
					url: `Comments/${type}/${id}/${feedbackDetailId}`,
				})
			);
			setLocalStorageItem('empId', empId);
		} else if (urlType === 'personalfeedback') {
			const type = Boolean(urlItem[1]) ? parseInt(urlItem[1]) : 0;
			const id = Boolean(urlItem[2]) ? parseInt(urlItem[2]) : 0;
			if (type && (type === 1 || type === 2 || type === 4)) {
				setLocalStorageItem(
					'redirectUrl',
					JSON.stringify({
						url: `PersonalFeedback/${type}/${id}`,
					})
				);
				setLocalStorageItem('empId', empId);
			}
		} else if (urlType === 'krassignment') {
			const krId = urlItem[2] ? parseInt(urlItem[2]) : 0;
			const okrId = urlItem[3] ? parseInt(urlItem[3]) : 0;
			const acceptDecline = urlItem[4] ? parseInt(urlItem[4]) : 0;
			const status = acceptDecline === 1 ? 'accept' : acceptDecline === 2 ? 'decline' : '';
			if (krId > 0) {
				removeLocalStorageItem('currentUser');
				setLocalStorageItem(
					'redirectUrl',
					JSON.stringify({
						url: `krAssignmentOpenDrawer/${krId}/${okrId}/${status}`,
					})
				);
			}
			setLocalStorageItem('empId', empId);
		} else if (urlType === 'kracceptdecline') {
			const type = Boolean(urlItem[1]) ? parseInt(urlItem[1]) : 0;
			const krId = Boolean(urlItem[2]) ? parseInt(urlItem[2]) : 0;
			const objId = Boolean(urlItem[3]) ? parseInt(urlItem[3]) : 0;
			setLocalStorageItem(
				'redirectUrl',
				JSON.stringify({
					url: `KRAcceptDecline/${type}/${krId}/${objId}`,
				})
			);
			setLocalStorageItem('empId', empId);
		} else {
			//==== if user is accessing page and url is exist
			if (USER_ROUTES.findIndex((item) => item === url) > -1 || ADMIN_ROUTES.findIndex((item) => item === url) > -1) {
				setLocalStorageItem(
					'redirectUrl',
					JSON.stringify({
						url: url,
					})
				);
				setLocalStorageItem('empId', empId);
			}
		}
	};

	/** render route with header */
	const RenderRoute = (props) => {
		let url = props.location.pathname;
		//==== if redirect url is set
		if (props.location.search) {
			const windowUrl = window.location.href;
			let redirectUrl = getParameterByName('redirectUrl', windowUrl);
			const empId = getParameterByName('empId', windowUrl);

			const urlItem = redirectUrl.split('/');
			const urlType = Boolean(urlItem[0]) ? toLower(urlItem[0]) : '';
			if (
				urlType === 'organization' &&
				Boolean(userDetail) &&
				userDetail.loggedInAs &&
				userDetail.loggedInAs === 'Admin'
			) {
				//=== in case of admin redirection to organization
				setRedirectDetails(redirectUrl, empId);
			} else if (
				Boolean(redirectUrl) &&
				Boolean(empId) &&
				Boolean(userDetail) &&
				parseInt(userDetail.employeeId) === parseInt(empId)
			) {
				setRedirectDetails(redirectUrl, empId);
			} else if (Boolean(redirectUrl) && !Boolean(userDetail)) {
				setRedirectDetails(redirectUrl, empId);
			} else if (
				Boolean(redirectUrl) &&
				Boolean(userDetail) &&
				Boolean(empId) &&
				parseInt(userDetail.employeeId) !== parseInt(empId)
			) {
				clearLocalStorage();

				setRedirectDetails(redirectUrl, empId);
			} else {
				clearLocalStorage();
			}
		}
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
					<main role='main' className={url === 'people-view' ? 'people-main-wrapper' : 'main-wrapper'}>
						{props.children}
					</main>
				</div>
			</Fragment>
		);
	};

	const checkForAuthorization = (url) => {
		let redirectUrl = getLocalStorageItem('redirectUrl');
		if (Boolean(redirectUrl)) {
			//=== do not check
		} else if (getLocalStorageItem('userDetail') && (url === '' || url === SECRET_LOGIN || url === '/')) {
			history.push(HOME);
		} else {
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
	const PrivacyPolicyComponent = () => <PrivacyPolicy {...props} />;
	const TermsOfUseComponent = () => <TermsOfUse {...props} />;

	return (
		<Switch>
			<Route path='/secretlogin' exact component={SignInComponent} />
			<Route path='/sso-login' exact component={SsoLogin} />
			<Route path='/forgot-password' exact component={ForgotPasswordComponent} />
			<Route path='/reset-password' exact component={ResetPasswordComponent} />
			<Route path='/custom-login' exact component={CustomDomainComponent} />
			<Route path='/unauthorized' exact />
			<Route path={PRIVACY_POLICY} exact component={PrivacyPolicyComponent} />
			<Route path={TERMS_OF_USE} exact component={TermsOfUseComponent} />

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
				<PrivateRoute path={ALIGNMENTMAPS} exact component={AlignmentMap} />
				<PrivateRoute path={TEST} exact component={Syncfusion} />
				<PrivateRoute path={TEST2} exact component={SyncfusionFunc} />
			</RenderRoute>
		</Switch>
	);
}
