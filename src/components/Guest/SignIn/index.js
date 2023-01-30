import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router';
import {
	clearLocalStorage,
	getLocalStorageItem,
	removeLocalStorageItem,
	setLocalStorageItem,
} from '../../../services/StorageService';
import '../../../styles/pages/login/login.scss';
import { HOME, ORGANIZATIONS, LOGOUT_INITIATOR_URL, DASHBOARD, PERFORM, RECOGNIZE } from '../../../config/app-url';
import { loginRequestForSignIn } from '../../../config/azureAuthConfig';
import { AuthenticatedTemplate, UnauthenticatedTemplate, useMsal, useIsAuthenticated } from '@azure/msal-react';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from 'notistack';
import { WithoutHttpDefaultOrigin, AZURE_LOGOUTURI } from '../../../config/constant';
import { callLoginPostAPI } from '../../../config/graph';
import jwtDecode from 'jwt-decode';
import {} from '../../../action/ssoLogin';
import { Typography } from '@material-ui/core';
import { getDecryptString, getEncryptString } from '../../../config/utils';

const ProfileContent = (props) => {
	const { t } = useTranslation();
	const { instance, accounts } = useMsal();
	const isAuthenticated = useIsAuthenticated();
	// const signInStatus = getLocalStorageItem('signInStatus');
	const origin = window.location.host.indexOf('localhost') >= 0 ? WithoutHttpDefaultOrigin : window.location.host;

	const handleApiCalls = (response) => {
		setLocalStorageItem('tokenId', JSON.stringify(response.idToken));
		setLocalStorageItem('accessTokenId', JSON.stringify(response.accessToken));
		// if (!signInStatus) {
		setLocalStorageItem('signInStatus', 200);
		const userToken = jwtDecode(getLocalStorageItem('tokenId'));
		try {
			document.getElementById('loading-typo').remove();
		} catch {}
		try {
			props
				.tenantAction({
					subDomain: origin,
					emailId: !!userToken.email ? userToken.email : accounts[0] && accounts[0].username,
				})
				.then((resp) => {
					//avoid multiple calls
					if (resp.data.status === 200) {
						props.setFormData({ ...props.formData, loadingMessage: 'Welcome ' + accounts[0].name + '...' });
						setTimeout(() => {
							let imperonateData = getLocalStorageItem('impersonateUserDetail')
								? getLocalStorageItem('impersonateUserDetail')
								: '';
							if (imperonateData.isImpersonate) {
								let imperonateDataObj = {
									isImpersonate: true,
									impersonateUser: imperonateData.emailId,
									impersonatedByUser: userToken.email,
									impersonatedById: 1,
									impersonatedByUserName: `${accounts[0].username}`,
									impersonatedBySupport: true,
								};
								props.azureSignInActionImpersonate(imperonateDataObj);
							} else {
								props.azureSignInAction({});
							}
						}, 2000);
					} else {
						if (resp && resp.data && resp.data.messageList && resp.data.messageList.record) {
							props.setFormData({ ...props.formData, loadingMessage: resp.data.messageList.record });
						} else {
							props.setFormData({
								...props.formData,
								loadingMessage: t('userNotRegistered', { domainName: origin }),
							});
						}
						setTimeout(() => {
							props.logoutUser();
						}, 5000);
					}
					setLocalStorageItem(
						'TenantId',
						resp !== null && resp.data !== null && resp.data.entity !== null ? resp.data.entity.tenant : ''
					);
					setLocalStorageItem(
						'TenantData',
						resp !== null && resp.data !== null && resp.data.entity !== null ? JSON.stringify(resp.data.entity) : ''
					);
				});
		} catch (err) {
			// console.log(err, 'error in try catch tenant api call');
		}
	};

	useEffect(() => {
		if (accounts && accounts[0] && isAuthenticated) {
			setLocalStorageItem('isAuthenticated', isAuthenticated);
			setLocalStorageItem('msalAccounts', JSON.stringify(accounts[0]));
			// Silently acquires an access token which is then attached to a request for MS Graph data
			instance
				.acquireTokenSilent({
					...loginRequestForSignIn,
					account: accounts[0],
				})
				.then((response) => {
					handleApiCalls(response);
				})
				.catch((e) => {
					instance
						.acquireTokenRedirect({
							...loginRequestForSignIn,
							account: accounts[0],
						})
						.then((response) => {
							handleApiCalls(response);
						});
				});
		}
	}, []);

	return <h5 className='card-title'>{props.formData.loadingMessage}</h5>;
};

export default function Login(props) {
	const history = useHistory();
	const { t } = useTranslation();
	const staticData = {
		loadingMessage: t('loading'),
	};
	const [formData, setFormData] = useState(staticData);
	const { instance } = useMsal();
	const { enqueueSnackbar } = useSnackbar();
	// const userDetail = JSON.parse(getLocalStorageItem('userDetail'));

	// if (userDetail) {
	// 	setLocalStorageItem('LoginAs', 'user');
	// 	props.history.push(HOME);
	// }
	/**
	 * Renders information about the signed-in user or a button to retrieve data about the user
	 */

	const logoutUser = () => {
		const isAzureLogout = getLocalStorageItem('isAzureLogout');
		const isDBLogout = getLocalStorageItem('isSSO');
		if (isDBLogout === 'false') {
			window.location.href = window.location.origin + '/logout';
		} else {
			window.location.href = isAzureLogout === 'false' ? window.location.origin + '/logout' : AZURE_LOGOUTURI;
		}
		clearLocalStorage();
		sessionStorage.clear();
	};

	//AAD login
	const handleLogin = (loginType) => {
		if (loginType === 'popup') {
			instance
				.loginPopup(loginRequestForSignIn)
				.then((res) => {
					setLocalStorageItem('signInStatus', 200);
					setLocalStorageItem('tokenId', JSON.stringify(res.idToken));
					setLocalStorageItem('accessTokenId', JSON.stringify(res.accessToken));
					props.azureSignInAction({});
				})
				.catch((e) => {
					// console.log(e);
				});
		} else if (loginType === 'redirect') {
			// handle auth redired/do all initial setup for msal
			instance
				.handleRedirectPromise()
				.then((authResult) => {
					// Check if user signed in
					const accounts = JSON.parse(getLocalStorageItem('msalAccounts'));
					const isAuthenticated = getLocalStorageItem('isAuthenticated');
					if (!accounts || !isAuthenticated) {
						let queryString = props.location.search.split('?emailId=');

						let id = queryString[1] ? queryString[1] : '';
						loginRequestForSignIn.loginHint = id;

						const impersonateUserDetail = getLocalStorageItem('impersonateUserDetail');
						const urlParams = new URLSearchParams(getDecryptString(impersonateUserDetail));
						const origin =
							window.location.host.indexOf('localhost') >= 0 ? WithoutHttpDefaultOrigin : window.location.host;
						let emailID = urlParams.get('emailid') ? urlParams.get('emailid') : false;

						props
							.tenantActionOKR({
								origin: origin,
								emaiId: emailID,
							})
							.then((resp) => {
								//avoid multiple calls
								const isAuthUserValidate = resp.data.entity.isSSO;
								//const isAuthUserValidate = true ;
								setLocalStorageItem('tokenId', JSON.stringify(resp.data.entity.accessToken));
								setLocalStorageItem('TenantId', resp.data.entity.tenant);
								setLocalStorageItem('accessTokenId', JSON.stringify(resp.data.entity.accessToken));
								setLocalStorageItem('isSSO', resp.data.entity.isSSO);
								setLocalStorageItem('subDomain', resp.data.entity.subDomain);
								setLocalStorageItem('isResetLink', emailID);
								// if(emailID == false){
								// 	setLocalStorageItem('userDetail', JSON.stringify({isSSO:resp.data.entity.isSSO}));
								// }else{
								// 	setLocalStorageItem('userDetail', JSON.stringify({emailId:emailID,isSSO:resp.data.entity.isSSO}));
								// }

								if (impersonateUserDetail == '') {
									if (isAuthUserValidate === false) {
										props.history.push('/custom-login');
									} else {
										// redirect anonymous user to login page
										instance.loginRedirect(loginRequestForSignIn).catch((error) => {
											console.log(error);
										});
									}
								}
							});
					}
				})
				.catch((err) => {
					// TODO: Handle errors
					// console.log(err);
				});
		} else if (loginType === 'DBLogin') {
			// handle auth redired/do all initial setup for msal
			const impersonateUserDetail = getLocalStorageItem('impersonateUserDetail');
			const urlParams = new URLSearchParams(getDecryptString(impersonateUserDetail));
			const origin = window.location.host.indexOf('localhost') >= 0 ? WithoutHttpDefaultOrigin : window.location.host;
			let emailID = urlParams.get('emailid') ? urlParams.get('emailid') : null;
			let password = urlParams.get('password') ? urlParams.get('password') : null;

			try {
				props
					.tenantAction({ subDomain: origin, emailId: emailID })
					.then((resp) => {
						setLocalStorageItem(
							'TenantId',
							resp !== null && resp.data !== null && resp.data.entity !== null ? resp.data.entity.tenant : ''
						);
						setLocalStorageItem(
							'TenantData',
							resp !== null && resp.data !== null && resp.data.entity !== null ? JSON.stringify(resp.data.entity) : ''
						);
						//avoid multiple calls
						if (resp.data.status === 200) {
							setFormData({ ...formData, loadingMessage: 'Welcome ' + emailID + '...' });
							props
								.signInActionDB({
									userEmailId: emailID,
									userPassword: password,
								})
								.then((resp) => {
									//avoid multiple calls
									console.log('respLogin=>', resp.data.entity);
									if (resp.data.status === 200) {
										setLocalStorageItem('userDetail', JSON.stringify(resp.data.entity));
										setLocalStorageItem('isAuthenticated', true);
										setLocalStorageItem('signInStatus', 200);
										setLocalStorageItem('isAbleToDesign', false);
										setLocalStorageItem('expiryAlertShown', true);
									}

									props.history.push('/dashboard');
								});
						} else {
							if (resp && resp.data && resp.data.messageList && resp.data.messageList.record) {
								setFormData({ ...formData, loadingMessage: resp.data.messageList.record });
							} else {
								setFormData({ ...formData, loadingMessage: 'messages' });
							}
							setTimeout(() => {
								logoutUser();
							}, 5000);
						}
						setLocalStorageItem(
							'TenantId',
							resp !== null && resp.data !== null && resp.data.entity !== null ? resp.data.entity.tenant : ''
						);
					})
					.catch((e) => {
						// console.log(e);
					});
			} catch (err) {
				console.log(err, 'error in try catch tenant api call');
			}
		} else if (loginType === 'tenantActionOKR') {
			// For Implimenting the SSO DB Drivin Login ************************************
			const impersonateUserDetail = getLocalStorageItem('impersonateUserDetail');
			const urlParams = new URLSearchParams(getDecryptString(impersonateUserDetail));
			const origin = window.location.host.indexOf('localhost') >= 0 ? WithoutHttpDefaultOrigin : window.location.host;
			let emailID = urlParams.get('emailid') ? urlParams.get('emailid') : '';
			let Decpassword = urlParams.get('password') ? urlParams.get('password') : null;
			let DecForgetPass = urlParams.get('ForgetPassword') ? urlParams.get('ForgetPassword') : null;

			try {
				props
					.tenantActionOKR({
						origin: origin,
						emaiId: emailID,
					})
					.then((resp) => {
						//avoid multiple calls
						console.log('resp=>', resp);
						setLocalStorageItem('tokenId', JSON.stringify(resp.data.entity.accessToken));
						setLocalStorageItem('TenantId', resp.data.entity.tenant);
						setLocalStorageItem('accessTokenId', JSON.stringify(resp.data.entity.accessToken));

						setLocalStorageItem('isSSO', resp.data.entity.isSSO);
						setLocalStorageItem('subDomain', resp.data.entity.subDomain);
						//setLocalStorageItem('userDetail', JSON.stringify({emailId:emailID,isSSO:resp.data.entity.isSSO}));

						const isAuthUserValidate = resp.data.entity.isAuthenticated;
						//const isAuthUserValidate = false ;
						const isAuthUserisSSO = resp.data.entity.isSSO;

						if (impersonateUserDetail == '') {
							if (isAuthUserisSSO == true) {
								props.history.push('/custom-login');
							} else if (isAuthUserisSSO == true) {
								props.history.push('/reset-password');
							} else {
								props.history.push('/custom-login');
							}
						} else {
							if (Decpassword == null) {
								if (isAuthUserValidate == true && DecForgetPass == null) {
									props.history.push('/custom-login');
								} else {
									props.history.push('/reset-password');
								}
							} else {
								if (resp.data.entity.isSSO === true) {
									// alert(resp.data.entity.isSSO);
								} else {
									handleLogin('DBLogin');
								}
							}
						}
					});
			} catch (err) {
				console.log(err, 'error in try catch tenant api call');
			}
			// ****************** END ******************************
		}
	};

	useEffect(() => {
		let queryString = props.location.search.split('?code=');
		let id = queryString[1] ? queryString[1] : '';
		const isAuthenticated = getLocalStorageItem('isAuthenticated');
		const tokenId = getLocalStorageItem('tokenId');
		//alert(id);
		const isImpersonateDetail = getDecryptString(id);
		//const isImpersonateDetail = 'emailid=sunny.kushwaha@infoprolearning.com&IsSSO=false';
		const isImpersonateDetailObj = isImpersonateDetail ? isImpersonateDetail : '';

		const urlParams = new URLSearchParams(isImpersonateDetail);
		let emailID = urlParams.get('emailid');
		let password = urlParams.get('password');
		let IsSSO = urlParams.get('IsSSO');

		if (id !== '') {
			if (isAuthenticated || tokenId) {
				clearLocalStorage();
				window.location.reload();
			}
			setLocalStorageItem('impersonateUserDetail', getEncryptString(isImpersonateDetail));
		} else {
			setLocalStorageItem('impersonateUserDetail', '');
		}

		if (id !== '' && isImpersonateDetailObj && !isImpersonateDetailObj.isImpersonate && IsSSO == 'true') {
			setLocalStorageItem('isAzureLogout', 'false');
			callLoginPostAPI(id).then((response) => {
				if (response.status === 401) {
					clearLocalStorage();
					sessionStorage.clear();
					window.location.href = LOGOUT_INITIATOR_URL;
				} else {
					if (response && response.entity) {
						const origin =
							window.location.host.indexOf('localhost') >= 0 ? WithoutHttpDefaultOrigin : window.location.host;

						setLocalStorageItem('tokenId', JSON.stringify(response.entity.id_token));
						setLocalStorageItem('accessTokenId', JSON.stringify(response.entity.access_token));
						setLocalStorageItem('signInStatus', 200);
						props
							.tenantAction({ subDomain: origin, emailId: response.entity.email_id })
							.then((resp) => {
								setLocalStorageItem(
									'TenantId',
									resp !== null && resp.data !== null && resp.data.entity !== null ? resp.data.entity.tenant : ''
								);
								setLocalStorageItem(
									'TenantData',
									resp !== null && resp.data !== null && resp.data.entity !== null
										? JSON.stringify(resp.data.entity)
										: ''
								);
								//avoid multiple calls
								if (resp.data.status === 200) {
									setFormData({ ...formData, loadingMessage: 'Welcome ' + response.entity.email_id + '...' });
									setTimeout(() => {
										props.azureSignInAction({});
									}, 3000);
								} else {
									if (resp && resp.data && resp.data.messageList && resp.data.messageList.record) {
										setFormData({ ...formData, loadingMessage: resp.data.messageList.record });
									} else {
										setFormData({ ...formData, loadingMessage: 'messages' });
									}
									setTimeout(() => {
										logoutUser();
									}, 5000);
								}
								setLocalStorageItem(
									'TenantId',
									resp !== null && resp.data !== null && resp.data.entity !== null ? resp.data.entity.tenant : ''
								);
							})
							.catch((e) => {
								// console.log(e);
							});
					}
				}
			});
		} else {
			const isuserDetailObj = JSON.parse(getLocalStorageItem('userDetail'));
			if (isuserDetailObj) {
				if (!isuserDetailObj.emailId) {
					localStorage.removeItem('userDetail');
				}
			}

			if (!isAuthenticated) {
				const impersonateUserDetail = getLocalStorageItem('impersonateUserDetail');
				const urlParams = new URLSearchParams(getDecryptString(impersonateUserDetail));

				if (!urlParams.get('password')) {
					let password = null;
				} else {
					let password = urlParams.get('password');
				}

				let emailID = urlParams.get('emailid') ? urlParams.get('emailid') : null;
				let IsDBSSO = urlParams.get('IsSSO') ? urlParams.get('IsSSO') : null;

				if (emailID != null && password != null && IsDBSSO == 'false') {
					handleLogin('tenantActionOKR');
				} else if (emailID != null && password == null && IsDBSSO == 'false') {
					handleLogin('tenantActionOKR');
				} else {
					handleLogin('redirect');
				}
			} else {
				// 	props.history.push(HOME);
			}
		}

		if (props.signInStatus === 200) {
			setLocalStorageItem('signInStatus', props.signInStatus);
			setLocalStorageItem('userDetail', JSON.stringify(props.entity));
			setLocalStorageItem('isAbleToDesign', false);

			//==== Get Employee profile related permission
			props.getEmployeePermission(undefined, history);

			//bind current cycle data
			if (props.entity.organisationId) {
				props.orgCurrentCycleAction().then((response) => {
					if (!getLocalStorageItem('cycleDetail')) {
						props.getCycleDetails(`organisationId=${response.data.entity.organisationCycleId}`).then((resp) => {
							setLocalStorageItem('cycleDetail', JSON.stringify(resp.data.entity));
						});
					}
					setLocalStorageItem('cycleId', JSON.stringify(response.data.entity.organisationCycleId));
					setLocalStorageItem('year', response.data.entity.cycleYear);
					setLocalStorageItem('currentYear', response.data.entity.cycleYear);
					props.currentCycleStatus(response.data.entity);

					let redirectUrl = getLocalStorageItem('redirectUrl');
					const empId = getLocalStorageItem('empId');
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
							} else if (redirectUrl.url.includes('perform') && empId && parseInt(empId) === props.entity.employeeId) {
								history.push(PERFORM);
							} else if (
								redirectUrl.url.includes('recognize') &&
								empId &&
								parseInt(empId) === props.entity.employeeId
							) {
								const itemArray = redirectUrl.url.split('/');
								let recognitionId = 0;
								let commentDetailsId = 0;
								if (itemArray.length > 0) {
									recognitionId = itemArray[1] ? parseInt(itemArray[1]) : 0;
									setLocalStorageItem(
										'recognitionHighlight',
										JSON.stringify({
											recognitionId: recognitionId,
										})
									);

									if (itemArray.length > 1) {
										commentDetailsId = itemArray[2] ? parseInt(itemArray[2]) : 0;
										setLocalStorageItem(
											'recognitionCommentHighlight',
											JSON.stringify({
												recognitionId: recognitionId,
												commentDetailsId: commentDetailsId,
											})
										);
									}
								}

								history.push(RECOGNIZE);
							} else {
								//== if redirect url is set and redirection
								//== is not for login user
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
								// props.history.push(HOME);
								props.history.push(DASHBOARD);
								removeLocalStorageItem('impersonateUserDetail');
							}
						} else {
							setLocalStorageItem('LoginAs', 'user');
							props.history.push(redirectUrl.url);
						}
						removeLocalStorageItem('empId');
					} else {
						setLocalStorageItem('LoginAs', 'user');
						props.history.push(DASHBOARD);
						removeLocalStorageItem('impersonateUserDetail');
					}
				});
			}

			//== update onboarding count and call onboarding API if applicable
			props.updateOnboardingCount({ skipCount: props.entity.skipCount, readyCount: props.entity.readyCount });
			// if (
			// 	!props.entity.lastLoginTime ||
			// 	(props.entity && parseInt(props.entity.readyCount) + parseInt(props.entity.skipCount) < 2)
			// ) {
			// 	props.getOnboarding();
			// }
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

	const handleAuthText = () => {
		return document.getElementById('loading-first') ? (
			''
		) : (
			<Typography id='loading-typo' variant='h5'>
				{t('authenticating')}
			</Typography>
		);
	};

	return (
		<section className='sign-in-area'>
			{handleAuthText()}
			<AuthenticatedTemplate>
				<ProfileContent
					{...props}
					tenantAction={props.tenantAction}
					tenantActionOKR={props.tenantActionOKR}
					signInActionDB={props.signInActionDB}
					azureSignInAction={props.azureSignInAction}
					formData={formData}
					setFormData={setFormData}
					logoutUser={logoutUser}
					staticData={staticData}
				/>
			</AuthenticatedTemplate>

			<UnauthenticatedTemplate>
				<Typography id='loading-first' variant='h5'>
					{t('loading')}
				</Typography>
			</UnauthenticatedTemplate>
		</section>
	);
}
