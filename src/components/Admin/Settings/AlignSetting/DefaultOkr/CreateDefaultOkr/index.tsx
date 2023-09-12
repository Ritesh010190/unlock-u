import React from 'react';
import { Box, FormLabel, Link, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../../config/svg/GlobalSvg';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkr.scss';
import { CalendarIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { Enums } from '../../../../../../config/enums';
import ReactDateRangePicker from '../../../../../Common/ReactDateRangePicker';
import { AssignChip } from '../AssignChip';

export const CreateDefaultOkr: React.FC<any> = (props: any) => {
	const { setDefaultOkrOpen, setTabSelected } = props;
	const { t } = useTranslation();
	const handleBackButtonOnClick = () => {
		setDefaultOkrOpen(false);
		setTabSelected(1);
	};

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
						selectedCycleDetails={{}}
						startDateValue={null}
						endDateValue={null}
						minimumDate={new Date()}
						maximumDate={new Date()}
						handleDateSelection={() => {}}
						isDateRangeTextFieldVisible={true}
						isOnlyDueDateVisible={false}
						allCycleDetails={[]}
						isCycleVisible={false}
						isEndOfMonthVisible={false}
						numberOfCalendars={Enums.TWO}
						selectionType={'range'}
						selectedDateRange={() => {}}
						setSelectedDateRange={() => {}}
						placeholderText={t('selectedDateRange')}
					/>

					<Box className={`cycle-days`}>
						<Typography variant='h6'>{t('Cycle: Q4, 2023')}</Typography>
					</Box>
				</Box>
				<AssignChip {...props} />
			</Box>
		</Box>
	);
};
