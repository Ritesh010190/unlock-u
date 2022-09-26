import {
	Avatar,
	Box,
	ClickAwayListener,
	Grow,
	ListItemAvatar,
	ListItemText,
	MenuItem,
	MenuList,
	Paper,
	Popper,
	Tooltip,
	Typography,
} from '@material-ui/core';
import * as React from 'react';
import { Fragment } from 'react';
import { OKRButton } from './OKRButton';
import { DownFilledArrow } from '../../config/svg/ArrowSvg';
import { getRandomBackgroundColor, getRandomColor, getUserName } from '../../config/utils';

export interface TabsFilterProps {
	filters: any;
	handleFilterClick: any;
	showAll: boolean;
}

const TabsFilter: React.SFC<TabsFilterProps> = (props) => {
	const { filters, handleFilterClick, showAll } = props;
	const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);
	const [openTeamMenu, setOpenTeamMenu] = React.useState<boolean>(false);

	const handleToggle = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenTeamMenu(anchorEl ? false : true);
	};

	const handleMenuClose = (event: any) => {
		event.preventDefault();
		event.stopPropagation();
		setAnchorEl(null);
		setOpenTeamMenu(false);
	};

	return (
		<Fragment>
			<Box className='teams-filter-btns'>
				{filters && filters.length > 1 && (
					<OKRButton
						className={`all-teams-btn ${showAll ? 'active' : ''}`}
						text='All'
						handleClick={() => handleFilterClick({}, '', 'all')}
					/>
				)}
				{filters.map((item: any, index: number) => (
					<Fragment key={index}>
						{index < 2 &&
							(item.organizationName && item.organizationName.length > 12 ? (
								<Tooltip title={item.organizationName} arrow>
									<OKRButton
										key={index}
										className={`team-btn filterBtn ${item.isActive ? 'active' : ''}`}
										text={item.organizationName.substring(0, 12) + '...'}
										handleClick={(e) => handleFilterClick(item, item.organisationId)}
										style={{
											backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
											color: getRandomColor(item?.colorCode),
										}}
									/>
								</Tooltip>
							) : (
								<OKRButton
									key={index}
									className={`team-btn filterBtn ${item.isActive ? 'active' : ''}`}
									text={item.organizationName}
									handleClick={(e) => handleFilterClick(item, item.organisationId)}
									style={{
										backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
										color: getRandomColor(item?.colorCode),
									}}
								/>
							))}
					</Fragment>
				))}
			</Box>

			{filters && filters?.length > 2 && (
				<Fragment>
					<Box className='teams-filter-dropdown'>
						<OKRButton icon={<DownFilledArrow />} handleClick={handleToggle} />
					</Box>
					<Popper
						className='popper-menu-list team-list-menu directReportMenu'
						open={openTeamMenu}
						anchorEl={anchorEl}
						placement='bottom-start'
						transition
					>
						{({ TransitionProps }) => (
							<Grow {...TransitionProps}>
								<Paper>
									<ClickAwayListener onClickAway={handleMenuClose}>
										<MenuList id='menu-list-grow'>
											{filters.slice(2, filters.length).map((team: any, index: number) => (
												<MenuItem
													key={team?.teamId}
													onClick={(e) => {
														handleFilterClick(team, team.organisationId);
														handleToggle(e);
													}}
												>
													<ListItemAvatar>
														{team?.imagePath ? (
															<Avatar alt={`${team.organizationName}`} src={team?.imagePath} />
														) : (
															<Avatar
																style={{
																	backgroundColor: getRandomBackgroundColor(team.backGroundColorCode),
																	color: getRandomColor(team.colorCode),
																}}
															>
																{getUserName({ firstName: '', lastName: '', fullName: team.organizationName })}
															</Avatar>
														)}
													</ListItemAvatar>
													<ListItemText primary={<Typography variant='h5'>{team.organizationName}</Typography>} />
												</MenuItem>
											))}
										</MenuList>
									</ClickAwayListener>
								</Paper>
							</Grow>
						)}
					</Popper>
				</Fragment>
			)}
		</Fragment>
	);
};

export default TabsFilter;
