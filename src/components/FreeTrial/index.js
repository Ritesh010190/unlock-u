import React, { Fragment } from 'react';
import { Box, TextField, InputAdornment } from '@material-ui/core';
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
import Logo from '../../images/okr-logo.svg';

export default function FreeTrial(props) {
	const { t } = useTranslation();
	return (
		<>
			<Box className='free-trial-create-form'>
				<div className='logo-img'>
					<img src={Logo} alt={t('HeaderLogo')} />
				</div>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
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
								value={''}
								name={t('firstNameLabel')}
								//error={''}
								// helperText={
								// 	<>
								// 		<ErrorIcon /> error txt
								// 	</>
								// }
								onChange={(e) => {
									e.preventDefault();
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
								value={''}
								name={t('lastNameLabel')}
								onChange={(e) => {
									e.preventDefault();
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
								value={''}
								name={t('businessEmail')}
								onChange={(e) => {
									//e.target.value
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
								value={''}
								name={t('businessName')}
								//error={''}
								// helperText={
								// 	<>
								// 		<ErrorIcon />
								// 	</>
								// }
								onChange={(e) => {
									e.preventDefault();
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
								value={''}
								name={t('businessDomainName')}
								//error={''}
								// helperText={
								// 	<>
								// 		<ErrorIcon />
								// 	</>
								// }
								onChange={(e) => {
									e.preventDefault();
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
								value={''}
								type='password'
								name={t('passwordPlaceholder')}
								//error={''}
								// helperText={
								// 	<>
								// 		<ErrorIcon />
								// 	</>
								// }
								onChange={(e) => {
									e.preventDefault();
								}}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('passwordPlaceholder'), disableUnderline: true }}
							/>
						</Box>

						<Box className='form-submit'>
							<OKRButton className={'btn-primary'} id={'start-free-trail'} text={'Start Free Trial'} />
						</Box>
					</Box>
				</form>
			</Box>
		</>
	);
}
