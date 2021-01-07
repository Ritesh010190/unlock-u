import React, { useState, Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import {
	InputLabel,
	Input,
	InputAdornment,
	IconButton,
	Typography,
	Button,
	FormHelperText,
	Link,
} from '@material-ui/core';
import { useSnackbar } from 'notistack';
import AlertDialog from '../../Common/Dialog';
import { clearLocalStorage, getLocalStorageItem } from '../../../services/StorageService';
import { LockIcon } from '../../../config/svg/CommonSvg';

export default function ChangePassword(props) {
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [showOldPassword, setShowOldPassword] = useState(false);
	const [showNewPassword, setShowNewPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const { enqueueSnackbar } = useSnackbar();
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);
	const initialData = {
		oldPassword: '',
		newPassword: '',
		confirmPassword: '',
		isOldPasswordValid: false,
		isNewPasswordValid: false,
		isConfirmPasswordValid: false,
		formValid: false,
		disabled: userDetail.ssoLogin ? userDetail.ssoLogin : false,
	};
	const [formData, setFormData] = useState(initialData);
	const { t } = useTranslation();

	const handleDrawerConfirmation = () => {
		if (JSON.stringify(formData) !== JSON.stringify(initialData)) {
			props.setModalProps({
				open: true,
				type: 'closeDrawer',
				message: t('unSavedItemAlert'),
				module: 'profile',
			});
		} else {
			props.setProfileOpen(false);
		}
	};

	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			submitRequest(e, 2);
		}
		setModalOpen(false);
	};

	const handleChange = (event, prop) => {
		const value = event.target.value;
		props.setFormDataUpdated(true);
		if (prop === 'oldPassword') {
			setFormData({
				...formData,
				oldPassword: value.trim(),
				formValid:
					value.trim() &&
					formData.newPassword.trim() &&
					formData.confirmPassword.trim() &&
					formData.isNewPasswordValid &&
					formData.isNewPasswordValid === formData.isConfirmPasswordValid,
			});
		} else if (prop === 'newPassword') {
			let psdValid = value.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/) ? true : false;
			setFormData({
				...formData,
				newPassword: value.trim(),
				isNewPasswordValid: psdValid,
				formValid:
					formData.oldPassword.trim() &&
					value.trim() &&
					formData.confirmPassword.trim() &&
					psdValid &&
					formData.oldPassword === value.trim(),
			});
		} else if (prop === 'confirmPassword') {
			setFormData({
				...formData,
				confirmPassword: value.trim(),
				isConfirmPasswordValid: formData.newPassword === value.trim(),
				formValid:
					formData.oldPassword.trim() &&
					formData.newPassword.trim() &&
					value.trim() &&
					formData.isNewPasswordValid &&
					formData.newPassword === value.trim(),
			});
		} else {
			setFormData({ ...formData, [prop]: event.target.value });
		}
	};

	const submitRequest = async (e, type) => {
		e.preventDefault();
		setIsFormSubmit(true);
		if (formData.formValid) {
			let data = {
				employeeId: formData.employeeId,
				oldPassword: formData.oldPassword,
				newPassword: formData.newPassword,
			};
			props.setLoader(true);
			let resp = await props.updateProfilePassword(data);
			if (resp.data.status === 200) {
				props.setLoader(false);
				enqueueSnackbar(t('successfullyUpdatedPassword'), { variant: 'success', autoHideDuration: 5000 });
				props.setProfileOpen(false);
				/*=== Logout User =====*/
				props.logoutAction();
				clearLocalStorage();
				window.location.reload();
			} else {
				props.setLoader(false);
				const responseAPI = resp.data.messageList;
				const keys = Object.keys(responseAPI);
				const messages = keys.map((item) => responseAPI[item]);
				enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
			}
		}
	};

	return (
		<Fragment>
			<div className='password-wrapper'>
				<form className='reset-password-forminfo'>
					<div className='title-wrapper'>
						<Typography className='title' variant='h3'>
							{t('resetPassword')}
						</Typography>
						{formData.disabled && (
							<Typography variant='body2'>
								You can't make modifications to this section as your credentials are created outside this application.
							</Typography>
						)}
					</div>
					<div className='input-group-wrapper'>
						<InputLabel htmlFor='profile-oldpassword' className='first-lbl'>
							{t('oldPassword')}
						</InputLabel>
						<Input
							fullWidth={true}
							id='profile-oldpassword'
							type={showOldPassword ? 'text' : 'password'}
							value={formData.oldPassword}
							onChange={(e) => handleChange(e, 'oldPassword')}
							startAdornment={
								<InputAdornment position='start'>
									<LockIcon />
								</InputAdornment>
							}
							endAdornment={
								<InputAdornment position='end'>
									<IconButton
										aria-label='toggle password visibility'
										onClick={() => setShowOldPassword(!showOldPassword)}
										disableRipple='true'
									>
										{showOldPassword ? <Link>{t('hideBtn')}</Link> : <Link>{t('showBtn')}</Link>}
									</IconButton>
								</InputAdornment>
							}
							disabled={formData.disabled}
						/>

						<InputLabel htmlFor='profile-newpassword'>{t('newPassword')}</InputLabel>
						<Input
							fullWidth={true}
							id='profile-newpassword'
							type={showNewPassword ? 'text' : 'password'}
							value={formData.newPassword}
							onChange={(e) => handleChange(e, 'newPassword')}
							startAdornment={
								<InputAdornment position='start'>
									<LockIcon />
								</InputAdornment>
							}
							endAdornment={
								<InputAdornment position='end'>
									<IconButton
										aria-label='toggle password visibility'
										onClick={() => setShowNewPassword(!showNewPassword)}
										disableRipple='true'
									>
										{showNewPassword ? <Link>{t('hideBtn')}</Link> : <Link>{t('showBtn')}</Link>}
									</IconButton>
								</InputAdornment>
							}
							disabled={formData.disabled}
						/>
						{isFormSubmit && !formData.isNewPasswordValid && (
							<FormHelperText>{`A strong password is at least 8 characters long and includes uppercase and lowercase letters, numbers, and symbols.`}</FormHelperText>
						)}

						<InputLabel htmlFor='profile-confirmpassword'>{t('confirmPassword')}</InputLabel>
						<Input
							className={
								formData.newPassword === formData.confirmPassword && formData.newPassword && formData.confirmPassword
									? 'valid'
									: formData.newPassword &&
									  formData.confirmPassword &&
									  formData.newPassword !== formData.confirmPassword
									? 'invalid'
									: ''
							}
							fullWidth={true}
							id='profile-confirmpassword'
							type={showConfirmPassword ? 'text' : 'password'}
							value={formData.confirmPassword}
							onChange={(e) => handleChange(e, 'confirmPassword')}
							startAdornment={
								<InputAdornment position='start'>
									<LockIcon />
								</InputAdornment>
							}
							endAdornment={
								<InputAdornment position='end'>
									<IconButton
										aria-label='toggle password visibility'
										onClick={() => setShowConfirmPassword(!showConfirmPassword)}
										disableRipple='true'
									>
										{showConfirmPassword ? <Link>{t('hideBtn')}</Link> : <Link>{t('showBtn')}</Link>}
									</IconButton>
								</InputAdornment>
							}
							disabled={formData.disabled}
						/>
						{isFormSubmit && !formData.isConfirmPasswordValid && (
							<FormHelperText>{`Password and confirm password does not match`}</FormHelperText>
						)}
						{/* </FormControl> */}

						<div className='okr-form-action password-btn-action'>
							<Button
								className='submitBtn btn1 save-btn'
								color='primary'
								onClick={() => setModalOpen(true)}
								disabled={formData.disabled}
							>
								{t('saveChangesBtn')}
							</Button>
							<Button
								className='cancel-btn btn2'
								color='primary'
								onClick={handleDrawerConfirmation}
								disabled={formData.disabled}
							>
								{t('cancelBtn')}
							</Button>
						</div>
					</div>
				</form>
			</div>
			{modalOpen && (
				<AlertDialog
					module='changePassword'
					message={
						'Upon updating your current password, you will be logged out of the application and will be re-directed to the login page. Would you like to proceed?'
					}
					handleCloseModal={handleCloseModal}
					modalOpen={modalOpen}
				/>
			)}
		</Fragment>
	);
}
