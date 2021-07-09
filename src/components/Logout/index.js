import React from 'react';
import { Box } from '@material-ui/core';
import { useMsal, useIsAuthenticated } from '@azure/msal-react';
import { loginRequest } from '../../config/azureAuthConfig';
import { Button } from '@material-ui/core';
import { LOGIN_INITIATOR_URL } from '../../config/app-url';

export default function Logout() {
	//AAD login
	// const { instance } = useMsal();
	// const isAuthenticated = useIsAuthenticated();
	// const handleLogin = (loginType) => {
	// 	if (loginType === 'popup') {
	// 		instance.loginPopup(loginRequest).catch((e) => {
	// 			console.log(e);
	// 		});
	// 	}
	// };
	return (
		<section className='sign-in-area'>
			You are successfully logout
			<Button
				type='button'
				className='btn1 login-btn'
				onClick={() => {
					window.location = LOGIN_INITIATOR_URL;
				}}
			>
				Click here
			</Button>
			to Login
		</section>
	);
}
