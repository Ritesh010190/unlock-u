import React from 'react';
import { Box, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';
import { MultiSelect } from '../../../CommonComponent/MultiSelect';

export const EmailRecipientSetting: React.FC<any> = (props: any) => {
	const {
		t,
		loader,
		isEmailRecipientUpdated,
		setIsEmailRecipientUpdated,
		resetEmailRecipient,
		updateEmailRecipientAPICall,
		emailRecipientDetails,
		setEmailRecipientDetails,
		emailRecipientOptions,
	} = props;

	const handleEmailRecipientData = (field: string, value: any) => {
		setEmailRecipientDetails({ ...emailRecipientDetails, [field]: value });
		setIsEmailRecipientUpdated(true);
	};
	return (
		<Box className='performance-development-card full-rectangular-card pip-email-settings'>
			<Box className='pd-card-header'>
				<Typography variant='h4' className='font-weight-normal'>
					{t('sendUpdateEmailsTo')}
				</Typography>
				<Typography variant='h6'>{t('sendUpdateEmailsToNote')}</Typography>
			</Box>
			<Box className='pd-card-switch'>
				<MultiSelect
					key={'receipientId'}
					id='receipient_Id_dropdown'
					selectedOptions={emailRecipientDetails?.recipients}
					optionsList={emailRecipientOptions}
					onSelectOption={(value: any) => {
						handleEmailRecipientData('recipients', value);
					}}
					customFilter={(option: any, searchText: any) => {
						return true;
					}}
					placeHolder={t('searchText')}
					isMulti={true}
					noOptionsMessage={''}
					showNoOptions={true}
					fetchAsyncData={false}
					isSingleSelection={false}
					performSearch={(searchText: string) => {}}
					blurCalled={() => {}}
					closeMenuOnSelect={true}
					labelTemplate={'teamAvatarLabel'}
					selectClassName={'select-search-dropdown select-search-team-dropdown'}
					selectClassNamePrefix={'react-select'}
				/>
			</Box>

			<Box className='pd-setting-card-actions'>
				<Box className='pd-setting-card-actions-left'></Box>
				<Box className='pd-setting-card-actions-right'>
					<OKRButton
						className='btn-link'
						text={t('cancelBtn')}
						disabled={loader || !isEmailRecipientUpdated}
						handleClick={resetEmailRecipient}
					/>
					<OKRButton
						className='btn-primary'
						text={t('saveBtn')}
						disabled={loader || !isEmailRecipientUpdated}
						handleClick={updateEmailRecipientAPICall}
					/>
				</Box>
			</Box>
		</Box>
	);
};
