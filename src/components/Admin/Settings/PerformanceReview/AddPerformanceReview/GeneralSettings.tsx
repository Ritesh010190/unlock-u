import React, { Fragment, useState } from 'react';
import { Box, FormControlLabel, FormLabel, Switch, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import { CalendarIcon, EmailIdIcon, ErrorIcon, NameIcon } from '../../../../../config/svg/formElementIcons';
import { UserAvatarGroup } from '../../../CommonComponent/UserAvatarGroup';
import { RequestOneOnOneIcon } from '../../../../../config/svg/PersonalFeedbackSvg';

export const GeneralSettings: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='col-full '>
			<Box className='col-half '>
				<Box className='perform-txt-field'>
					<TextField
						id='perform-review-name'
						fullWidth
						className='helperText-bottom'
						required
						label={
							<Fragment>
								<EmailIdIcon />
								{t('performanceReviewName')}
							</Fragment>
						}
						placeholder={t('reviewName')}
						//value={}
						name={t('performanceReviewName')}
						//error={''}
						// helperText={
						// 	<>
						// 		<ErrorIcon />
						// 	</>
						// }
						onChange={(e) => {}}
						InputLabelProps={{
							shrink: true,
						}}
						InputProps={{ 'aria-label': t('performanceReviewName'), disableUnderline: true }}
					/>
				</Box>
				<Box className='perform-txt-field drawer-date-field'>
					<Box className='field-col-2'>
						<FormLabel id='set-a-duration' component='legend'>
							<CalendarIcon />
							{t('setaDuration')}
						</FormLabel>
					</Box>
					<Box className='field-col-2'>
						<FormLabel id='set-a-duration' component='legend'>
							<CalendarIcon />
							{t('completeBy')}
						</FormLabel>
						<Typography variant='h6'>{t('completeByNote')}</Typography>
					</Box>
				</Box>
			</Box>

			<Box className='setting-blue-box'>
				<Box className='setting-blue-box-head'>
					<NameIcon />
					<Typography>{t('excludeUsers')}</Typography>
				</Box>
				<UserAvatarGroup
					{...props}
					subTitle={' '}
					helpText={' '}
					//handleAddUserClick={}
					//assignedUserDetails={assignedUser.length > 0 && assignedUser.map((item: any, index: number) => item)}
					max={6}
				/>
				<Typography variant='h6'>{t('excludeUsersNote')}</Typography>
			</Box>
			<Box className='setting-blue-box'>
				<Box className='setting-blue-box-head'>
					<RequestOneOnOneIcon />
					<Typography>{t('requestOnetoOne')}</Typography>
				</Box>
				<Box className='setting-user-action'>
						<FormControlLabel
							control={
								<Switch name='settingRequest1on1'  />
							}
							label={t('settingRequest1on1')}
						/>
						<Typography variant='h6'>{t('excludeUsersNote')}</Typography>
				</Box>
				
			</Box>
		</Box>
	);
};
