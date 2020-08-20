import React, { useState } from 'react';
import { InputLabel, Input, InputAdornment, IconButton, Typography, Button } from '@material-ui/core';
import { Visibility, VisibilityOff } from '@material-ui/icons';
import './styles.scss';

const ChangePassword = ({ setProfileOpen }) => {
	const [oldPassword, changeOldPassword] = useState('');
	const [showOldPassword, setShowOldPassword] = useState(false);
	const [newPassword, changeNewPassword] = useState({
		firstPassword: '',
		repeatedPassword: '',
	});
	const [showNewPassword, setShowNewPassword] = useState(false);

	return (
		<div className='password-wrapper'>
			<form>
				<div className='title-wrapper'>
					<Typography className='title' variant='h3'>
						Reset Password
					</Typography>
					<Typography className='subtitle' variant='subtitle2'>
						Phasellus commodo nisl eget est rhoncus, sed aliquet quam elementum.
					</Typography>
				</div>
				<div className='input-group-wrapper'>
					<InputLabel htmlFor='standard-adornment-password'>Old Password</InputLabel>
					<Input
						id='standard-adornment-password'
						type={showOldPassword ? 'text' : 'password'}
						value={oldPassword}
						onChange={(e) => changeOldPassword(e.target.value)}
						endAdornment={
							<InputAdornment position='end'>
								<IconButton
									aria-label='toggle password visibility'
									onClick={() => setShowOldPassword(!showOldPassword)}
								>
									{showOldPassword ? <Visibility /> : <VisibilityOff />}
								</IconButton>
							</InputAdornment>
						}
					/>
					<InputLabel htmlFor='standard-adornment-password'>New Password</InputLabel>
					<Input
						id='standard-adornment-password'
						type={showNewPassword ? 'text' : 'password'}
						value={newPassword.firstPassword}
						onChange={(e) => changeNewPassword({ ...newPassword, firstPassword: e.target.value })}
						endAdornment={
							<InputAdornment position='end'>
								<IconButton
									aria-label='toggle password visibility'
									onClick={() => setShowNewPassword(!showNewPassword)}
								>
									{showNewPassword ? <Visibility /> : <VisibilityOff />}
								</IconButton>
							</InputAdornment>
						}
					/>
					<InputLabel htmlFor='standard-adornment-password'>Confirm Password</InputLabel>
					<Input
						id='standard-adornment-password'
						type={showNewPassword ? 'text' : 'password'}
						value={newPassword.repeatedPassword}
						onChange={(e) => changeNewPassword({ ...newPassword, repeatedPassword: e.target.value })}
						endAdornment={
							<InputAdornment position='end'>
								<IconButton
									aria-label='toggle password visibility'
									onClick={() => setShowNewPassword(!showNewPassword)}
								>
									{showNewPassword ? <Visibility /> : <VisibilityOff />}
								</IconButton>
							</InputAdornment>
						}
					/>
					<div>
						<Button onClick={() => setProfileOpen(false)} className='submitBtn btn1' color='primary'>
							{'Save & Exit'}
						</Button>
						<button type='reset' className='underlined-button'>
							{'Cancel'}
						</button>
					</div>
				</div>
			</form>
		</div>
	);
};

export default ChangePassword;
