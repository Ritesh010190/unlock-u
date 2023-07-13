import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Box from '@material-ui/core/Box';
import { Tooltip } from '@material-ui/core';
import { Enums } from '../../../config/enums';
import { OKRButton } from '../../Common/OKRButton';
import { CalendarIcon } from '../../../config/svg/CommonSvgIcon';

export const WeekRangeTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;

	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`scrollable-auto-tabpanel-${index}`}
			aria-labelledby={`scrollable-auto-tab-${index}`}
			{...other}
		>
			{value === index && <Box p={0}>{children}</Box>}
		</Box>
	);
};

WeekRangeTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any,
	value: PropTypes.any,
};

function a11yProps(index: number, item: any) {
	return {
		id: item.checkInWeekType === 1 ? 'week-future-tab' : `weekrange-tabpanel-${index}`,
		'aria-controls': `weekrange-tabpanel-${index}`,
	};
}

export const WeekRangeTabs: React.FC<any> = (props) => {
	const { handleTabChange = {}, tabSelected, checkInDates, handleSelectDate, selectedUser, totalWeeksCount } = props;

	const checkWeekType: any = (checkInDates: any) => {
		checkInDates &&
			checkInDates.length > 0 &&
			checkInDates.some((element: any) => {
				console.log(element);
				if (element.checkInWeekType === -1) {
					return true;
				} else {
					return false;
				}
			});
	};

	const scrollTabs = () => {
		if (checkInDates && checkInDates.length > 0) {
			setTimeout(() => {
				const selectedEl = document.getElementById('week-future-tab');
				if (selectedEl) {
					selectedEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'end' });
				}
			}, 400);
		}
	};

	useEffect(() => {
		scrollTabs();
	}, [checkInDates]);

	useEffect(() => {
		scrollTabs();
	}, []);

	return (
		<Box className='tab-scroller'>
			{checkWeekType && totalWeeksCount > 2 && <span className='accomplished-text'>Accomplished Weeks</span>}

			<Tabs
				value={tabSelected}
				onChange={handleTabChange}
				indicatorColor='primary'
				textColor='primary'
				variant='scrollable'
				scrollButtons='on'
				aria-label='scrollable auto tabs example'
			>
				{checkInDates &&
					checkInDates.length > 0 &&
					checkInDates.map((item: any, index: number) => (
						<Tooltip
							key={index}
							arrow
							title={`${item.checkInStatusDetails}`}
							classes={{ popper: 'tooltip-layout-margin' }}
						>
							<Tab
								label={
									<>
										<span
											className={`week-status ${
												item.checkInStatus === Enums.CHECKED_IN_MISSED
													? 'checked-in-missed'
													: item.checkInStatus === Enums.NOT_YET_CHECKED_IN
													? 'not-yet-checked'
													: item.checkInStatus === Enums.STATUS_CHECKED_ID
													? 'checked-in'
													: item.checkInStatus === Enums.CHECKED_IN_NO_DATA
													? 'checked-no-data'
													: ''
											}`}
										></span>
										<span>{item.displayDate}</span>
									</>
								}
								className={
									item.checkInWeekType === -1
										? 'accomplished-tab'
										: item.checkInWeekType === 1
										? 'future-plan-tab planning-tab'
										: 'exc-plan-tab planning-tab'
								}
								{...a11yProps(index, item)}
								onClick={(e) => handleSelectDate(e, item)}
							/>
						</Tooltip>
					))}
			</Tabs>
			{/* <OKRButton className='select-week-btn' icon={<CalendarIcon />} title='Select Week' /> */}
		</Box>
	);
};
