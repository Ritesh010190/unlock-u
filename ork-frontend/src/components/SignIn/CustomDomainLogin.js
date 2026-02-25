import React from 'react';
import '../../styles/pages/login/login.scss';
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
import { useTranslation } from 'react-i18next';
import { AnimatedIcon } from '../Common/AnimatedIcon';

function CustomDomainLogin() {
	const { t } = useTranslation();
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
						<AnimatedIcon className='' width='348' type='image/svg+xml' alt='Login' imagePath={LoginImage} />
					</div>
				</div>
				<div className='inner login-screen'>
					<div className='login-inner-wrapper custom-login'>
						<img src={Logo} alt='Logo' className='logo' />
						<Typography variant='h2'>{t('welcome')}</Typography>
						<Typography>{t('requestAccount')}</Typography>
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
												aria-label={t('ResetPasswordInputAriaLabel')}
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
								label={t('CustomDomainRememberMe')}
								labelPlacement='end'
								className='rememberMe_box'
							/>

							<Link to='/login'>
								<Button className='btn-primary login-btn'>{t('logIn')}</Button>
							</Link>
						</form>
						<div className='forget-pass'>
							<Link to='/recover-password'>{t('CustomDomainSignInForgetPassword')}</Link>
						</div>

						<div className='footer-content'>
							<Typography variant='body2'>
								&copy; 2020 {t('infoproRights')}
								{' | '}
								<Link target='_blank' to='/privacy-policy'>
									{t('privacyPolicy')}
								</Link>
							</Typography>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default CustomDomainLogin;
