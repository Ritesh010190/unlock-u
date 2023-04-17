import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, FormLabel, InputAdornment, TextField } from '@material-ui/core';
import { NameIcon } from '../../../../config/svg/formElementIcons';
import { SearchIcon, StrategicObjIcon } from '../../../../config/svg/CommonSvg';
import { OKRButton } from '../../../Common/OKRButton';
import { SODropdown } from './SODropdown';

export const GenerateOkrHead: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='generate-okr-src-head'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					<Box className='drawer-form-fields-group'>
						<Box className='drawer-input-field drawer-input-field-col2'>
							<TextField
								id='firstName'
								className='field-col2 helperText-bottom'
								label={
									<>
										<NameIcon />
										{t('designationText')}
									</>
								}
								placeholder={t('designationText')}
								//value={}
								name={t('designationText')}
								//error={''}
								// helperText={
								// 	<>
								// 		<ErrorIcon />
								// 	</>
								// }
								onChange={(e: any) => {
									e.preventDefault();
								}}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('designationText'), disableUnderline: true }}
							/>
							<TextField
								id='firstName'
								className='field-col2 helperText-bottom'
								label={
									<>
										<NameIcon />
										{t('departmentLabel')}
									</>
								}
								placeholder={t('departmentLabel')}
								//value={}
								name={t('departmentLabel')}
								//error={''}
								// helperText={
								// 	<>
								// 		<ErrorIcon />
								// 	</>
								// }
								onChange={(e: any) => {
									e.preventDefault();
								}}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('departmentLabel'), disableUnderline: true }}
							/>
						</Box>
						<Box className='drawer-input-field drawer-input-field-col2'>
							<TextField
								id='firstName'
								className='field-col2 helperText-bottom'
								label={
									<>
										<NameIcon />
										{t('industryLabel')}
									</>
								}
								placeholder={t('industryLabel')}
								//value={}
								name={t('industryLabel')}
								//error={''}
								// helperText={
								// 	<>
								// 		<ErrorIcon />
								// 	</>
								// }
								onChange={(e: any) => {
									e.preventDefault();
								}}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('industryLabel'), disableUnderline: true }}
							/>
							<Box className='field-col2 helperText-bottom'>
								<FormLabel id='set-a-duration' component='legend'>
									<StrategicObjIcon />
									{t('strategicObjLabel')}
								</FormLabel>
								<SODropdown {...props} />
							</Box>
						</Box>
						<Box className='drawer-input-field'>
							<Box className='search-action-field'>
								<TextField
									className='src-field'
									id='src-field-okr'
									placeholder={t('Eg. Improve annual fiscal and business planning')}
									fullWidth
									//onChange={(e) => handleInputThrottled(e.target.value, currentCycleSelection)}
									//value={searchText}
									//onClick={(e) => checkSelection(e, currentCycleSelection)}
									InputProps={{
										startAdornment: (
											<InputAdornment position='start' className='src-icon'>
												<SearchIcon />
											</InputAdornment>
										),
									}}
								/>
							</Box>
						</Box>
						<Box className='drawer-input-field generate-okr-action'>
							<OKRButton className={'btn-link'} text={t('cancelBtn')} id='cancel-btn' />
							<OKRButton className='btn-primary' text={t('generateOKRs')} id='generate-btn' />
						</Box>
					</Box>
				</form>
			</Box>
		</>
	);
};
