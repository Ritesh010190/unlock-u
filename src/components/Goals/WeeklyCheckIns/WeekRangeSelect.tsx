import { Box, ClickAwayListener, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { DownArrowIcon } from '../../../config/svg/ArrowSvg';
import '../../../../styles/pages/weekly-checkins/weeklyCheckins.scss';
import { OKRButton } from '../../Common/OKRButton';

export const WeekRangeSelect: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [open, setOpen] = React.useState(false);
	const handleClick = () => {
		setOpen((prev) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};
	return (
		<ClickAwayListener onClickAway={handleClickAway}>
			<Box className='week-range-dropdown-wrap'>
				<OKRButton
					handleClick={handleClick}
					className={`week-range-chip ${open ? 'active' : ''}`}
					title={t('notYetCheckedInLabel')}
					text={
						<>
							<span className='week-status'></span>
							Feb 19 - Feb 25
						</>
					}
					icon={<DownArrowIcon />}
					tooltipClassName='tooltip-layout-button'
				></OKRButton>
				{open ? (
					<Box className='week-range-dropdown'>
						<Box className='connnector-icon'></Box>
						<List component='ul' disablePadding>
							<ListItem className='selected'>
								<Tooltip arrow title={`${t('notYetCheckedInLabel')}`} classes={{ popper: 'tooltip-layout-margin' }}>
									<Box className='week-range-text'>
										<span className='week-status'></span>
										<Typography>Feb 19 - Feb 25</Typography>
									</Box>
								</Tooltip>
							</ListItem>
							<ListItem>
								<Tooltip arrow title={`${t('checkedInLabel')}`} classes={{ popper: 'tooltip-layout-margin' }}>
									<Box className='week-range-text'>
										<span className='week-status checked-in'></span>
										<Typography>Feb 19 - Feb 25</Typography>
									</Box>
								</Tooltip>
							</ListItem>
							<ListItem>
								<Tooltip arrow title={`${t('checkedInMissedLabel')}`} classes={{ popper: 'tooltip-layout-margin' }}>
									<Box className='week-range-text'>
										<span className='week-status checked-in-missed'></span>
										<Typography>Feb 19 - Feb 25</Typography>
									</Box>
								</Tooltip>
							</ListItem>
							<ListItem>
								<Tooltip arrow title={`${t('notYetCheckedInLabel')}`} classes={{ popper: 'tooltip-layout-margin' }}>
									<Box className='week-range-text'>
										<span className='week-status'></span>
										<Typography>Feb 19 - Feb 25</Typography>
									</Box>
								</Tooltip>
							</ListItem>
							<ListItem>
								<Tooltip arrow title={`${t('checkedInLabel')}`} classes={{ popper: 'tooltip-layout-margin' }}>
									<Box className='week-range-text'>
										<span className='week-status checked-in'></span>
										<Typography>Feb 19 - Feb 25</Typography>
									</Box>
								</Tooltip>
							</ListItem>
							<ListItem>
								<Tooltip arrow title={`${t('checkedInNoDataLabel')}`} classes={{ popper: 'tooltip-layout-margin' }}>
									<Box className='week-range-text'>
										<span className='week-status checked-no-data'></span>
										<Typography>Feb 19 - Feb 25</Typography>
									</Box>
								</Tooltip>
							</ListItem>
						</List>
					</Box>
				) : null}
			</Box>
		</ClickAwayListener>
	);
};
