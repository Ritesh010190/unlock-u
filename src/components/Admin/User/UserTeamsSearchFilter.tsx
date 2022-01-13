import React, { Fragment, useState } from 'react';
import {
	Avatar,
	Box,
	Checkbox,
	Chip,
	ClickAwayListener,
	Grow,
	List,
	ListItem,
	ListItemAvatar,
	ListItemIcon,
	ListItemText,
	Paper,
	Popper,
	Typography,
} from '@material-ui/core';
import { AtoZSortIcon, BottomArrowIcon, TeamUserIcon, UserIcon, ZtoASortIcon } from '../svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { BorderCheckboxIcon, CheckedIcon } from '../svg/formElementIcons';
import { getRandomBackgroundColor, getRandomColor } from '../../../config/utils';
export const UserTeamSearchFilter: React.FC<any> = (props) => {
	const [openFilter, setOpenFilter] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const handleToggleFilter = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpenFilter((prev) => !prev);
	};
	const handleClose = (event: any) => {
		setAnchorEl(null);
		setOpenFilter(false);
	};
	return (
		<Fragment>
			<OKRButton handleClick={handleToggleFilter} className='team-filter-btn' icon={<BottomArrowIcon />} />
			<Popper
				className='user-search-filter-popover'
				open={openFilter}
				anchorEl={anchorEl}
				id='filtersPopper'
				placement='bottom-start'
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<ClickAwayListener onClickAway={handleClose}>
							<Paper>
								<Box className='sorting-options'>
									<List disablePadding>
										<ListItem>
											<ListItemIcon>
												<AtoZSortIcon />
											</ListItemIcon>
											<ListItemText disableTypography>
												<Typography variant='h4'>Sort A to Z</Typography>
											</ListItemText>
										</ListItem>
										<ListItem>
											<ListItemIcon>
												<ZtoASortIcon />
											</ListItemIcon>
											<ListItemText disableTypography>
												<Typography variant='h4'>Sort Z to A</Typography>
											</ListItemText>
										</ListItem>
									</List>
								</Box>
								<List className='user-team-lists' component='div' disablePadding>
									<ListItem component='div'>
										<ListItemIcon>
											<Checkbox icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} />
										</ListItemIcon>
										<ListItemText className='team-details' disableTypography>
											<ListItemAvatar>
												<Avatar>CS</Avatar>
											</ListItemAvatar>
											<Box className='team-info'>
												<Typography variant='h4'>Compunnel Software Group</Typography>
												<Box display='flex'>
													<Typography variant='subtitle2'>
														<TeamUserIcon /> 6
													</Typography>
													<Typography variant='subtitle2'>
														<UserIcon />
														Jacob Jones
													</Typography>
												</Box>
											</Box>
										</ListItemText>
									</ListItem>
									<ListItem component='div'>
										<ListItemIcon>
											<Checkbox icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} />
										</ListItemIcon>
										<ListItemText className='team-details' disableTypography>
											<ListItemAvatar>
												<Avatar>IL</Avatar>
											</ListItemAvatar>
											<Box className='team-info'>
												<Typography variant='h4'>Infopro Learning</Typography>
												<Box display='flex'>
													<Typography variant='subtitle2'>
														<TeamUserIcon /> 6
													</Typography>
													<Typography variant='subtitle2'>
														<UserIcon />
														Leslie Alexander
													</Typography>
												</Box>
											</Box>
										</ListItemText>
									</ListItem>
									<ListItem component='div'>
										<ListItemIcon>
											<Checkbox icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} />
										</ListItemIcon>
										<ListItemText className='team-details' disableTypography>
											<ListItemAvatar>
												<Avatar>IT</Avatar>
											</ListItemAvatar>
											<Box className='team-info'>
												<Typography variant='h4'>Information and Technology</Typography>
												<Box display='flex'>
													<Typography variant='subtitle2'>
														<TeamUserIcon /> 6
													</Typography>
													<Typography variant='subtitle2'>
														<UserIcon />
														Kristin Watson
													</Typography>
												</Box>
											</Box>
										</ListItemText>
									</ListItem>
									<ListItem component='div'>
										<ListItemIcon>
											<Checkbox icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} />
										</ListItemIcon>
										<ListItemText className='team-details' disableTypography>
											<ListItemAvatar>
												<Avatar>IG</Avatar>
											</ListItemAvatar>
											<Box className='team-info'>
												<Typography variant='h4'>Infinity Group</Typography>
												<Box display='flex'>
													<Typography variant='subtitle2'>
														<TeamUserIcon /> 6
													</Typography>
													<Typography variant='subtitle2'>
														<UserIcon />
														Jacob Jones
													</Typography>
												</Box>
											</Box>
										</ListItemText>
									</ListItem>
								</List>
							</Paper>
						</ClickAwayListener>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
};
