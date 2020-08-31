import React, { Fragment, useState } from 'react';
import '../../../styles/login.scss';
import '../../SignIn/style.scss';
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
import UserIcon from '../../../images/user-icon2.svg';
import GreenDelete from '../../../images/green-delete.svg';
import GreenThumbsUp from '../../../images/green-thumbs-up.svg';
import RecoverImg from '../../../images/recover-pass-img.svg';
import { Link } from 'react-router-dom';

export default function ForgotPassword(props) {
	const [loader, setLoader] = useState('false');
	const [formData, setFormData] = React.useState({
		userName: '',
		formValid: false,
		isEmailValid: false,
		messageList: {},
	});
	const handleChange = (prop) => (event) => {
		const value = event.target.value;
		if (prop === 'userName') {
			let emlValid = value.match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i) ? true : false;
			setFormData({
				...formData,
				userName: value.trim(),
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
								<FormControl>
									<Input
										id='input-with-icon-adornment'
										placeholder='Email Id'
										value={formData.userName}
										onChange={handleChange('userName')}
										endAdornment={
											<InputAdornment position='end'>
												<img src={UserIcon} alt='' />
											</InputAdornment>
										}
									/>
									{formData.userName && !formData.isEmailValid && (
										<FormHelperText>{`Email is not valid`}</FormHelperText>
									)}
									{formData.username && formData.isEmailValid && formData.messageList.userName && (
										<FormHelperText>{formData.messageList.userName}</FormHelperText>
									)}
								</FormControl>

								<Button className='btn1 login-btn' disabled={!formData.formValid}>
									Send
								</Button>
							</form>
							<div className='signup-content reset-link'>
								<Typography>
									Or Back to <Link to='/login'>Login</Link>{' '}
								</Typography>
							</div>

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
