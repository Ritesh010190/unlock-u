import React from 'react';
import ReactDOM from 'react-dom';

import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Typography from '@material-ui/core/Typography';
import Box from '@material-ui/core/Box';
import { Tooltip } from '@material-ui/core';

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
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `weekrange-tabpanel-${index}`,
		'aria-controls': `weekrange-tabpanel-${index}`,
	};
}

export const WeekRangeTabs: React.FC<any> = (props) => {
	const { handleTabChange = {}, tabSelected, checkInDates, handleSelectDate } = props;

	return (
		<div>
			<Box className='tabScroller'>
				<Tabs
					value={tabSelected}
					onChange={handleTabChange}
					indicatorColor='primary'
					textColor='primary'
					variant='scrollable'
					scrollButtons='on'
					aria-label='scrollable auto tabs example'
				>
					{checkInDates && checkInDates.length > 0 && checkInDates.map((item: any, index: Number) => (
						<Tooltip arrow title={`${item.checkInStatusDetails}`} classes={{ popper: 'tooltip-layout4' }}>
							<Tab
								label={
									<>
										<span className={`week-status ${item.checkInStatus === 1 ? 'checked-in-missed' : item.checkInStatus === 3 ? 'not-yet-checked' : item.checkInStatus === 2 ? 'checked-in' : item.checkInStatus === 4 ? 'checked-no-data' : ''}`}></span>
										<span>{item.displayDate}</span>
									</>
								}
								{...a11yProps(0)}
								onClick={(e) => handleSelectDate(e, item)}
							/>
						</Tooltip>
					))}
				</Tabs>
			</Box>
		</div>
	);
};
