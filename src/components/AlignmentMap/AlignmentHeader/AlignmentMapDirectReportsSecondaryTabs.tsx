import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import {
	Avatar,
	Box,
	ClickAwayListener,
	Grow,
	Link,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	MenuItem,
	MenuList,
	Paper,
	Popper,
	Typography,
} from '@material-ui/core';
import { CompactIcon, RelaxedIcon, UltraCompactIcon } from '../../../config/svg/MyGoalSvg';
import { OKRButton } from '../../Common/OKRButton';
import { DownFilledArrow, LeftArrow, RightArrowIcon } from '../../../config/svg/ArrowSvg';
import ProgressLabel from '../../Common/ProgressLabel';
import { OKRTabPanelCard } from '../../Common/OKRTabPanelCard';
import { AlignmentMapFilter } from '../AlignmentMapFilter';

export const AlignmentMapDirectReportsSecondaryTabs: React.FC<any> = (props) => {
	const { setTabFilter, tabFilter, teamResult } = props;
	const [openTeamMenu, setOpenTeamMenu] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const handleToggle = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenTeamMenu(anchorEl ? false : true);
	};
	const handleClose = (event: any) => {
		event.preventDefault();
		event.stopPropagation();
		setAnchorEl(null);
		setOpenTeamMenu(false);
	};
	return (
		<Box className='tabs-secondary secondary-tab-direct-report' id='secondary-tab'>
			<List className='secondary-filters'>
				<ListItem className={tabFilter === 'relaxed' ? 'active' : ''} key={'relaxed'}>
					<OKRButton
						icon={<RelaxedIcon />}
						title={'Relaxed'}
						handleClick={(e) => {
							setTabFilter('relaxed');
						}}
					></OKRButton>
				</ListItem>
				<ListItem className={tabFilter === 'compact' ? 'active' : ''} key={'compact'}>
					<OKRButton
						icon={<CompactIcon />}
						title={'Compact'}
						handleClick={() => {
							setTabFilter('compact');
						}}
					></OKRButton>
				</ListItem>
				<ListItem className={tabFilter === 'ultracompact' ? 'active' : ''} key={'ultracompact'}>
					<OKRButton
						icon={<UltraCompactIcon />}
						title={'Ultra Compact'}
						handleClick={() => {
							setTabFilter('ultracompact');
						}}
					></OKRButton>
				</ListItem>
				{/*	<ListItem>
						<OKRButton icon={<ExpandIcon />} title={'Expand All'}></OKRButton>
			       </ListItem>*/}
				<ListItem className='active-color'></ListItem>
			</List>
			<Box className='goal-okr-filter alignment-map-filter'>
				<AlignmentMapFilter {...props} />
			</Box>
			{/*	<Box className='teams-filter team-filter-no-percentage'>
				<Box className='teams-filter-btns'>
					<OKRButton className={`all-teams-btn`} text='All' />
					<OKRButton key={'teamId'} className={`team-btn`} text={'Performance Management'} />
					<OKRButton key={'teamId'} className={`team-btn`} text={'Recruitment'} />
				</Box>
				<Fragment>
					<Box className='teams-filter-dropdown'>
						<OKRButton icon={<DownFilledArrow />} handleClick={handleToggle} />
					</Box>
					<Popper
						className='popper-menu-list team-list-menu'
						open={openTeamMenu}
						anchorEl={anchorEl}
						placement='bottom-start'
						transition
					>
						{({ TransitionProps }) => (
							<Grow {...TransitionProps}>
								<Paper>
									<ClickAwayListener onClickAway={handleClose}>
										<MenuList id='menu-list-grow'>
											<MenuItem key={'teamId'}>
												<ListItemAvatar>
													<Avatar>SH</Avatar>
												</ListItemAvatar>
												<ListItemText primary={<Typography variant='h5'>{'teamName'}</Typography>} />

												<ProgressLabel percentage={'40'} />
											</MenuItem>

										</MenuList>
									</ClickAwayListener>
								</Paper>
							</Grow>
						)}
					</Popper>
				</Fragment>
			</Box>
			*/}
			{/* <Box className='back-link'>
				<Link>
					<LeftArrow />
				</Link>
			</Box>
			<Box className='search-people-user-info'>
				<Avatar></Avatar>
				<Typography variant='h4'>Beatrix AM Philipp</Typography>
				<OKRTabPanelCard {...props} data={props.userDetail} userDetail={props.userDetail} />
			</Box> */}
		</Box>
	);
};
