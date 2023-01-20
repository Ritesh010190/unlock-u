import React, { Fragment, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Typography, FormControl, Input, InputAdornment, IconButton, Button, FormHelperText } from '@material-ui/core';
import Logo from '../../../images/okr-logo.svg';
import { VisibilityOff, Visibility } from '../../../config/svg/ProfileSvg';
import { Link } from 'react-router-dom';
import CatWalkImage from '../../../images/login5_catwalk.svg';
import { ProfileIcon } from '../../../config/svg/CommonSvg';
import { useSnackbar } from 'notistack';
import { getQuarterStartEnd } from '../../../config/utils';
import { SECRET_LOGIN } from '../../../config/app-url';
import '../../../styles/pages/login/login.scss';
import { clearLocalStorage,getLocalStorageItem,setLocalStorageItem } from '../../../services/StorageService';
import { ClientLogo } from '../../Common/ClientLogo';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import { getDecryptString,getEncryptString } from '../../../config/utils';
import { CREATE_PASSWORD,RESET_DB_PASSWORD } from '../../../config/api-url';
import LinearLoader from '../../Common/Loader';

export default function ResetPassword(props) {
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [isTokenExpire, setIsTokenExpire] = useState(false);
	const { t } = useTranslation();
	const host = window.location.origin;
	
	const impersonateUserDetail = getLocalStorageItem('impersonateUserDetail');
	const urlParams = new URLSearchParams(getDecryptString(impersonateUserDetail));

	let DecForgetPass = urlParams.get('ForgetPassword')? urlParams.get('ForgetPassword') : null;
	const emailID = urlParams.get('emailid')? urlParams.get('emailid') : null;

	const userDetails = {isSSO:JSON.parse(getLocalStorageItem('isSSO')) }
	setLocalStorageItem('userDetail',JSON.stringify(userDetails))

	let isResetLink = getLocalStorageItem('isResetLink');
	if(DecForgetPass != null ){ DecForgetPass = true }
	//DecForgetPass = 'true';
	const [loader, setLoader] = useState(false);

	// const userDetailsString = getLocalStorageItem('userDetail');
	// const userDetail = JSON.parse(userDetailsString);
	// const emailID = userDetail.emailId ? userDetail.emailId : '';

	useEffect(() => {
		const tokenId = getLocalStorageItem('tokenId');
		// if(!tokenId){alert(t('sessionExpired')); props.history.push(SECRET_LOGIN); }
		let queryString = props.location.search.split('?id=');
		let id = queryString[1] ? queryString[1] : '';
		if (id !== '') {
			clearLocalStorage();
			localStorage.setItem('tokenId', JSON.stringify(id));
		}
	}, [props.location.search]);

	const { enqueueSnackbar } = useSnackbar();
	let { currentYear } = getQuarterStartEnd();

	const handleClickShowoneTimePassword = () => {
		setFormData({ ...formData, showoneTimePassword: !formData.showoneTimePassword });
	};

	const handleClickShowPassword = () => {
		setFormData({ ...formData, showPassword: !formData.showPassword });
	};
	const handleClickShowRePassword = () => {
		setFormData({ ...formData, showRePassword: !formData.showRePassword });
	};

	const [formData, setFormData] = React.useState({
		password: '',
		rePassword: '',
		oneTimePassword: '',
		username: '',
		showPassword: false,
		showRePassword: false,
		showoneTimePassword: false,
		formValid: false,
		isPasswordValid: false,
		isRePasswordValid: false,
		isoneTimePasswordValid: false,
		messageList: {},
	});
	const handleChange = (prop) => (event) => {
		const value = event.target.value;
		if (prop === 'password') {
			let psdValid = value.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%*?&])[A-Za-z\d@#$!%*?&]{8,}$/) ? true : false;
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
		}else if (prop === 'oneTimePassword') {
			setFormData({
				...formData,
				oneTimePassword: value.trim(),
				isoneTimePasswordValid: true,
				formValid:true,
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
			//props.resetPasswordAction(data);
		}
	};

	const generateMail = () => {
		props.generateResetPasswordMail().then((response) => {
			setIsTokenExpire(false);
			if (response && response.data) {
				const responseAPI = response.data.messageList;
				const keys = Object.keys(responseAPI);
				const messages = keys.map((item) => responseAPI[item]);
				enqueueSnackbar(`${messages} `, { variant: 'success', autoHideDuration: 5000 });
			}
		});
	};

	useEffect(() => {
		const responseAPI = props.messageList;
		const keys = Object.keys(responseAPI);
		const messages = keys.map((item) => responseAPI[item]);
		if (props.resetPasswordStatus === 200) {
			clearLocalStorage();
			enqueueSnackbar(`${messages} `, { variant: 'success', autoHideDuration: 5000 });
			props.history.push(SECRET_LOGIN);
		} else if (props.resetPasswordStatus === 400) {
			enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
		} else if (props.resetPasswordStatus === 401) {
			setIsTokenExpire(true);
			enqueueSnackbar(t('ResetPasswordTokenNotValid'), { variant: 'error', autoHideDuration: 5000 });
		}
		props.updateStatus();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [props.resetPasswordStatus]);

	async function createPassword(){
		setLoader(true);
		if(formData.isPasswordValid && formData.isRePasswordValid && emailID && formData.isoneTimePasswordValid){

			const tokenId = JSON.parse(getLocalStorageItem('tokenId'));
			const tenantId = getLocalStorageItem('TenantId');
			//const originHost = window.location.origin.indexOf('localhost') >= 0 ? DefaultOrigin : window.location.origin;
			// const userDetailsString = getLocalStorageItem('userDetail');
			const subDomain = getLocalStorageItem('subDomain');
			const isSSO = getLocalStorageItem('isSSO') ;

		//if(!tokenId){alert(t('sessionExpired')); props.history.push(SECRET_LOGIN); }
			
		const IsForgetPassword = DecForgetPass ? DecForgetPass : false ;

			//var userDetail = JSON.parse(userDetailsString);
			var userModel = {
				EmailId: emailID,
				isSSO:isSSO
			};
		
		const stringifyJson = JSON.stringify(userModel);
		const encryptData = getEncryptString(stringifyJson);
		
		// Custom Login API Calling...
		let datas = {
			userEmailId: emailID,
			userPassword: formData.password,
			userReEnterPassword: formData.rePassword,
			IsForgetPassword: IsForgetPassword,
			OTP:formData.oneTimePassword
		}
		let result = await fetch(CREATE_PASSWORD,{
			method: 'POST',
			headers:{
				"Content-Type":"application/json",
				"Accept":"application/json, text/plain, */*",
				"Authorization": "Bearer " + tokenId,
				"UserIdentity": encryptData,
				"TenantId":tenantId,
				"OriginHost":'https://'+subDomain,
				"Access-Control-Allow-Methods":"GET,PUT,POST,DELETE,PATCH,OPTIONS",
				"Access-Control-Allow-Origin":"*"
			},
			body: JSON.stringify(datas)
		});
		result = await result.json();

			if(result.status === 200){
				setLoader(false);
				enqueueSnackbar(result.messageList.message, { variant: 'success', autoHideDuration: 5000 });
				window.location.href = window.location.href = host +"/custom-login";
			}else if(result.statusCode === 401){
				setLoader(false);
				enqueueSnackbar(result.message, { variant: 'error', autoHideDuration: 5000 });
			}
			else{
				setLoader(false);
				enqueueSnackbar(result.messageList.message, { variant: 'error', autoHideDuration: 5000 });
			}
		// END ****************************
	}else{
		setLoader(false);
		enqueueSnackbar(t('strongPassword'), { variant: 'error', autoHideDuration: 5000 });
	}
}

function navigateToLogin(){
	window.location.href = window.location.href = host +"/custom-login";
}

async function resetPasswordCall(){
	setLoader(true);
	//console.log(formData);
	if(formData.username){
		const tokenId = JSON.parse(getLocalStorageItem('tokenId'));
		const tenantId = getLocalStorageItem('TenantId');
		//const originHost = window.location.origin.indexOf('localhost') >= 0 ? DefaultOrigin : window.location.origin;
		//const userDetailsString = getLocalStorageItem('userDetail');
		const subDomain = getLocalStorageItem('subDomain');
		const isSSO = getLocalStorageItem('isSSO') ;


		//if(!tokenId){alert(t('sessionExpired')); props.history.push(SECRET_LOGIN); }

			//var userDetail = JSON.parse(userDetailsString);
			var userModel = {
				EmailId: formData.username,
				isSSO:isSSO
			};
		
		const stringifyJson = JSON.stringify(userModel);
		const encryptData = getEncryptString(stringifyJson);
		
		// Custom Login API Calling...
		let dataForget = {
			userEmailId: formData.username
		}
		let resultForget = await fetch(RESET_DB_PASSWORD,{
			method: 'POST',
			headers:{
				"Content-Type":"application/json",
				"Accept":"application/json, text/plain, */*",
				"Authorization": "Bearer " + tokenId,
				"UserIdentity": encryptData,
				"TenantId":tenantId,
				"OriginHost":'https://'+subDomain,
				"Access-Control-Allow-Methods":"GET,PUT,POST,DELETE,PATCH,OPTIONS",
				"Access-Control-Allow-Origin":"*"
			},
			body: JSON.stringify(dataForget)
		});
		resultForget = await resultForget.json();

			if(resultForget.status === 200){
				setLoader(false);
				enqueueSnackbar(resultForget.messageList.message, { variant: 'success', autoHideDuration: 5000 });
				// window.location.href = window.location.href = host +"/custom-login";
			}else{
				setLoader(false);
				enqueueSnackbar(t('emailNotValid'), { variant: 'error', autoHideDuration: 5000 });
			}
		// END ****************************
	}else{
		setLoader(false);
	}
}
	return (
		<Fragment>
			<section className='sign-in-area'>
			{loader && <LinearLoader />}
				<div className='login-screen'>
					<div className='inner'>
						<div className='img-inner-wrapper'>
							<ClientLogo className='client-logo' />
							<AnimatedIcon className='' width='404' type='image/svg+xml' alt='' imagePath={CatWalkImage} />
						</div>
					</div>
					{isResetLink != 'false' &&
					<div className='inner login-form-area'>
						<div className='login-inner-wrapper reset-inner-form'>
							<img src={Logo} className='logo' alt='' />
							<Typography variant='h2' className='welcomeText'>{t('createPassword')}</Typography>
							<Typography className='welcomeSubText'>{t('enterNewPassword')}</Typography>
							<form className='login-inner-form reset-form' onSubmit={submitForm}>
								{isTokenExpire && (
									<Typography>
										{t('expiredToken')}
										<Link onClick={() => generateMail()}> {t('clickHere')} </Link>
										{t('generateNew')}
									</Typography>
								)}
								  
									<div className='hi-useremail'>
										<span>{emailID}</span>
									</div>
									<FormControl
									variant='outlined'
									style={{ width: '100%' }}
									className='pass-txtbox'
									error={isFormSubmit && !formData.isoneTimePasswordValid}
								>
									<Input
										id='standard-adornment-password'
										type={formData.showoneTimePassword ? 'text' : 'password'}
										value={formData.oneTimePassword}
										onChange={handleChange('oneTimePassword')}
										placeholder={t('oneTimePassword')}
										className='oneTimePassword'
										endAdornment={
											<InputAdornment position='end'>
												<IconButton
													disableRipple='true'
													aria-label={t('ResetPasswordInputAriaLabel')}
													onClick={handleClickShowoneTimePassword}
												>
													{formData.showoneTimePassword ? <Visibility /> : <VisibilityOff />}
												</IconButton>
											</InputAdornment>
										}
									/>
									{/* {!formData.isPasswordValid && (
										<FormHelperText className='pass-error'>{t('strongPassword')}</FormHelperText>
									)} */}
								</FormControl>
								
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
										placeholder={t('passwordPlaceholder')}
										className='password'
										endAdornment={
											<InputAdornment position='end'>
												<IconButton
													disableRipple='true'
													aria-label={t('ResetPasswordInputAriaLabel')}
													onClick={handleClickShowPassword}
												>
													{formData.showPassword ? <Visibility /> : <VisibilityOff />}
												</IconButton>
											</InputAdornment>
										}
									/>
									{/* {!formData.isPasswordValid && (
										<FormHelperText className='pass-error'>{t('strongPassword')}</FormHelperText>
									)} */}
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
										placeholder='Re-enter Password'
										className='reset-pass'
										endAdornment={
											<InputAdornment position='end'>
												<IconButton
													disableRipple='true'
													aria-label='toggle password visibility'
													onClick={handleClickShowRePassword}
												>
													{formData.showRePassword ? <Visibility /> : <VisibilityOff />}
												</IconButton>
											</InputAdornment>
										}
									/>
									{isFormSubmit && !formData.isRePasswordValid && (
										<FormHelperText>{t('passwordNotMatch')}</FormHelperText>
									)}
								</FormControl>

								<Button type="submit" className='btn-primary login-btn' onClick={createPassword}>
									{t('create')}
								</Button>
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
					}
					{isResetLink == 'false' &&
						<div className='inner login-form-area'>
						<div className='login-inner-wrapper reset-inner-form'>
							<img src={Logo} className='logo' alt='' />
							<Typography variant='h2' className='welcomeText'>{t('resetyourPassword')}</Typography>
							<form className='login-inner-form reset-form' onSubmit={submitForm}>
								{isTokenExpire && (
									<Typography>
										{t('expiredToken')}
										<Link onClick={() => generateMail()}> {t('clickHere')} </Link>
										{t('generateNew')}
									</Typography>
								)}								
								<FormControl 
									variant='outlined' 
									style={{ width: '100%' }}
									error={isFormSubmit && !formData.username}
									>
										<Input
											id='input-with-icon-adornment'
											placeholder='User Email'
											value={formData.username}
											onChange={handleChange('username')}
											endAdornment={
											<InputAdornment position='end'>
												<ProfileIcon />
											</InputAdornment>
											}
										/>
										{isFormSubmit && !formData.username && (
										<FormHelperText>{t('enterUseremail')}</FormHelperText>
									)}
									</FormControl>
								<Button type="submit" className='btn-primary login-btn' onClick={resetPasswordCall}>
									{t('sendLink')}
								</Button>
								<div className='forgotRow'>
									<Link className='forgotLink' href="#" onClick={navigateToLogin} underline="none">
										Back to Login?
									</Link>
								</div>
							</form>

							<div className='footer-content'>
								<Typography variant='body2'>
									&copy; {currentYear} {t('infoproRights')}
									{/* {' | '}
									<Link target='_blank' to='/privacy-policy'>
										{t('privacyPolicy')}
									</Link> */}
								</Typography>
							</div>
						</div>
					</div>
					}
				</div>
			</section>
		</Fragment>
	);
}
