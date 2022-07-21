import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { Box } from '@material-ui/core';
import { OKRDrawer } from './OKRDrawer';
import WeeklyTrend from './WeeklyTrend';

export const WeeklyTrendDetails: React.FC<any> = (props) => {
	const { openWeeklyTrendDrawer, setOpenWeeklyTrendDrawer } = props;
	const { t } = useTranslation();

	const handleDrawerClose = (event: any) => {
		event.preventDefault();
		setOpenWeeklyTrendDrawer({ open: false, data: '' });
	};

	return (
		<Fragment>
			<OKRDrawer
				open={openWeeklyTrendDrawer?.open || true}
				transitionDuration={{ enter: 500, exit: 1000 }}
				drawerClassName={'main-drawer-panel main-drawer-titlepanel drawer-no-footer'}
				headerTitle={'Key Result Weekly Trend'}
				children={
					<Fragment>
						<Box padding={5}>
							<WeeklyTrend />
						</Box>
					</Fragment>
				}
				moreButton={false}
				handleDrawerClose={(event: any) => handleDrawerClose(event)}
				handleSaveClick={(event: any) => handleDrawerClose(event)}
				handleCancelClick={(event: any) => handleDrawerClose(event)}
				hideDefaultButton={true}
				isAnyDrawerOpened={props.isAnyDrawerOpened}
				appDrawerInfo={props.appDrawerInfo}
			/>
		</Fragment>
	);
};
