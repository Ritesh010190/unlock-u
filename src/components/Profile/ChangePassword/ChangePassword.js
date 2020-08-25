import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { InputLabel, Input, InputAdornment, IconButton, Typography, Button } from '@material-ui/core';
import { Visibility, VisibilityOff } from '@material-ui/icons';
import './styles.scss';

const ChangePassword = ({ setProfileOpen, currentPassword }) => {
	const [oldPassword, changeOldPassword] = useState('');
	const [showOldPassword, setShowOldPassword] = useState(false);
	const [newPassword, changeNewPassword] = useState({
		firstPassword: '',
		repeatedPassword: '',
	});
	const [showNewPassword, setShowNewPassword] = useState(false);
	const [isValid, setValid] = useState(false);

	const updateAndValidatePassword = ({ value, type }) => {
		changeNewPassword({ ...newPassword, [type]: value });

		const firstValue = type === 'firstPassword' ? value : newPassword.firstPassword;
		const secondValue = type === 'repeatedPassword' ? value : newPassword.repeatedPassword;
		console.log(firstValue, secondValue);

		if (firstValue === secondValue && firstValue && secondValue) {
			setValid(true);

			console.log('Valid');
		} else {
			setValid(false);

			console.log('Not valid');
		}
	};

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
						className={currentPassword === oldPassword && oldPassword ? 'valid' : oldPassword ? 'invalid' : ''}
						fullWidth={true}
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
						fullWidth={true}
						id='standard-adornment-password'
						type={showNewPassword ? 'text' : 'password'}
						value={newPassword.firstPassword}
						onChange={(e) => updateAndValidatePassword({ value: e.target.value, type: 'firstPassword' })}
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
						className={
							newPassword.firstPassword === newPassword.repeatedPassword &&
							newPassword.firstPassword &&
							newPassword.repeatedPassword
								? 'valid'
								: newPassword.repeatedPassword &&
								  newPassword.firstPassword &&
								  newPassword.firstPassword !== newPassword.repeatedPassword
								? 'invalid'
								: ''
						}
						fullWidth={true}
						id='standard-adornment-password'
						type={showNewPassword ? 'text' : 'password'}
						value={newPassword.repeatedPassword}
						onChange={(e) => updateAndValidatePassword({ value: e.target.value, type: 'repeatedPassword' })}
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
						<Button
							onClick={() => {
								if (isValid || !newPassword.firstPassword || !newPassword.repeatedPassword) {
									setProfileOpen(false);
								}
							}}
							className='submitBtn btn1'
							color='primary'
						>
							{'Save & Exit'}
						</Button>
						<button
							onClick={() => {
								changeNewPassword({
									firstPassword: '',
									repeatedPassword: '',
								});
								changeOldPassword('');
							}}
							type='reset'
							className='underlined-button'
						>
							{'Cancel'}
						</button>
					</div>
				</div>
			</form>
		</div>
	);
};

ChangePassword.defaultProps = {
	currentPassword: 'abcd@1234',
};

ChangePassword.propTypes = {
	setProfileOpen: PropTypes.func.isRequired,
	currentPassword: PropTypes.string,
};

export default ChangePassword;
