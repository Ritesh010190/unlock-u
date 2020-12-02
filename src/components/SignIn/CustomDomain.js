import React from 'react';
import '../../styles/login.scss';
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
} from '@material-ui/core';
import LoginImage from '../../images/login-bg.svg';
import Logo from '../../images/okr-logo.svg';
import { ProfileIcon } from '../../../config/svg/ProfileSvg';
import { Link } from 'react-router-dom';
import { IS_CLIENT } from '../../config/constant';

function CustomDomain() {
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
						<img src={LoginImage} className='img1' />
					</div>
				</div>
				<div className='inner login-screen'>
					<div className='login-inner-wrapper custom-domain-content'>
						<img src={Logo} className='logo' />
						<Typography variant='h5'>Use Custom Domain</Typography>
						<Typography>To go to your company's login page, enter the custom domain name.</Typography>
						<form className='login-inner-form domain-form'>
							<FormControl>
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
								<Button className='btn1 login-btn'>Continue</Button>
							</Link>
							<Link to='/login'>Back</Link>
						</form>

						<div className='footer-content'>
							&copy; 2020 Infopro Learning, Inc. All rights reserved. | <Link>Privacy Policy</Link>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default CustomDomain;
