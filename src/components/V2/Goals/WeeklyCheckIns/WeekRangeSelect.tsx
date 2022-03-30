import { Box, ClickAwayListener, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import '../../../../styles/weeklyCheckins.scss';
import { OKRButton } from '../../../Common/OKRButton';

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
							<span className='dot'></span>
							Feb 19 - Feb 25
						</>
					}
					tooltipClassName='tooltip-layout-button'
				></OKRButton>
				{open ? (
					<Box className='week-range-dropdown'>
						<Box className='connnector-icon'></Box>
						<List component='ul' disablePadding>
							<ListItem>
								<Tooltip arrow title={`${t('notYetCheckedInLabel')}`} classes={{ popper: 'tooltip-layout-button' }}>
									<Box className='week-range-text'>
										<span className='dot'></span>
										<Typography>Feb 19 - Feb 25</Typography>
									</Box>
								</Tooltip>
							</ListItem>
							<ListItem>
								<Tooltip arrow title={`${t('checkedInLabel')}`} classes={{ popper: 'tooltip-layout-button' }}>
									<Box className='week-range-text'>
										<span className='dot checked-in'></span>
										<Typography>Feb 19 - Feb 25</Typography>
									</Box>
								</Tooltip>
							</ListItem>
							<ListItem>
								<Tooltip arrow title={`${t('checkedInMissedLabel')}`} classes={{ popper: 'tooltip-layout-button' }}>
									<Box className='week-range-text'>
										<span className='dot checked-in-missed'></span>
										<Typography>Feb 19 - Feb 25</Typography>
									</Box>
								</Tooltip>
							</ListItem>
							<ListItem>
								<Tooltip arrow title={`${t('notYetCheckedInLabel')}`} classes={{ popper: 'tooltip-layout-button' }}>
									<Box className='week-range-text'>
										<span className='dot'></span>
										<Typography>Feb 19 - Feb 25</Typography>
									</Box>
								</Tooltip>
							</ListItem>
							<ListItem>
								<Tooltip arrow title={`${t('checkedInLabel')}`} classes={{ popper: 'tooltip-layout-button' }}>
									<Box className='week-range-text'>
										<span className='dot checked-in'></span>
										<Typography>Feb 19 - Feb 25</Typography>
									</Box>
								</Tooltip>
							</ListItem>
							<ListItem>
								<Tooltip arrow title={`${t('checkedInMissedLabel')}`} classes={{ popper: 'tooltip-layout-button' }}>
									<Box className='week-range-text'>
										<span className='dot checked-in-missed'></span>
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
