import React, { useEffect, useState } from 'react';
import { Box, FormLabel, Link, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../../config/svg/GlobalSvg';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkr.scss';
import { CalendarIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { Enums } from '../../../../../../config/enums';
import ReactDateRangePicker from '../../../../../Common/ReactDateRangePicker';
import { AssignChip } from '../AssignChip';
import { getLocalStorageItem } from '../../../../../../services/StorageService';
import { getCycleDefaultSelection } from '../../../../../../config/utils';
import * as Moment from 'moment';
import { extendMoment } from 'moment-range';

export const CreateDefaultOkr: React.FC<any> = (props: any) => {
	const { setDefaultOkrOpen, setTabSelected } = props;
	const moment = extendMoment(Moment);
	const { t } = useTranslation();
	const allCycleDetails = getLocalStorageItem('cycleDetail') && JSON.parse(getLocalStorageItem('cycleDetail') || '');
	const cycleId = getLocalStorageItem('cycleId') ? parseInt(getLocalStorageItem('cycleId') || '0') : 0;
	// const currentCycleYear = getLocalStorageItem('year') || null;

	const [selectedCycleDetails, setSelectedCycleDetails] = useState<any>(null);
	const [isCurrentCycle, setIsCurrentCycle] = useState<any>(null);
	// const [currentSelectedCycleYear, setCurrentSelectedCycleYear] = useState(currentCycleYear);
	const [currentCycleId, setCurrentCycleId] = useState(cycleId);
	const [selectedDateRange, setSelectedDateRange] = useState<any>(null);

	useEffect(() => {
		if (allCycleDetails && allCycleDetails.cycleDetails && allCycleDetails.cycleDetails.length) {
			let currentQuarterDetails: any = getCycleDefaultSelection(allCycleDetails.cycleDetails, cycleId);
			if (currentQuarterDetails) {
				setSelectedCycleDetails({ ...currentQuarterDetails });
				setIsCurrentCycle({ ...currentQuarterDetails });
				// setCurrentSelectedCycleYear(currentQuarterDetails?.year || currentCycleYear);
				setCurrentCycleId(currentQuarterDetails?.organisationCycleId || currentCycleId);
				const { startDate, endDate } = currentQuarterDetails;
				setSelectedDateRange(moment().range(new Date(startDate), new Date(endDate)));
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	const handleBackButtonOnClick = () => {
		setDefaultOkrOpen(false);
		setTabSelected(1);
	};
	// console.log(selectedCycleDetails, selectedDateRange);

	return (
		<Box className='create-default-okr'>
			<Box className='admin-tabpanel-inner'>
				<Box className='admin-tabpanel-head'>
					<Box className='back-to-main' onClick={handleBackButtonOnClick}>
						<Typography variant='body2'>
							<Link id='back-btn'>
								<BackArrow /> {t('back')}
							</Link>
						</Typography>
					</Box>
					<Typography variant='h2'>{t('Default OKR')}</Typography>
				</Box>
			</Box>
			<Box className='default-okr-card'>
				<Box className={`helperText-bottom drawer-date-field`}>
					<FormLabel id='set-a-duration' component='legend' className='custom-form-label'>
						<CalendarIcon />
						{t('setATimeframe')}
					</FormLabel>
					<ReactDateRangePicker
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
					/>

					{selectedCycleDetails ? (
						<Box className={`cycle-days`}>
							<Typography variant='h6'>{`Cycle ${selectedCycleDetails?.symbol}, ${selectedCycleDetails?.year}`}</Typography>
						</Box>
					) : (
						<></>
					)}
				</Box>
				<AssignChip {...props} />
			</Box>
		</Box>
	);
};
