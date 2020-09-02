import React, { Fragment, useState, useEffect} from 'react';
import '../../../styles/login.scss';
import '../../SignIn/style.scss';
import {
	Typography,
	FormControl,
	Input,
	InputAdornment,
	Button,
	FormHelperText,
} from '@material-ui/core';
import Logo from '../../../images/okr-logo.svg';
import UserIcon from '../../../images/user-icon2.svg';
import RecoverImg from '../../../images/recover-pass-img.svg';
import { Link } from 'react-router-dom';
import { getQuarterStartEnd } from '../../../config/utils';
import LinearLoader from '../../Common/Loader';
import { useSnackbar } from 'notistack';

export default function ForgotPassword(props) {
	let { currentYear } = getQuarterStartEnd();
	const { enqueueSnackbar } = useSnackbar();
	const [loader, setLoader] = useState(false);
	const [formData, setFormData] = React.useState({
		emailId: '',
		formValid: false,
		isEmailValid: false,
		messageList: {},
	});
	const handleChange = (prop) => (event) => {
		const value = event.target.value;
		if (prop === 'emailId') {
			let emlValid = value.match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i) ? true : false;
			setFormData({
				...formData,
				emailId: value.trim(),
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
			let data = {
				emailId: formData.emailId
			}
			props.forgotPasswordAction(data);
		}
	};

	useEffect(() => {
		const responseAPI = props.messageList;
		const keys = Object.keys(responseAPI);
		const messages = keys.map((item) => responseAPI[item]);
		if (props.forgotPasswordStatus === 200) {
			enqueueSnackbar(`${messages} `, { variant: 'success', autoHideDuration: 5000 });
			props.history.push('/');
		} else if (props.forgotPasswordStatus === 400) {
			enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
		}
		setLoader(false);
		props.updateStatus();
	}, [props.forgotPasswordStatus]);


	return (
		<Fragment>
			<section className='sign-in-area'>
				{loader && <LinearLoader  />}

				<div className='login-screen'>
					<div className='inner'>
						<div className='img-inner-wrapper'>
							<img src={RecoverImg} className='img1' alt='' />
						</div>
					</div>
					<div className='inner login-screen'>
						<div className='login-inner-wrapper '>
							<img src={Logo} className='logo' alt='' />
							<Typography variant='h5'>Recover your password</Typography>
							<Typography>
								Please enter your email address and we'll send you a reset link in your registerd email id
							</Typography>
							<form className='login-inner-form recover-form' onSubmit={submitForm}>
								<FormControl error={formData.emailId === '' || !formData.isEmailValid}>
									<Input
										id='input-with-icon-adornment'
										placeholder='Email Id'
										value={formData.emailId}
										onChange={handleChange('emailId')}
										endAdornment={
											<InputAdornment position='end'>
												<img src={UserIcon} alt='' />
											</InputAdornment>
										}
									/>
									{formData.emailId && !formData.isEmailValid && (
										<FormHelperText>{`Email is not valid`}</FormHelperText>
									)}
									{formData.emailId && formData.isEmailValid && formData.messageList.emailId && (
										<FormHelperText>{formData.messageList.emailId}</FormHelperText>
									)}
								</FormControl>

								<Button type='submit' className='btn1 login-btn' disabled={!formData.formValid}>
									Send
								</Button>
							</form>
							<div className='signup-content reset-link'>
								<Typography>
									Or Back to <Link to='/'>Login</Link>{' '}
								</Typography>
							</div>

							<div className='footer-content'>
								&copy; {currentYear} Infopro Learning, Inc. All rights reserved. | <Link>Privacy Policy</Link>
							</div>
						</div>
					</div>
				</div>
			</section>
		</Fragment>
	);
}
