import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Typography, FormControl, Input, InputAdornment, IconButton, Button, FormHelperText } from '@material-ui/core';
import LoginImage from '../../../images/login-bg.svg';
import Logo from '../../../images/okr-logo.svg';
import { VisibilityOff, Visibility } from '../../../config/svg/ProfileSvg';
import { Link } from 'react-router-dom';
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from '../../../services/StorageService';
import { getQuarterStartEnd } from '../../../config/utils';
import { useHistory } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import '../../../styles/login.scss';
import { ProfileIcon } from '../../../config/svg/CommonSvg';

import { HOME, ORGANIZATIONS } from '../../../config/app-url';
import { ClientLogo } from '../../Common/ClientLogo';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import axios from 'axios';

import { loginRequest } from '../../../config/azureAuthConfig';
import { AuthenticatedTemplate, UnauthenticatedTemplate, useMsal, useIsAuthenticated } from '@azure/msal-react';
import { callMsGraph } from '../../../config/graph';

export default function Login(props) {
	const { t } = useTranslation();
	let { currentYear } = getQuarterStartEnd();
	const { enqueueSnackbar } = useSnackbar();
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [formData, setFormData] = React.useState({
		userName: '',
		password: '',
		showPassword: false,
		formValid: false,
		isEmailValid: false,
		isPasswordValid: false,
		messageList: {},
	});

	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	if (userDetail) {
		setLocalStorageItem('LoginAs', 'user');
		props.history.push(HOME);
	}


	//AAD login
	const { instance } = useMsal();
	const isAuthenticated = useIsAuthenticated();
		useEffect(()=>{
			debugger;
			console.log(isAuthenticated);
	       handleLogin('popup');
		
	 	},[]);

	const handleLogin = (loginType) => {
		if (loginType === 'popup') {
			instance.loginPopup(loginRequest).catch((e) => {
				console.log(e);
			});
		} else if (loginType === 'redirect') {
			instance.loginRedirect(loginRequest).catch((e) => {
				console.log(e);
			});
		}
	};

	const handleAzure = (loginType) => {
		debugger;
		var axios = require('axios').default;
		var options = {
			method: 'POST',
			url: 'https://login.microsoftonline.com/e648628f-f65c-40cc-8a28-c601daf26a89/oauth2/v2.0/token',
			headers: {
				'content-type': 'application/x-www-form-urlencoded',
				'Access-Control-Allow-Origin': '*',
				'Access-Control-Allow-Methods': '*',
				'Access-Control-Allow-Headers': '*',
			},
			data: {
				//   grant_type: 'password',
				//   username: 'user@example.com',
				//   password: 'pwd',
				//   audience: 'YOUR_API_IDENTIFIER',
				//   scope: 'read:sample',
				//   client_id: 'YOUR_CLIENT_ID',
				//   client_secret: 'YOUR_CLIENT_SECRET'

				client_id: 'ad2e6351-5e26-46e7-90bc-e449934f43e2',
				client_secret: 'Ph_qb4deK3Bm.~0_4-JsPsR6p~~Dw56q-l',
				scope: 'user.read%20openid%20profile%20offline_access',
				username: 'shiv.kumar@compunneldigital.com',
				password: 'Abcd@123456',
				grant_type: 'password',
				redirectUri:'https://unlockokr-ui-dev.azurewebsites.net',

				// grant_type:'client_credentials',
				// client_secret:'Ph_qb4deK3Bm.~0_4-JsPsR6p~~Dw56q-l',
				// client_id:'ad2e6351-5e26-46e7-90bc-e449934f43e2',
				// code:'AUTHORIZATION_CODE',
				// scope:'https://graph.microsoft.com/.default'
			},
		};
		axios
			.request(options)
			.then(function (response) {
				console.log(response.data);
			})
			.catch(function (error) {
				console.error(error);
			});
	};

	const handleLogout = (logoutType) => {
		debugger;
		if (logoutType === 'popup') {
			instance.logoutPopup({
				postLogoutRedirectUri: '/',
				mainWindowRedirectUri: '/',
			}).then(()=>{

			//localStorage.clear();
			props.history.push("logout");
			 });

		} else if (logoutType === 'redirect') {
			instance.logoutRedirect({
				postLogoutRedirectUri: '/',
			}).then(()=>{

				//localStorage.clear();
				//props.history.push("logout");
			 });
			
		}
	};
	/**
	 * Renders information about the signed-in user or a button to retrieve data about the user
	 */
	const ProfileContent = () => {
		debugger;
		const { instance, accounts } = useMsal();
		const [graphData, setGraphData] = useState(null);
console.log(isAuthenticated);
		instance
			.acquireTokenSilent({
				...loginRequest,
				account: accounts[0],
			})
			.then((response) => {
				debugger;
				setLocalStorageItem('signInStatus', 200);
				console.log(response.accessToken);
				setLocalStorageItem('tokenId', JSON.stringify(response.accessToken));
				const data = {
					// userEmail: 'puja.kumari@compunneldigital.com'
					// userName: 'puja.kumari@compunneldigital.com',
					// password: 'abcd@1234'
				};
				props.azureSignInAction(data);

				
			});

		function RequestProfileData() {
			// Silently acquires an access token which is then attached to a request for MS Graph data
			instance
				.acquireTokenSilent({
					...loginRequest,
					account: accounts[0],
				})
				.then((response) => {
					callMsGraph(response.accessToken).then((response) => setGraphData(response));
				});
		}

		return (
			<>
				{/* <h5 className='card-title'>Welcome {accounts !=null && accounts[0]!=null && accounts[0].name}</h5> */}
				{graphData && (
					<Button variant='secondary' onClick={RequestProfileData}>
						Request Profile Information
					</Button>
				)}
			</>
		);
	};

	const testData = {
		username: 'piyush.kumar@compunneldigital.com',
		password: 'Mouse@2020',
		grant_type: 'password',
		client_id: 'ad2e6351-5e26-46e7-90bc-e449934f43e2',
		scope: 'api://ad2e6351-5e26-46e7-90bc-e449934f43e2/default',
		client_Secret: 'Ph_qb4deK3Bm.~0_4-JsPsR6p~~Dw56q-l',
	};
	const hitAzureAD = () => {
		return axios({
			method: 'POST',
			url: 'https://login.microsoftonline.com/e648628f-f65c-40cc-8a28-c601daf26a89/oauth2/v2.0/token',
			headers: {
				'Access-Control-Allow-Origin': '*',
				'Access-Control-Allow-Headers': 'Origin, X-Requested-With, Content-Type, Accept',
			},
			testData,
		});
	};

	const handleChange = (prop) => (event) => {
		setIsFormSubmit(false);
		const value = event.target.value;
		if (prop === 'userName') {
			let emlValid = value.match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i) ? true : false;
			let psdValid = formData.password.length > 0 ? true : false;
			setFormData({
				...formData,
				userName: value.trim(),
				isEmailValid: emlValid,
				isPasswordValid: psdValid,
				formValid: value.trim() && formData.password.trim() && emlValid && psdValid,
			});
		} else if ((prop = 'password')) {
			let emlValid = formData.userName.match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i) ? true : false;
			let psdValid = value.length > 0 ? true : false;
			setFormData({
				...formData,
				password: value.trim(),
				isEmailValid: emlValid,
				isPasswordValid: psdValid,
				formValid: formData.userName.trim() && value.trim() && emlValid && psdValid,
			});
		} else {
			setFormData({ ...formData, [prop]: event.target.value });
		}
	};

	const handleClickShowPassword = () => {
		setFormData({ ...formData, showPassword: !formData.showPassword });
	};

	const handleMouseDownPassword = (event) => {
		event.preventDefault();
	};

	useEffect(() => {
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
			window.location.reload();
		} else if (props.signInStatus === 400) {
			const responseAPI = props.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
		}
		props.updateStatus();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [props.signInStatus]);

	const submitForm = (e) => {
		e.preventDefault();
		setIsFormSubmit(true);
		if (formData.formValid) {
			const data = {
				userName: formData.userName,
				password: formData.password,
			};
			props.sigInAction(data);
		}
	};

	/*======= Change Navigation ========*/
	const history = useHistory();
	const updateCurrentRoute = (e, route) => {
		e.preventDefault();
		props.updateRoute(route);
		history.push(route);
	};
	/*===== Change Navigation END ======*/

	return (
		<section className='sign-in-area' >
		{/* <div className='login-screen'>
				<div className='inner'>
					<div className='img-inner-wrapper'>
						<ClientLogo className='client-logo' />
						<AnimatedIcon className='' width='348' type='image/svg+xml' alt='Login' imagePath={LoginImage} />
					</div>
				</div>
				<div className='inner login-form-area'>
					<div className='login-inner-wrapper'>
						<img src={Logo} className='logo' alt='' />
						<Typography variant='h2'>{t('welcome')}</Typography>
						<Typography>{t('requestAccount')}</Typography>
						<form className='login-inner-form' onSubmit={submitForm}>
							<FormControl variant='outlined' style={{ width: '100%' }} error={isFormSubmit && !formData.userName}>
								<Input
									id='input-with-icon-adornment'
									value={formData.userName}
									placeholder={t('emailPlaceholder')}
									onChange={handleChange('userName')}
									endAdornment={
										<InputAdornment position='end'>
											<ProfileIcon />
										</InputAdornment>
									}
								/>
								{isFormSubmit && !formData.userName && <FormHelperText>{t('emailRequired')}</FormHelperText>}
								{isFormSubmit && formData.userName && !formData.isEmailValid && (
									<FormHelperText>{t('emailInvalid')}</FormHelperText>
								)}
							</FormControl>
							<FormControl
								variant='outlined'
								style={{ width: '100%' }}
								className='pass-txtbox'
								error={isFormSubmit && !formData.password}
							>
								<Input
									type={formData.showPassword ? 'text' : 'password'}
									value={formData.password}
									placeholder={t('passwordPlaceholder')}
									onChange={handleChange('password')}
									endAdornment={
										<InputAdornment position='end'>
											<IconButton
												disableRipple='true'
												aria-label={t('ResetPasswordInputAriaLabel')}
												onClick={handleClickShowPassword}
												onMouseDown={handleMouseDownPassword}
											>
												{formData.showPassword ? <Visibility /> : <VisibilityOff />}
											</IconButton>
										</InputAdornment>
									}
								/>
								{isFormSubmit && !formData.password && <FormHelperText>{t('passwordRequired')}</FormHelperText>}
								{isFormSubmit && formData.password && !formData.isPasswordValid && (
									<FormHelperText>{t('passwordInvalid')}</FormHelperText>
								)}
							</FormControl>
							<div className='forget-pass'>
								<Link onClick={(e) => updateCurrentRoute(e, '/forgot-password')}>{t('forgotPassword')}</Link>
							</div>
							<Button type='submit' className='btn1 login-btn'>
								{t('logIn')}
							</Button>
							{!isAuthenticated ? (
								<Button type='button' className='btn1 login-btn' onClick={() => handleLogin('popup')}>
									AAD Login
								</Button>

							) : (
								<Button type='button' className='btn1 login-btn' onClick={() => handleLogout('popup')}>
									Logout
								</Button>
							)}
							
						</form>
						

						<div className='footer-content'>
							<Typography variant='body2'>
								&copy; {currentYear} {t('infoproRights')}
								{' | '}
								<Link target='_blank' to='/privacy-policy'>
									{t('privacyPolicy')}
								</Link>
							</Typography>
						</div>
					</div>
				</div>
			</div>
		 */}
		 {!isAuthenticated ? (
								<Button type='button' className='btn1 login-btn' onClick={() => handleLogin('popup')}>
									AAD Login
								</Button>

							) : (
								<Button type='button' className='btn1 login-btn' onClick={() => handleLogout('popup')}>
									Logout
								</Button>
							)}
		 <AuthenticatedTemplate>
							<ProfileContent />{' '}
						</AuthenticatedTemplate>
		</section>
	);
}
