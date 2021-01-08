import React from 'react';
import '../../styles/login.scss';
import {
	Typography,
	FormControl,
	Input,
	InputAdornment,
	IconButton,
	FormControlLabel,
	Checkbox,
	Button,
} from '@material-ui/core';
import LoginImage from '../../images/login-bg.svg';
import Logo from '../../images/okr-logo.svg';
import { VisibilityOff, Visibility } from '../../../config/svg/ProfileSvg';
import { ProfileIcon } from '../../config/svg/CommonSvg';
import { Link } from 'react-router-dom';

function CustomDomainLogin() {
	const [values, setValues] = React.useState({
		amount: '',
		password: '',
		weight: '',
		weightRange: '',
		showPassword: false,
	});
	const handleChange = (prop) => (event) => {
		setValues({ ...values, [prop]: event.target.value });
	};

	const handleClickShowPassword = () => {
		setValues({ ...values, showPassword: !values.showPassword });
	};

	const handleMouseDownPassword = (event) => {
		event.preventDefault();
	};

	return (
		<section className='sign-in-area'>
			<div className='login-screen'>
				<div className='inner'>
					<div className='img-inner-wrapper'>
						<img src={LoginImage} alt='Login' className='img1' />
					</div>
				</div>
				<div className='inner login-screen'>
					<div className='login-inner-wrapper custom-login'>
						<img src={Logo} alt='Logo' className='logo' />
						<Typography variant='h2'>Welcome</Typography>
						<Typography>Don't have an account? Request an UnlockOKR ID</Typography>
						<form className='login-inner-form custom-login-form'>
							<FormControl variant='outlined' style={{ width: '100%' }}>
								<Input
									id='input-with-icon-adornment'
									endAdornment={
										<InputAdornment position='end'>
											<ProfileIcon />
										</InputAdornment>
									}
								/>
							</FormControl>
							<FormControl variant='outlined' style={{ width: '100%' }} className='pass-txtbox'>
								<Input
									id='standard-adornment-password'
									type={values.showPassword ? 'text' : 'password'}
									value={values.password}
									onChange={handleChange('password')}
									endAdornment={
										<InputAdornment position='end'>
											<IconButton
												disableRipple='true'
												aria-label='toggle password visibility'
												onClick={handleClickShowPassword}
												onMouseDown={handleMouseDownPassword}
											>
												{values.showPassword ? <Visibility /> : <VisibilityOff />}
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

							<Link to='/login'>
								<Button className='btn1 login-btn'>Log In</Button>
							</Link>
						</form>
						<div className='forget-pass'>
							<Link to='/recover-password'>Forget Password?</Link>
						</div>

						<div className='footer-content'>
							&copy; 2020 Infopro Learning, Inc. All rights reserved. |
							<Link target='_blank' to='/privacy-policy'>
								Privacy Policy
							</Link>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default CustomDomainLogin;
