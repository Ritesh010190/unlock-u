import React from 'react';
import '../../styles/pages/login/login.scss';
import { Typography, FormControl, Input, InputAdornment, Button } from '@material-ui/core';
import LoginImage from '../../images/login-bg.svg';
import Logo from '../../images/okr-logo.svg';
import { ProfileIcon } from '../../config/svg/CommonSvg';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatedIcon } from '../Common/AnimatedIcon';

function CustomDomain() {
	const { t } = useTranslation();

	return (
		<section className='sign-in-area'>
			<div className='login-screen'>
				<div className='inner'>
					<div className='img-inner-wrapper'>
						<AnimatedIcon className='' width='348' type='image/svg+xml' alt='Login' imagePath={LoginImage} />
					</div>
				</div>
				<div className='inner login-screen'>
					<div className='login-inner-wrapper custom-domain-content'>
						<img src={Logo} alt={t('HeaderDrawerListLogo')} className='logo' />
						<Typography variant='h2'>{t('useCustomDomain')}</Typography>
						<Typography>{t('companyCustomDomain')}</Typography>
						<form className='login-inner-form domain-form'>
							<FormControl variant='outlined' style={{ width: '100%' }}>
								<Input
									id='input-with-icon-adornment'
									placeholder='Custom Domain'
									endAdornment={
										<InputAdornment position='end'>
											<ProfileIcon />
										</InputAdornment>
									}
								/>
							</FormControl>
							<Typography className='info-domain'>https://domain.unlockokr.com</Typography>

							<Link to='/custom-domain-login'>
								<Button className='btn-primary login-btn'>{t('continue')}</Button>
							</Link>
							<Link to='/login'>{t('back')}</Link>
						</form>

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

export default CustomDomain;
