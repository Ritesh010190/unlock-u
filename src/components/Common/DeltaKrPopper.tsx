import { Avatar, Box, ClickAwayListener, Grow, List, ListItem, Paper, Popper, Typography } from '@material-ui/core';
import * as React from 'react';
import { Fragment, useState } from 'react';
import { ProgressUpArrow } from '../../config/svg/ArrowSvg';
import { RecentRedIcon } from '../../config/svg/CommonSvg';
import { getLocalStorageItem } from '../../services/StorageService';

const DeltaKrPopper: React.FC<any> = (props: any) => {
	const { kr, recentContribution } = props;
	const [openFilter, setOpenFilter] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

	const handleClose = (event: any) => {
		event.preventDefault();
		setAnchorEl(null);
		setOpenFilter(false);
	};

	const handleToggleFilter = (event: any) => {
		if(recentContribution?.contributorsRecentProgress.length !== 0){
			setAnchorEl(event.currentTarget);
			setOpenFilter((prev) => !prev);
		}
	};

	return (
		<Fragment>
			<Box className='delta-settings' onClick={handleToggleFilter}>
				{
					recentContribution?.recentContribution >= 0 ?
						<ProgressUpArrow />
					:
						<RecentRedIcon />
				}
				<Typography variant='body2'>{recentContribution?.recentContribution}%</Typography>
			</Box>
			<Popper
				className='okr-filter alignmentmap-filter-list deltaKr'
				open={openFilter}
				anchorEl={anchorEl}
				id='filtersPopper'
				placement='bottom-end'
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<ClickAwayListener onClickAway={handleClose}>
							{/* 22027 */}
							<Paper>
								<Typography className='recentContrib'>Recent Contributions by your Colleagues</Typography>
								<List>
									{recentContribution?.contributorsRecentProgress.map((item: any, index: number) => (
										<ListItem key={index}>
											<Box display='flex' alignItems='center' className='usersList'>
												<Box className='userDetails'>
													<Avatar className='userImage' />
													<Box className='employeeDetail'>
														<Typography className='detail name'>{`${item.firstName} ${item.lastName}`}</Typography>
														<Typography className='detail designaton'>{`${item.designation}`}</Typography>
													</Box>
												</Box>
												<Box className='scoreCount'>
												{
													item.contributorsContribution >= 0 ?
														<ProgressUpArrow />
													:
														<RecentRedIcon />
												}
												{item.contributorsContribution}%
												</Box>
											</Box>
										</ListItem>
									))}
								</List>
							</Paper>
						</ClickAwayListener>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
};

export default DeltaKrPopper;
