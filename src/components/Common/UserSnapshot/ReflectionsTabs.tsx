import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Box from '@material-ui/core/Box';

export const ProgressTabPanel: React.FC<any> = (props: any) => {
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
ProgressTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any,
	value: PropTypes.any,
};
function a11yProps(index: number) {
	return {
		id: `reflection-tabpanel-${index}`,
		'aria-controls': `reflection-tabpanel-${index}`,
	};
}

export const ReflectionsTabs: React.FC<any> = (props) => {
	const { tabSelected, setTabSelected, tabDetails } = props;
	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};

	return (
		<>
			<Box className='tab-scroller'>
				<Tabs
					value={tabSelected}
					onChange={handleTabChange}
					indicatorColor='primary'
					textColor='primary'
					aria-label='Reflections tabs '
				>
					{tabDetails && tabDetails?.length ? (
						tabDetails.map((tab: any, indexVal: number) => (
							<Tab
								label={
									<>
										<span className={`week-status checked-in-missed`}></span>
										<span>{tab?.displayDate}</span>
									</>
								}
								className={'accomplished-tab'}
								{...a11yProps(indexVal)}
							/>
						))
					) : (
						<></>
					)}
					{/* <Tab
						label={
							<>
								<span className={`week-status checked-in-missed`}></span>
								<span>Sept 16 - Sept 21</span>
							</>
						}
						className={'accomplished-tab'}
						{...a11yProps(0)}
					/>
					<Tab
						label={
							<>
								<span className={`week-status checked-in-missed`}></span>
								<span>Sept 16 - Sept 21</span>
							</>
						}
						className={'accomplished-tab'}
						{...a11yProps(1)}
					/>
					<Tab
						label={
							<>
								<span className={`week-status checked-in-missed`}></span>
								<span>Sept 16 - Sept 21</span>
							</>
						}
						className={'accomplished-tab'}
						{...a11yProps(2)}
					/> */}
				</Tabs>
			</Box>
		</>
	);
};
