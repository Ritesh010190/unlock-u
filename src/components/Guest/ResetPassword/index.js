import React, { Fragment, useState } from 'react';
import '../../../styles/login.scss';
import '../../SignIn/style.scss';
import { Typography, FormControl, Input, InputAdornment, IconButton, Button, FormHelperText } from '@material-ui/core';
import Logo from '../../../images/okr-logo.svg';
import VisibilityOff from '../../../images/hide-password-icon.svg';
import Visibility from '../../../images/visible-password.svg';
import { Link } from 'react-router-dom';
import CatWalkImage from '../../../images/login5_catwalk.svg';

export default function ResetPassword(props) {
	// const handleChange = (prop) => (event) => {
	// 	setformData({ ...formData, [prop]: event.target.value });
	// };

	const handleClickShowPassword = () => {
		setFormData({ ...formData, showPassword: !formData.showPassword });
	};
	const handleClickShowRePassword = () => {
		setFormData({ ...formData, showRePassword: !formData.showRePassword });
	};

	const handleMouseDownPassword = (event) => {
		event.preventDefault();
	};
	const handleMouseDownRePassword = (event) => {
		event.preventDefault();
	};
	const [loader, setLoader] = useState('false');
	const [formData, setFormData] = React.useState({
		password: '',
		rePassword: '',
		showPassword: false,
		showRePassword: false,
		formValid: false,
		isPasswordValid: false,
		isRePasswordValid: false,
		messageList: {},
	});
	const handleChange = (prop) => (event) => {
		console.log(prop, event);
		const value = event.target.value;
		if ((prop = 'password')) {
			let psdValid = value.length > 3 ? true : false;
			setFormData({
				...formData,
				password: value.trim(),
				isPasswordValid: psdValid,
				formValid: value.trim() && psdValid,
			});
		} else if ((prop = 'repassword')) {
			let psdValid = value.length > 3 ? true : false;
			setFormData({
				...formData,
				repassword: value.trim(),
				isPasswordValid: psdValid,
				formValid: value.trim() && psdValid,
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
							<img src={CatWalkImage} className='img1' alt='' />
						</div>
					</div>
					<div className='inner login-screen'>
						<div className='login-inner-wrapper reset-inner-form'>
							<img src={Logo} className='logo' alt='' />
							<Typography variant='h5'>Create password</Typography>
							<Typography>Please enter a new password. </Typography>
							<form className='login-inner-form reset-form' onSubmit={submitForm}>
								<FormControl variant='outlined' style={{ width: '100%' }} className='pass-txtbox'>
									<Input
										id='standard-adornment-password'
										type={formData.showPassword ? 'text' : 'password'}
										value={formData.password}
										onChange={handleChange('password')}
										placeholder='Password'
										className='password'
										endAdornment={
											<InputAdornment position='end'>
												<IconButton
													aria-label='toggle password visibility'
													onClick={handleClickShowPassword}
													onMouseDown={handleMouseDownPassword}
												>
													{formData.showPassword ? <img src={Visibility} alt='' /> : <img src={VisibilityOff} alt='' />}
												</IconButton>
											</InputAdornment>
										}
									/>
								</FormControl>
								<FormControl variant='outlined' style={{ width: '100%' }} className='repass-txtbox'>
									<Input
										id='standard-adornment-retype-password'
										type={formData.showRePassword ? 'text' : 'password'}
										value={formData.repassword}
										onChange={handleChange('repassword')}
										placeholder='Retype Password'
										className='reset-pass'
										endAdornment={
											<InputAdornment position='end'>
												<IconButton
													aria-label='toggle password visibility'
													onClick={handleClickShowRePassword}
													onMouseDown={handleMouseDownRePassword}
												>
													{formData.showRePassword ? (
														<img src={Visibility} alt='' />
													) : (
														<img src={VisibilityOff} alt='' />
													)}
												</IconButton>
											</InputAdornment>
										}
									/>
								</FormControl>

								<Button className='btn1 login-btn' disabled={!formData.formValid}>
									Create
								</Button>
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
