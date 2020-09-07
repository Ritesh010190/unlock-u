import React, { Fragment, useState } from 'react';
import '../../../styles/login.scss';
import '../SignIn/style.scss';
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
import VisibilityOff from '../../../images/hide-password-icon.svg';
import Visibility from '../../../images/visible-password.svg';
import { Link } from 'react-router-dom';
import { getQuarterStartEnd } from '../../../config/utils';

export default function CustomDomain(props) {
	let { currentYear } = getQuarterStartEnd();
	const [loader, setLoader] = useState('false');
	const [formData, setFormData] = React.useState({
		url: '',
		password: '',
		username: '',
		showPassword: false,
		formValid: false,
		isUrlValid: false,
		messageList: {},
	});
	const handleChange = (prop) => (event) => {
		const value = event.target.value;
		if (prop === 'url') {
			let urlValid = value.match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i) ? true : false;
			setFormData({
				...formData,
				url: value.trim(),
				isUrlValid: urlValid,
				formValid: value.trim() && urlValid,
			});
		} else {
			setFormData({ ...formData, [prop]: event.target.value });
		}
	};
	// const handleChange = (prop) => (event) => {
	// 	setValues({ ...values, [prop]: event.target.value });
	// };

	const handleClickShowPassword = () => {
		setFormData({ ...formData, showPassword: !formData.showPassword });
	};

	const handleMouseDownPassword = (event) => {
		event.preventDefault();
	};

	const submitForm = (e) => {
		e.preventDefault();
		setLoader(true);
		if (formData.formValid) {
			const data = {
				url: formData.url,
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
						<div className='login-inner-wrapper custom-domain-content custom-login'>
							<img src={Logo} className='logo' alt='' />
							<Typography variant='h5'>Use Custom Domain</Typography>
							<Typography>To go to your company's login page, enter the custom domain name.</Typography>
							<form className='login-inner-form domain-form ' onSubmit={submitForm}>
								<FormControl>
									<Input
										id='input-with-icon-adornment'
										placeholder='Custom Domain'
										value={formData.url}
										onChange={handleChange('url')}
										endAdornment={
											<InputAdornment position='end'>
												<img src={UserIcon} alt='' />
											</InputAdornment>
										}
									/>
									{formData.url && !formData.isUrlValid && <FormHelperText>{`URL is not valid`}</FormHelperText>}
									{formData.url && formData.isUrlValid && formData.messageList.url && (
										<FormHelperText>{formData.messageList.url}</FormHelperText>
									)}
								</FormControl>
								<Typography className='info-domain'>https://domain.unlockokr.com</Typography>

								<Button className='btn1 login-btn' disabled={!formData.formValid}>
									Continue
								</Button>
								<Link to='/login'>Back</Link>
								<div className='custom-login-form'>
									<FormControl>
										<Input
											id='input-with-icon-adornment'
											value={formData.username}
											onChange={handleChange('username')}
											endAdornment={
												<InputAdornment position='end'>
													<img src={UserIcon} alt='' />
												</InputAdornment>
											}
										/>
									</FormControl>
									<FormControl variant='outlined' style={{ width: '100%' }} className='pass-txtbox'>
										<Input
											id='standard-adornment-password'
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
														{formData.showPassword ? (
															<img src={Visibility} alt='' />
														) : (
															<img src={VisibilityOff} alt='' />
														)}
													</IconButton>
												</InputAdornment>
											}
										/>
									</FormControl>
									<FormControlLabel
										value='remember_me'
										control={<Checkbox color='primary' />}
										label='Remember Me'
										labelPlacement='end'
										className='rememberMe_box'
									/>
								</div>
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
