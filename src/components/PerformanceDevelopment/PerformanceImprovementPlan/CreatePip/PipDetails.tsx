import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, FormLabel, TextField, Typography } from '@material-ui/core';
import { SearchUserPopover } from '../../../Common/SearchUserPopover';
import { CalendarIcon, DocumentIcon, NameRenameIcon } from '../../../../config/svg/CommonSvgIcon';
import { UploadDocuments } from '../../Common/UploadDocuments';
import { LinkToFeedbackDropdown } from '../../Common/LinkToFeedbackDropdown';

export const PipDetails = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='pip-details-area'>
			<Box className='pip-details-left'>
				<Box className='pip-input-field'>
					<SearchUserPopover
						{...props}
						popperAddClassName={'user-quick-search-popover'}
						customId={'pip-search-field'}
					/>
				</Box>
				<Box className='pip-input-field'>
					<TextField
						id='pip-title'
						label={
							<Fragment>
								<NameRenameIcon />
								{t('titleLabel')}
								<i style={{ color: 'red' }}>*</i>
							</Fragment>
						}
						className='helperText-bottom'
						maxRows={3}
						multiline
						placeholder={t('enterTitleText')}
						inputProps={{ maxLength: 150 }}
						InputLabelProps={{
							shrink: true,
						}}
						InputProps={{
							'aria-label': t('titleLabel'),
							disableUnderline: true,
						}}
					/>
					<Typography variant='h6' className='input-label-pad'>
						50 {t('charactersRemaining')}
					</Typography>
				</Box>
				<Box className='pip-input-field'>
					<TextField
						id='pip-summary'
						label={
							<Fragment>
								<DocumentIcon />
								{t('summaryLabel')}
							</Fragment>
						}
						className='helperText-bottom'
						maxRows={3}
						multiline
						placeholder={t('explainReasonText')}
						inputProps={{ maxLength: 150 }}
						InputLabelProps={{
							shrink: true,
						}}
						InputProps={{
							'aria-label': t('summaryLabel'),
							disableUnderline: true,
						}}
					/>
				</Box>
				<Box className='pip-input-field'>
					<FormLabel id='pip-timeframe' component='legend'>
						<CalendarIcon />
						{t('timeframeLabel')}
						<i style={{ color: 'red' }}>*</i>
					</FormLabel>
					{/* <ReactDateRangePicker
										isDateRangeTextFieldVisible={true}
										bottomChildComponent={<></>}
										isCycleVisible={true}
										isCycleDisable={true}
										isEndOfMonthVisible={false}
										numberOfCalendars={Enums.TWO}
										showBottomText={true}
									/> */}
				</Box>
				<Box className='pip-input-field'>
					<FormLabel id='pip-review-dates' component='legend'>
						<CalendarIcon />
						{t('reviewDates')}
						<i style={{ color: 'red' }}>*</i>
					</FormLabel>
					<Box className='review-date-box'></Box>
				</Box>
			</Box>
			<Box className='pip-details-right'>
				<Box className='form-details-right'>
					<LinkToFeedbackDropdown {...props} />
					<UploadDocuments {...props} />
				</Box>
			</Box>
		</Box>
	);
};
