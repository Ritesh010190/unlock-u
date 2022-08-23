import React, { Fragment, useEffect, useState } from 'react';
import { Box, TextField, InputAdornment, Modal } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import {
	BusinessName,
	BusinessDomainName,
	BusinessEmailIcon,
	NameIcon,
	BusinessPassword,
	ErrorIcon,
} from '../../config/svg/formElementIcons';
import { OKRButton } from '../Common/OKRButton';
import { 
	freeTrialDataFields, 
	defaultFreeTrialData, 
	prepareApiPayload, 
	freeTrialDataRequiredFields, 
	isFieldValid, 
} from './FreeTrialHelper';
import Logo from '../../images/okr-logo.svg';

interface SimpleModalProps {
	onCloseModal?: any;
	open?: any;
	param?: any;
	handleClose?: any;
}

interface FreeTrialProps {
	
}

export const SimpleModal: React.FC<SimpleModalProps> = (props) => {
	const { onCloseModal, open, handleClose } = props;
	const { t } = useTranslation();
	const [credentials, setCredentials] = useState({ staticUserName: 'FreeTrialUser', staticPassword: 'Admin@123' });
	const [param, setParam] = useState({ userName: '', password: '' });
  
	const handleCredentials = (parame: any, e: any) => {
		if (parame === 'userName') {
			setParam({ ...param, userName: e.target.value });
		} 
		else if (parame === 'password') {
			setParam({ ...param, password: e.target.value });
		} 
	}

	const handleCompareCredentials = (event: any) => {
		if (param.userName === credentials.staticUserName && param.password === credentials.staticPassword) {
			handleClose();
		}
	}
	
	const body = (
		<form className='drawer-form-fields' noValidate autoComplete='off'>
			<Box className='drawer-input-field'>
				<TextField
					id='userName'
					fullWidth
					className='helperText-bottom'
					required
					label={
						<Fragment>
							<NameIcon />
							{t('userName')}
						</Fragment>
					}
					placeholder={t('userName')}
					value={param.userName}
					name={t('userName')}
					//error={''}
					// helperText={
					// 	<>
					// 		<ErrorIcon /> error txt
					// 	</>
					// }
					onChange={(e) => {
						handleCredentials('userName', e);
					}}
					InputLabelProps={{
						shrink: true,
					}}
					InputProps={{ 'aria-label': t('userName'), disableUnderline: true }}
				/>
			</Box>
			<Box className='drawer-input-field'>
				<TextField
					id='userpsw'
					fullWidth
					className='helperText-bottom'
					required
					label={
						<Fragment>
							<BusinessPassword />
							{t('passwordPlaceholder')}
						</Fragment>
					}
					placeholder={t('passwordPlaceholder')}
					value={param.password}
					type='password'
					name={t('passwordPlaceholder')}
					//error={''}
					// helperText={
					// 	<>
					// 		<ErrorIcon />
					// 	</>
					// }
					onChange={(e) => {
						handleCredentials('password', e);
					}}
					InputLabelProps={{
						shrink: true,
					}}
					InputProps={{ 'aria-label': t('passwordPlaceholder'), disableUnderline: true }}
				/>
			</Box>

			<Box className='drawer-input-field form-submit'>
				<OKRButton
					disabled={false}
					className={'btn-primary'}
					id={'user-submit'}
					text={t('submit')}
					handleClick={(event) => handleCompareCredentials(event)}
				/>
			</Box>
			{/* <button onClick={handleClose}>Submit</button> */}
		</form>
	);
				
	return (
		<Modal
			open={open}
			onClose={onCloseModal}
			aria-labelledby='simple-modal-title'
			aria-describedby='simple-modal-description'
			className='free-auth-popup'
			// disableEscapeKeyDown
		>
			<div className='free-auth-popup-inner'>{body}</div>
		</Modal>
	);
};

export const FreeTrial: React.FC<any> = (props) => {
	const {
		freeTrialApiDetails,
	} = props;
	const [freeTrialFormData, setFreeTrialFormData] = useState<any>(defaultFreeTrialData);
	const [freeTrialFormError, setFreeTrialFormError] = useState<any>({});
	const [loader, setLoader] = useState(false);
	const { t } = useTranslation();
	const [open, setOpen] = useState(false);

	const handleOpen = () => {
		setOpen(true);
	  };

	  const handleClose = () => {
		  setOpen(false);
	  };
	
	  const onCloseModal = (event: any, reason: any) => {
		console.log('again1', reason)
		if (reason && reason === "backdropClick") {
			console.log('again2')
			return
		};
		handleClose();
	}

	useEffect(() => {
		// handleOpen();
	}, []);
	
	const getFreeTrialFieldData = (field: string) => {
		return freeTrialFormData[field];
	}

	const validateUserForm = (): boolean => {
		let isValid = true;
		let errorList: any = {};
		let requireFields = freeTrialDataRequiredFields;
		requireFields.forEach((fieldName: string) => {
			let fieldError = isFieldValid(fieldName, freeTrialFormData[fieldName], t);
			if (fieldError !== '') {
				errorList[fieldName] = fieldError;
			}
			isValid = isValid && fieldError === '';
		});
		setFreeTrialFormError(errorList);
		return isValid;
	}

	const setFreeTrialFieldData = (field: string, value: any) => {
		setFreeTrialFormData({ ...freeTrialFormData, [field]: value });
		setFreeTrialFormError({ ...freeTrialFormError, [field]: '' });
	};

	const handleSaveClick = async (event: React.ChangeEvent<HTMLInputElement>) => {
		if (validateUserForm() === true) {
			setLoader(true);
			event.preventDefault();
			let createFreeTrialPayload: any = prepareApiPayload(freeTrialFormData);
			let response = await freeTrialApiDetails(createFreeTrialPayload);
			setLoader(false);
			if (response?.status === 200) {
				setLoader(false);
				setFreeTrialFormError({});
			} else {
				if (response?.messageList) {
					if (response?.messageList.message) {
						
					} else {
						setFreeTrialFormError(response?.messageList);
					}
				}
				setLoader(false);
			}
		}
	}

	return (
		<>
			{open && <SimpleModal onCloseModal={onCloseModal} open={open} handleClose={handleClose} />}
			<Box className='free-trial-create-form'>
				<div className='logo-img'>
					<img src={Logo} alt={t('HeaderLogo')} />
				</div>
				<form 
					className='drawer-form-fields' 
					noValidate 
					autoComplete='off'
				>
					<Box className='drawer-form-fields-group'>
						<Box className='drawer-input-field drawer-input-field-col2'>
							<TextField
								id='firstName'
								className='field-col2 helperText-bottom'
								required
								label={
									<Fragment>
										<NameIcon />
										{t('firstNameLabel')}
									</Fragment>
								}
								placeholder={t('firstNameLabel')}
								value={getFreeTrialFieldData(freeTrialFormData.firstName)}
								name={t('firstNameLabel')}
								error={(freeTrialFormError && freeTrialFormError[freeTrialFormData.firstName]) || ''}
								helperText={
									freeTrialFormError && freeTrialFormError[freeTrialFormData.firstName] &&
									<>
										<ErrorIcon /> error txt
									</>
								}
								onChange={(e) => {
									setFreeTrialFieldData(freeTrialDataFields.firstName, e.target.value);
								}}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('firstNameLabel'), disableUnderline: true }}
							/>
							<TextField
								id='lastName'
								className='field-col2 helperText-bottom'
								required
								label={
									<Fragment>
										<NameIcon />
										{t('lastNameLabel')}
									</Fragment>
								}
								placeholder={t('lastNameLabel')}
								value={getFreeTrialFieldData(freeTrialFormData.lastName)}
								name={t('lastNameLabel')}
								onChange={(e) => {
									setFreeTrialFieldData(freeTrialDataFields.lastName, e.target.value);
								}}
								// error={''}
								// helperText={
								// 	<>
								// 			<ErrorIcon /> {''}
								// 		</>
								// }
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('lastNameLabel'), disableUnderline: true }}
							/>
						</Box>
						<Box className='drawer-input-field'>
							<TextField
								fullWidth
								id='bizemailAddress'
								className='helperText-bottom'
								required
								label={
									<Fragment>
										<BusinessEmailIcon />
										{t('businessEmail')}
									</Fragment>
								}
								placeholder={t('emailAddressPlaceholder')}
								// error={''}

								// helperText={
								// 	<>
								// 			<ErrorIcon /> {''}
								// 		</>
								// }
								value={getFreeTrialFieldData(freeTrialFormData.emailId)}
								name={t('businessEmail')}
								onChange={(e) => {
									setFreeTrialFieldData(freeTrialDataFields.emailId, e.target.value);
								}}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('businessEmail'), disableUnderline: true }}
							/>
						</Box>
						<Box className='drawer-input-field'>
							<TextField
								id='bizName'
								fullWidth
								className='helperText-bottom'
								required
								label={
									<Fragment>
										<BusinessName />
										{t('businessName')}
									</Fragment>
								}
								placeholder={t('businessName')}
								value={getFreeTrialFieldData(freeTrialFormData.companyName)}
								name={t('businessName')}
								//error={''}
								// helperText={
								// 	<>
								// 		<ErrorIcon />
								// 	</>
								// }
								onChange={(e) => {
									setFreeTrialFieldData(freeTrialDataFields.companyName, e.target.value);
								}}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('businessName'), disableUnderline: true }}
							/>
						</Box>
						<Box className='drawer-input-field'>
							<TextField
								id='bizDomainName'
								fullWidth
								className='helperText-bottom'
								required
								label={
									<Fragment>
										<BusinessDomainName />
										{t('businessDomainName')}
									</Fragment>
								}
								placeholder={t('businessDomainName')}
								value={getFreeTrialFieldData(freeTrialFormData.domain)}
								name={t('businessDomainName')}
								//error={''}
								// helperText={
								// 	<>
								// 		<ErrorIcon />
								// 	</>
								// }
								onChange={(e) => {
									setFreeTrialFieldData(freeTrialDataFields.domain, e.target.value);
								}}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{
									'aria-label': t('businessDomainName'),
									disableUnderline: true,
									endAdornment: <InputAdornment position='end'>{<>{t('.unlockokr.com')}</>}</InputAdornment>,
								}}
							/>
						</Box>
						<Box className='drawer-input-field'>
							<TextField
								id='bizPsw'
								fullWidth
								className='helperText-bottom'
								required
								label={
									<Fragment>
										<BusinessPassword />
										{t('passwordPlaceholder')}
									</Fragment>
								}
								placeholder={t('passwordPlaceholder')}
								value={getFreeTrialFieldData(freeTrialFormData.password)}
								type='password'
								name={t('passwordPlaceholder')}
								//error={''}
								// helperText={
								// 	<>
								// 		<ErrorIcon />
								// 	</>
								// }
								onChange={(e) => {
									setFreeTrialFieldData(freeTrialDataFields.password, e.target.value);
								}}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('passwordPlaceholder'), disableUnderline: true }}
							/>
						</Box>

						<Box className='form-submit'>
							<OKRButton 
								disabled={false}
								className={'btn-primary'} 
								id={'start-free-trail'} 
								text={(t('startFreeTrialBtn'))} 
								handleClick={handleSaveClick}
							/>
						</Box>
					</Box>
				</form>
			</Box>
		</>
	);
}
