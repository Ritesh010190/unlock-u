/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Tooltip, Icon, List, ListItem, Popper, ClickAwayListener } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import {
	KababIcon,
	FavoriteIcon,
	FavoriteFillIcon,
	IndividualIcon,
	KrsIcon,
	ObjIcon,
} from '../../../config/svg/CommonSvgIcon';
import ProgressChart from './ProgressChart';
import { ReportsGaugeChart } from '../HighchartReports/ReportsGaugeChart';
import { Enums } from '../../../config/enums';

const HeatChartTooltip: React.FC<any> = (props: any) => {
	const { open, anchorEl, setOpen, setAnchorEl, cellData, getProgressClass } = props;
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	const { t } = useTranslation();
	return (
		<Popper
			className={'heat-chart-popover'}
			open={open}
			anchorEl={anchorEl}
			transition
			placement={'bottom-start'}
			container={anchorEl}
		>
			<ClickAwayListener onClickAway={handleClose}>
				<Box className={`${getProgressClass(cellData.teamProgress)} heat-chart-tooltip`}>
					<Box className='tooltip-head'>
						<Typography>{cellData.teamName}</Typography>
						{/* <Box className='tooltip-head-right'>
							<OKRButton icon={<FavoriteIcon />} className='favorite-icon'></OKRButton>
							<OKRButton icon={<KababIcon />} className='kabab-icon'></OKRButton>
						</Box> */}
					</Box>
					<ReportsGaugeChart
						isOrgReport={true}
						progress={cellData?.teamProgress}
						memberCount={cellData?.memberCount}
						okrCount={cellData?.okrCount}
						krCount={cellData?.krCount}
						opacity={0.1}
						radialCount={Enums.ONE}
						colors={['#ffffff']}
						labels={['Performance']}
					/>
					{/* <ProgressChart
						progress={cellData?.teamProgress}
						memberCount={cellData?.memberCount}
						okrCount={cellData?.okrCount}
						krCount={cellData?.krCount}
						progressColor={'#ffffff'}
						opacity={0.1}
						t={t}
					/> */}
				</Box>
			</ClickAwayListener>
		</Popper>
	);
};

export default HeatChartTooltip;
