import React, { Fragment, useState, useEffect } from 'react';
import '../../../styles/login.scss';
import '../SignIn/style.scss';
import { Typography, FormControl, Input, InputAdornment, IconButton, Button, FormHelperText } from '@material-ui/core';
import Logo from '../../../images/okr-logo.svg';
import VisibilityOff from '../../../images/hide-password-icon.svg';
import Visibility from '../../../images/visible-password.svg';
import { Link } from 'react-router-dom';
import CatWalkImage from '../../../images/login5_catwalk.svg';
import { useSnackbar } from 'notistack';
import { getQuarterStartEnd } from '../../../config/utils';
import { generate } from 'rxjs';

export default function ResetPassword(props) {
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [isTokenExpire, setIsTokenExpire] = useState(false);
	useEffect(() => {
		let queryString = props.location.search.split('?id=');
		let id = queryString[1] ? queryString[1] : '';
		if (id !== '') {
			localStorage.clear();
			localStorage.setItem('tokenId', JSON.stringify(id));
		}
	}, [props.location.search]);

	const { enqueueSnackbar } = useSnackbar();
	let { currentYear } = getQuarterStartEnd();
	const handleClickShowPassword = () => {
		setFormData({ ...formData, showPassword: !formData.showPassword });
	};
	const handleClickShowRePassword = () => {
		setFormData({ ...formData, showRePassword: !formData.showRePassword });
	};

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
		const value = event.target.value;
		if (prop === 'password') {
			let psdValid = value.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/) ? true : false;
			setFormData({
				...formData,
				password: value.trim(),
				isPasswordValid: psdValid,
				formValid: value.trim() && formData.rePassword.trim() && psdValid && formData.isRePasswordValid,
			});
		} else if (prop === 'rePassword') {
			setFormData({
				...formData,
				rePassword: value.trim(),
				isRePasswordValid: formData.password === value.trim(),
				formValid:
					value.trim() && formData.password.trim() && formData.isPasswordValid && formData.password === value.trim(),
			});
		} else {
			setFormData({ ...formData, [prop]: event.target.value });
		}
	};

	const submitForm = (e) => {
		e.preventDefault();
		setIsFormSubmit(true);
		if (formData.formValid) {
			let data = {
				newPassword: formData.password,
			};
			props.resetPasswordAction(data);
		}
	};

	const generateMail = () => {
		props.generateResetPasswordMail()
			.then((response) => {
				setIsTokenExpire(false);
				if (response && response.data) {
					const responseAPI = response.data.messageList;
					const keys = Object.keys(responseAPI);
					const messages = keys.map((item) => responseAPI[item]);
					enqueueSnackbar(`${messages} `, { variant: 'success', autoHideDuration: 5000 });
				}
			})
	}

	useEffect(() => {
		const responseAPI = props.messageList;
		const keys = Object.keys(responseAPI);
		const messages = keys.map((item) => responseAPI[item]);
		if (props.resetPasswordStatus === 200) {
			localStorage.clear();
			enqueueSnackbar(`${messages} `, { variant: 'success', autoHideDuration: 5000 });
			props.history.push('/');
		} else if (props.resetPasswordStatus === 400) {
			enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
		} else if (props.resetPasswordStatus === 401) {
			setIsTokenExpire(true);
			enqueueSnackbar(`Request token is not valid`, { variant: 'error', autoHideDuration: 5000 });
		}
		props.updateStatus();
	}, [props.resetPasswordStatus]);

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
								{ isTokenExpire &&
								<Typography>Your token is expired 
									<Link onClick={() => generateMail()}> click here </Link>
									 to generate new.</Typography>
								}
								<FormControl
									variant='outlined'
									style={{ width: '100%' }}
									className='pass-txtbox'
									error={isFormSubmit && !formData.isPasswordValid}
								>
									<Input
										id='standard-adornment-password'
										type={formData.showPassword ? 'text' : 'password'}
										value={formData.password}
										onChange={handleChange('password')}
										placeholder='Password'
										className='password'
										endAdornment={
											<InputAdornment position='end'>
												<IconButton aria-label='toggle password visibility' onClick={handleClickShowPassword}>
													{formData.showPassword ? <img src={Visibility} alt='' /> : <img src={VisibilityOff} alt='' />}
												</IconButton>
											</InputAdornment>
										}
									/>
									{!formData.isPasswordValid && ( <FormHelperText className='pass-error'>{`A strong password is at least 8 characters long and includes uppercase and lowercase letters, numbers, and symbols.`}</FormHelperText> )}
								</FormControl>
								<FormControl
									variant='outlined'
									style={{ width: '100%' }}
									className='repass-txtbox'
									error={isFormSubmit && !formData.isRePasswordValid}
								>
									<Input
										id='standard-adornment-retype-password'
										type={formData.showRePassword ? 'text' : 'password'}
										value={formData.rePassword}
										onChange={handleChange('rePassword')}
										placeholder='Retype Password'
										className='reset-pass'
										endAdornment={
											<InputAdornment position='end'>
												<IconButton aria-label='toggle password visibility' onClick={handleClickShowRePassword}>
													{formData.showRePassword ? (
														<img src={Visibility} alt='' />
													) : (
														<img src={VisibilityOff} alt='' />
													)}
												</IconButton>
											</InputAdornment>
										}
									/>
									{isFormSubmit && !formData.isRePasswordValid && (
										<FormHelperText>{`Password and confirm password does not match`}</FormHelperText>
									)}
								</FormControl>

								<Button type='submit' className='btn1 login-btn'>
									Create
								</Button>
							</form>

							<div className='footer-content'>
								&copy; {currentYear} Infopro Learning, Inc. All rights reserved. <Link>Privacy Policy</Link>
							</div>
						</div>
					</div>
				</div>
			</section>
		</Fragment>
	);
}
