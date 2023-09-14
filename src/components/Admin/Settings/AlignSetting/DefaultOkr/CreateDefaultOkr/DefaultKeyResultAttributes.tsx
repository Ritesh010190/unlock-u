import React from 'react';
import { Box, FormLabel, Tab, Tabs, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import { KeyResultIcon } from '../../../../../../config/svg/MyGoalSvg';
import { CalendarIcon } from '../../../../../../config/svg/CommonSvgIcon';

export const DefaultKrAttributesTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;

	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`default-kr-attributes-${index}`}
			aria-labelledby={`default-kr-attributes-${index}`}
			{...other}
		>
			{value === index && <Box>{children}</Box>}
		</Box>
	);
};
DefaultKrAttributesTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `default-kr-attributes-tabpanel-${index}`,
		'aria-controls': `default-kr-attributes-tabpanel-${index}`,
	};
}

export const DefaultKeyResultAttributes = (props: any) => {
	const { selectedDefaultKrTab, handleTabChange } = props;
	const { t } = useTranslation();

	return (
		<>
			<Box className='default-kr-panel-head'>
				<Box className='drawer-input-field helperText-bottom default-kr-name-field'>
					<KeyResultIcon />
					<TextField
						fullWidth
						multiline
						minRows={2}
						maxRows={2}
						value={
							'Achieve Revenue Growth by Integrating Effective Strategies for Client Acquisition, Implementing Strategic Approaches to Upselling, and Enhancing Customer Retention Efforts'
						}
						placeholder={t('KeyResultPlaceholderText')}
						InputProps={{ 'aria-label': t('keyResult'), disableUnderline: true }}
						id='inputKrTitle'
					/>
				</Box>
				<Box className='drawer-input-field'>
					<Tabs
						className='okr-drawer-tabs'
						value={selectedDefaultKrTab}
						onChange={handleTabChange}
						aria-label='Admin Tabs'
					>
						<Tab label={`${t('attributesLabel')}s`} value={0} {...a11yProps(0)} />
					</Tabs>
				</Box>
			</Box>
			<DefaultKrAttributesTabPanel value={selectedDefaultKrTab} index={0}>
				<Box className='drawer-tabs-panel'>
					<form className='drawer-form-fields' noValidate autoComplete='off'>
						<Box className='drawer-input-field'>
							<Box className={`helperText-bottom drawer-date-field`}>
								<FormLabel id='set-a-duration' component='legend' className='custom-form-label'>
									<CalendarIcon />
									{t('setATimeframe')}
								</FormLabel>
								{/* <ReactDateRangePicker
									type={'KRAttribute'}
									selectedCycleDetails={selectedCycleDetails}
									setSelectedCycleDetails={setSelectedCycleDetails}
									startDateValue={selectedCycleDetails?.startDate ? selectedCycleDetails?.startDate : new Date()}
									endDateValue={selectedCycleDetails?.endDate ? selectedCycleDetails?.endDate : new Date()}
									minimumDate={selectedCycleDetails?.startDate ? new Date(selectedCycleDetails?.startDate) : new Date()}
									maximumDate={selectedCycleDetails?.endDate ? new Date(selectedCycleDetails?.endDate) : new Date()}
									handleDateSelection={(
										range: any,
										start: any,
										end: any,
										selectionType: any,
										isCycleChanged: any,
										selCycleData: any
									) => {
										// range && handleDateOverlapCheck(range, start, end);
										// console.log(range, start, end, selectionType, isCycleChanged, selCycleData);
										range && setSelectedDateRange(range);
									}}
									isDateRangeTextFieldVisible={true}
									isOnlyDueDateVisible={false}
									allCycleDetails={allCycleDetails}
									isCurrentCycle={isCurrentCycle}
									isCycleVisible={true}
									isEndOfMonthVisible={false}
									numberOfCalendars={Enums.TWO}
									selectionType={'range'}
									selectedDateRange={selectedDateRange}
									setSelectedDateRange={setSelectedDateRange}
									placeholderText={t('selectedDateRange')}
									editModee={false}
								/> */}
								<Box className={`cycle-days`}>
									<Typography variant='h6'>{`Cycle Q3, 2023`}</Typography>
								</Box>
							</Box>
						</Box>
					</form>
				</Box>
			</DefaultKrAttributesTabPanel>
		</>
	);
};
