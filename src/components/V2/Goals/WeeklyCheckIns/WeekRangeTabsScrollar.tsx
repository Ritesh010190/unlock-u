import React from 'react';
import ReactDOM from 'react-dom';

import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Typography from '@material-ui/core/Typography';
import Box from '@material-ui/core/Box';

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
	const { handleTabChange = {}, tabSelected = 0 } = props;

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
					<Tab
						label={
							<>
								<span className='week-status'></span>
								<span>Feb 19 - Feb 25</span>
							</>
						}
						{...a11yProps(0)}
					/>
					<Tab
						label={
							<>
								<span className='week-status'></span>
								<span>Mar 26 - Mar 28</span>
							</>
						}
						{...a11yProps(1)}
					/>
					<Tab
						label={
							<>
								<span className='week-status'></span>
								<span>Apl 19 - Apl 25</span>
							</>
						}
						{...a11yProps(2)}
					/>
					<Tab
						label={
							<>
								<span className='week-status'></span>
								<span>May 19 - May 2</span>
							</>
						}
						{...a11yProps(3)}
					/>
					<Tab
						label={
							<>
								<span className='week-status'></span>
								<span>Jun 19 - Jun 25</span>
							</>
						}
						{...a11yProps(4)}
					/>
					<Tab
						label={
							<>
								<span className='week-status'></span>
								<span>Jul 19 - Jul 25</span>
							</>
						}
						{...a11yProps(5)}
					/>
					<Tab
						label={
							<>
								<span className='week-status'></span>
								<span>Aug 19 - Aug 25</span>
							</>
						}
						{...a11yProps(6)}
					/>
					<Tab
						label={
							<>
								<span className='week-status'></span>
								<span>Aug 19 - Aug 25</span>
							</>
						}
						{...a11yProps(7)}
					/>
				</Tabs>
			</Box>
		</div>
	);
};
