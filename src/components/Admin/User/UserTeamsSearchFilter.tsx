import React, { Fragment, useState } from 'react';
import {
	Box,
	ClickAwayListener,
	Grow,
	List,
	ListItem,
	ListItemIcon,
	ListItemText,
	Paper,
	Popper,
} from '@material-ui/core';
import { AtoZSortIcon, BottomArrowIcon, ZtoASortIcon } from '../svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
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
				className='user-list-search-filter'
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
											<ListItemText primary='Sort A to Z' />
										</ListItem>
										<ListItem>
											<ListItemIcon>
												<ZtoASortIcon />
											</ListItemIcon>
											<ListItemText primary='Sort A to Z' />
										</ListItem>
									</List>
								</Box>
							</Paper>
						</ClickAwayListener>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
};
