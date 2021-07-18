import React, { useEffect } from 'react';
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from '../../../services/StorageService';

import { useSnackbar } from 'notistack';
import '../../../styles/login.scss';

import { HOME, ORGANIZATIONS } from '../../../config/app-url';

import { loginRequest } from '../../../config/azureAuthConfig';
import { useMsal, useIsAuthenticated } from '@azure/msal-react';

export default function Login(props) {
	const { instance } = useMsal();
	const isAuthenticated = useIsAuthenticated();
	const { enqueueSnackbar } = useSnackbar();

	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	if (userDetail) {
		setLocalStorageItem('LoginAs', 'user');
		props.history.push(HOME);
	}

	//AAD login
	const handleLogin = (loginType) => {
		if (loginType === 'popup') {
			instance
				.loginPopup(loginRequest)
				.then((res) => {
					setLocalStorageItem('signInStatus', 200);
					setLocalStorageItem('tokenId', JSON.stringify(res.idToken));
					props.azureSignInAction({});
				})
				.catch((e) => {
					console.log(e);
				});
		} else if (loginType === 'redirect') {
			instance.loginRedirect(loginRequest).catch((e) => {
				console.log(e);
			});
		}
	};

	useEffect(() => {
		console.log(isAuthenticated);
		if (props.signInStatus !== 200) {
			handleLogin('popup');
		} else {
			// props.azureSignInAction({});
		}

		if (props.signInStatus === 200) {
			setLocalStorageItem('signInStatus', props.signInStatus);
			setLocalStorageItem('userDetail', JSON.stringify(props.entity));
			//setLocalStorageItem('tokenId', JSON.stringify(props.entity.tokenId));
			setLocalStorageItem('isAbleToDesign', false);

			let redirectUrl = getLocalStorageItem('redirectUrl');
			if (Boolean(redirectUrl)) {
				redirectUrl = JSON.parse(redirectUrl);
				if (redirectUrl.url && redirectUrl.url.includes('/')) {
					if (
						redirectUrl.url.includes('Organization') &&
						props.entity.loggedInAs &&
						props.entity.loggedInAs === 'Admin'
					) {
						setLocalStorageItem('LoginAs', 'admin');
						props.history.push(ORGANIZATIONS);
					} else {
						//== if redirect url is set and redirection
						//== is not for login user
						let empId = getLocalStorageItem('empId');
						if (empId && parseInt(empId) !== props.entity.employeeId) {
							removeLocalStorageItem('redirectUrl');
							removeLocalStorageItem('empId');
						}

						setLocalStorageItem('LoginAs', 'user');

						//== if Contributors is set in the redirect url
						if (redirectUrl.url.includes('Contributors')) {
							const itemArray = redirectUrl.url.split('/');
							const goalId = itemArray[1] ? itemArray[1] : 0;
							setLocalStorageItem('highlightGoal', goalId);
							removeLocalStorageItem('redirectUrl');
						}
						props.history.push(HOME);
					}
				} else {
					setLocalStorageItem('LoginAs', 'user');
					props.history.push(redirectUrl.url);
				}
				removeLocalStorageItem('empId');
			} else {
				setLocalStorageItem('LoginAs', 'user');
				props.history.push(HOME);
			}
			//window.location.reload();
		} else if (props.signInStatus === 400) {
			const responseAPI = props.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
		}
		props.updateStatus();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [props.signInStatus]);

	return (
		<section className='sign-in-area'>
			<div>loading...</div>
		</section>
	);
}
