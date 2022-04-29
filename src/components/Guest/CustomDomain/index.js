import React, { Fragment, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Typography,
	FormControl,
	Input,
	InputAdornment,
	IconButton,
	FormControlLabel,
	Checkbox,
	Button,
	FormHelperText,
} from '@material-ui/core';
import Logo from '../../../images/okr-logo.svg';
import LoginImage from '../../../images/login-bg.svg';
import { VisibilityOff, Visibility } from '../../../config/svg/ProfileSvg';
import { ProfileIcon } from '../../../config/svg/CommonSvg';
import { Link } from 'react-router-dom';
import { getQuarterStartEnd } from '../../../config/utils';
import '../../../styles/pages/login/login.scss';
import { ClientLogo } from '../../Common/ClientLogo';
import { AnimatedIcon } from '../../Common/AnimatedIcon';

export default function CustomDomain(props) {
	let { currentYear } = getQuarterStartEnd();
	const [formData, setFormData] = useState({
		url: '',
		password: '',
		username: '',
		showPassword: false,
		formValid: false,
		isUrlValid: false,
		messageList: {},
	});
	const { t } = useTranslation();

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

	const handleClickShowPassword = () => {
		setFormData({ ...formData, showPassword: !formData.showPassword });
	};

	const handleMouseDownPassword = (event) => {
		event.preventDefault();
	};

	const submitForm = (e) => {
		e.preventDefault();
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
							<ClientLogo className='client-logo' />

							<AnimatedIcon className='' width='348' type='image/svg+xml' alt='Login' imagePath={LoginImage} />
						</div>
					</div>
					<div className='inner login-screen'>
						<div className='login-inner-wrapper custom-domain-content custom-login'>
							<img src={Logo} className='logo' alt='' />
							<Typography variant='h2'>{t('useCustomDomain')}</Typography>
							<Typography>{t('companyCustomDomain')}</Typography>
							<form className='login-inner-form domain-form ' onSubmit={submitForm}>
								<FormControl variant='outlined' style={{ width: '100%' }}>
									<Input
										id='input-with-icon-adornment'
										placeholder={t('CustomDomainLabel')}
										value={formData.url}
										onChange={handleChange('url')}
										endAdornment={
											<InputAdornment position='end'>
												<ProfileIcon />
											</InputAdornment>
										}
									/>
									{formData.url && !formData.isUrlValid && (
										<FormHelperText>{t('CustomDomainUrlNotValid')}</FormHelperText>
									)}
									{formData.url && formData.isUrlValid && formData.messageList.url && (
										<FormHelperText>{formData.messageList.url}</FormHelperText>
									)}
								</FormControl>
								<Typography className='info-domain'>https://domain.unlockokr.com</Typography>

								<Button className='btn-primary login-btn' disabled={!formData.formValid}>
									{t('continue')}
								</Button>
								<Link to='/login'>{t('back')}</Link>
								<div className='custom-login-form'>
									<FormControl variant='outlined' style={{ width: '100%' }}>
										<Input
											id='input-with-icon-adornment'
											value={formData.username}
											onChange={handleChange('username')}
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
											type={formData.showPassword ? 'text' : 'password'}
											value={formData.password}
											onChange={handleChange('password')}
											endAdornment={
												<InputAdornment position='end'>
													<IconButton
														disableRipple='true'
														aria-label='toggle password visibility'
														onClick={handleClickShowPassword}
														onMouseDown={handleMouseDownPassword}
													>
														{formData.showPassword ? <Visibility /> : <VisibilityOff />}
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
								</div>
							</form>

							<div className='footer-content'>
								<Typography variant='body2'>
									&copy; {currentYear} {t('infoproRights')}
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
		</Fragment>
	);
}
