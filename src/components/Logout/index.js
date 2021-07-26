import React from 'react';
import { Button } from '@material-ui/core';
import { LOGIN_INITIATOR_URL } from '../../config/app-url';

export default function Logout() {	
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
