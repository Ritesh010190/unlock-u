import React from 'react';
import { Box, FormLabel, Tab, Tabs, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import { KeyResultIcon } from '../../../../../../config/svg/MyGoalSvg';
import { CalendarIcon } from '../../../../../../config/svg/CommonSvgIcon';
import ReactDateRangePicker from '../../../../../Common/ReactDateRangePicker';
import { Enums } from '../../../../../../config/enums';

export const DefaultKrAttributesTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index } = props;

	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`default-kr-attributes-${index}`}
			aria-labelledby={`default-kr-attributes-${index}`}
			{...props}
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
	const {
		defaultOkrFormDetails,
		krDetails,
		selectedDefaultKrTab,
		handleTabChange,
		selectedKrCycleDetails,
		setSelectedKrCycleDetails,
		allCycleDetails,
		selectedKrDateRange,
		setSelectedKrDateRange,
		isCurrentCycle,
	} = props;
	const { t } = useTranslation();
	console.log('DefaultKeyResultAttributes ===> ', defaultOkrFormDetails, krDetails);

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
								<ReactDateRangePicker
									type={'KRAttribute'}
									startDateValue={selectedKrCycleDetails?.startDate ? selectedKrCycleDetails?.startDate : new Date()}
									endDateValue={selectedKrCycleDetails?.endDate ? selectedKrCycleDetails?.endDate : new Date()}
									minimumDate={
										selectedKrCycleDetails?.startDate ? new Date(selectedKrCycleDetails?.startDate) : new Date()
									}
									maximumDate={selectedKrCycleDetails?.endDate ? new Date(selectedKrCycleDetails?.endDate) : new Date()}
									handleDateSelection={(
										range: any,
										start: any,
										end: any,
										selectionType: String,
										isCycleChanged: Boolean,
										selectedQuarterData: any
									) => {
										// console.log(range, start, end, selectionType, isCycleChanged, selectedQuarterData);
										if (range) {
											setSelectedKrDateRange(range);
										}
									}}
									bottomChildComponent={<></>}
									allCycleDetails={allCycleDetails}
									selectedCycleDetails={selectedKrCycleDetails}
									setSelectedCycleDetails={setSelectedKrCycleDetails}
									isCurrentCycle={isCurrentCycle}
									isCycleVisible={true}
									numberOfCalendars={Enums.TWO}
									selectionType={'range'}
									selectedDateRange={selectedKrDateRange}
									setSelectedDateRange={setSelectedKrDateRange}
									isDateRangeTextFieldVisible={true}
									isOnlyDueDateVisible={false}
									isCycleDisable={true}
									resToUseInCalendar={() => {}}
									editModee={true}
									setEditModee={() => {}}
									showBottomText={true}
								/>
							</Box>
						</Box>
						<Box className='drawer-input-field choose-metric-field'>
							<Box className='default-kr-measure-unit'></Box>
						</Box>
					</form>
				</Box>
			</DefaultKrAttributesTabPanel>
		</>
	);
};
