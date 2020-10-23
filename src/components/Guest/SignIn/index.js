import React, { useState, useEffect } from 'react';
import '../../../styles/login.scss';
import './style.scss';
import { Typography, FormControl, Input, InputAdornment, IconButton, Button, FormHelperText } from '@material-ui/core';
import LoginImage from '../../../images/login-bg.svg';
import Logo from '../../../images/okr-logo.svg';
import { ProfileIcon, VisibilityOff, Visibility } from '../../../config/svg/ProfileSvg';
import { Link } from 'react-router-dom';
import { getLocalStorageItem, setLocalStorageItem } from '../../../services/StorageService';
import { getQuarterStartEnd } from '../../../config/utils';
import { useHistory } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import Checkbox from '@material-ui/core/Checkbox';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function Login(props) {
	AOS.init();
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
		if (userDetail.loggedInAs && userDetail.loggedInAs === 'Admin') {
			setLocalStorageItem('LoginAs', 'admin');
			props.history.push('/organization');
		} else {
			setLocalStorageItem('LoginAs', 'user');
			props.history.push('/unlock-me');
		}
	}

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
			setLocalStorageItem('tokenId', JSON.stringify(props.entity.tokenId));
			setLocalStorageItem('isAbleToDesign', false);

			if (props.entity.loggedInAs && props.entity.loggedInAs === 'Admin') {
				setLocalStorageItem('LoginAs', 'admin');
				props.history.push('/organization');
			} else {
				setLocalStorageItem('LoginAs', 'user');
				props.history.push('/unlock-me');
			}
			window.location.reload();
		} else if (props.signInStatus === 400) {
			const responseAPI = props.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
		}
		props.updateStatus();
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
		<section className='sign-in-area'>
			<div className='login-screen'>
				<div className='inner' data-aos='fade-in'>
					<div className='img-inner-wrapper'>
						<img src={LoginImage} className='img1' alt='' />
					</div>
				</div>
				<div className='inner login-screen left-login-panel'>
					<div className='login-inner-wrapper ' data-aos='fade-in' data-aos-delay='50' data-aos-duration='1500'>
						<img src={Logo} className='logo' alt='' />
						<Typography variant='h5'>Welcome</Typography>
						<Typography>Don't have an account? Request an UnlockOKR ID</Typography>
						<form className='login-inner-form' onSubmit={submitForm}>
							<FormControl error={isFormSubmit && !formData.userName}>
								<Input
									id='input-with-icon-adornment'
									value={formData.userName}
									onChange={handleChange('userName')}
									endAdornment={
										<InputAdornment position='end'>
											<ProfileIcon />
										</InputAdornment>
									}
								/>
								{isFormSubmit && !formData.userName && <FormHelperText>{`Email is required`}</FormHelperText>}
								{isFormSubmit && formData.userName && !formData.isEmailValid && (
									<FormHelperText>{`Email is not valid`}</FormHelperText>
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
									onChange={handleChange('password')}
									endAdornment={
										<InputAdornment position='end'>
											<IconButton
												aria-label='toggle password visibility'
												onClick={handleClickShowPassword}
												onMouseDown={handleMouseDownPassword}
											>
												{formData.showPassword ? <Visibility /> : <VisibilityOff />}
											</IconButton>
										</InputAdornment>
									}
								/>
								{isFormSubmit && !formData.password && <FormHelperText>{`Password is required`}</FormHelperText>}
								{isFormSubmit && formData.password && !formData.isPasswordValid && (
									<FormHelperText>{`Password is not valid`}</FormHelperText>
								)}
							</FormControl>
							<div className='login-inner-info'>
								<FormControlLabel
									value='end'
									control={<Checkbox color='primary' />}
									label='Remember Me?'
									labelPlacement='end'
									className='remember-me'
								/>
								<div className='forget-pass'>
									<Link onClick={(e) => updateCurrentRoute(e, '/forgot-password')}>Forgot Password?</Link>
								</div>
							</div>
							<Button type='submit' className='btn1 login-btn'>
								Log In
							</Button>
						</form>
						<div className='footer-content'>
							&copy; {currentYear} Infopro Learning, Inc. All rights reserved.
							<Link onClick={(e) => updateCurrentRoute(e, '/privacy-policy')}> Privacy Policy</Link>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
