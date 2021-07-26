import React, { useEffect} from 'react';
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from '../../../services/StorageService';
import { useSnackbar } from 'notistack';
import '../../../styles/login.scss';
import { HOME, ORGANIZATIONS } from '../../../config/app-url';
import { loginRequest } from '../../../config/azureAuthConfig';
import { AuthenticatedTemplate, UnauthenticatedTemplate, useMsal ,useIsAuthenticated} from "@azure/msal-react";

export default function Login(props) {
	const { instance } = useMsal();
	const { enqueueSnackbar } = useSnackbar();
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));

	if (userDetail) {
		setLocalStorageItem('LoginAs', 'user');
		props.history.push(HOME);
	}

	/**
	 * Renders information about the signed-in user or a button to retrieve data about the user
	 */
	const ProfileContent = () => {
		const { instance, accounts} = useMsal();
		const isAuthenticated = useIsAuthenticated();
		if((accounts && accounts[0]) && isAuthenticated)
		{
			setLocalStorageItem('isAuthenticated', isAuthenticated);
			setLocalStorageItem('msalAccounts', JSON.stringify(accounts[0]));
			// Silently acquires an access token which is then attached to a request for MS Graph data
			instance.acquireTokenSilent({
				...loginRequest,
				account: accounts[0]
			}).then((response) => {
				setLocalStorageItem('tokenId', JSON.stringify(response.idToken));
				const signInStatus = getLocalStorageItem('signInStatus');
				if(!signInStatus)//avoid multiple calls
				{
					props.azureSignInAction({});
					setLocalStorageItem('signInStatus', 200);
				}
			});
		}
		return (
			<h5 className="card-title">Welcome {accounts[0].name}...</h5>
		);
	};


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
			// handle auth redired/do all initial setup for msal
			instance.handleRedirectPromise().then(authResult=>{
				// Check if user signed in 
				const accounts =  JSON.parse(getLocalStorageItem('msalAccounts'));
				const isAuthenticated =  getLocalStorageItem('isAuthenticated');
				if(!accounts || !isAuthenticated){
				// redirect anonymous user to login page 
					instance.loginRedirect(loginRequest).catch((error) => {
						console.log(error);
					});
				}
			}).catch(err=>{
				// TODO: Handle errors
				console.log(err);
			});
		}
	};

	useEffect(() => {
		const isAuthenticated = getLocalStorageItem('isAuthenticated');
		if (!isAuthenticated) {
			handleLogin('redirect');
		}

		if (props.signInStatus === 200) {
			setLocalStorageItem('signInStatus', props.signInStatus);
			setLocalStorageItem('userDetail', JSON.stringify(props.entity));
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
            <AuthenticatedTemplate>
                <ProfileContent />
            </AuthenticatedTemplate>

            <UnauthenticatedTemplate>
                <div>loading...</div>
            </UnauthenticatedTemplate>
		</section>
	);
}
