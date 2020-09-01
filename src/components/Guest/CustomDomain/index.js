import React, { Fragment, useState } from 'react';
import '../../../styles/login.scss';
import '../../SignIn/style.scss';
import {
	Typography,
	FormControl,
	Input,
	InputAdornment,
	IconButton,
	FormGroup,
	FormControlLabel,
	Checkbox,
	Button,
	FormHelperText,
} from '@material-ui/core';
import Logo from '../../../images/okr-logo.svg';
import LoginImage from '../../../images/login-bg.svg';
import UserIcon from '../../../images/user-icon2.svg';
import { Link } from 'react-router-dom';

export default function CustomDomain(props) {
	const [loader, setLoader] = useState('false');
	const [formData, setFormData] = React.useState({
		userName: '',
		formValid: false,
		isEmailValid: false,
		messageList: {},
	});
	const handleChange = (prop) => (event) => {
		const value = event.target.value;
		if (prop === 'userName') {
			let emlValid = value.match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i) ? true : false;
			setFormData({
				...formData,
				userName: value.trim(),
				isEmailValid: emlValid,
				formValid: value.trim() && emlValid,
			});
		} else {
			setFormData({ ...formData, [prop]: event.target.value });
		}
	};

	const submitForm = (e) => {
		e.preventDefault();
		setLoader(true);
		if (formData.formValid) {
			const data = {
				userName: formData.userName,
				password: formData.password,
			};
			props.sigInAction(data);
		}
	};

	return (
		<Fragment>
			<section className='sign-in-area'>
				<div className='login-screen'>
					<div className='inner'>
						<div className='img-inner-wrapper'>
							<img src={LoginImage} className='img1' alt='' />
						</div>
					</div>
					<div className='inner login-screen'>
						<div className='login-inner-wrapper custom-domain-content'>
							<img src={Logo} className='logo' alt='' />
							<Typography variant='h5'>Use Custom Domain</Typography>
							<Typography>To go to your company's login page, enter the custom domain name.</Typography>
							<form className='login-inner-form domain-form'>
								<FormControl>
									<Input
										id='input-with-icon-adornment'
										placeholder='Custom Domain'
										endAdornment={
											<InputAdornment position='end'>
												<img src={UserIcon} alt='' />
											</InputAdornment>
										}
									/>
								</FormControl>
								<Typography className='info-domain'>https://domain.unlockokr.com</Typography>

								<Link to='/custom-domain-login'>
									<Button className='btn1 login-btn'>Continue</Button>
								</Link>
								<Link to='/login'>Back</Link>
							</form>

							<div className='footer-content'>
								&copy; 2020 Infopro Learning, Inc. All rights reserved. | <Link>Privacy Policy</Link>
							</div>
						</div>
					</div>
				</div>
			</section>
		</Fragment>
	);
}
