import { Avatar, Box, ClickAwayListener, Grow, ListItemAvatar, ListItemText, MenuItem, MenuList, Paper, Popper, Typography } from '@material-ui/core';
import * as React from 'react';
import { Fragment } from 'react';
import { OKRButton } from './OKRButton';
import { DownFilledArrow } from '../../config/svg/ArrowSvg';
import { getRandomBackgroundColor, getRandomColor, getUserName } from '../../config/utils';

export interface TabsFilterProps {
    filters: any,
    handleFilterClick: any,
    handleAll: any,
    showAll: boolean
}

const TabsFilter: React.SFC<TabsFilterProps> = (props) => {
    const { filters, handleFilterClick, handleAll, showAll } = props;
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
                <OKRButton
                    className={`all-teams-btn ${showAll ? 'active' : ''}`}
                    text='All'
                    handleClick={handleAll}
                />
                {filters.map((item: any, index: number) => (
                    <Fragment>
                        {index < 2 &&
                            <OKRButton
                                key={index}
                                className={`team-btn filterBtn ${item.isActive ? 'active' : ''}`}
                                text={item.organizationName}
                                handleClick={(e) => handleFilterClick(item, item.organisationId)}
                            />
                        }
                    </Fragment>
                ))}
            </Box>

            {filters && filters?.length > 2 && (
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
                                                        <Avatar
                                                            style={{
                                                                backgroundColor: getRandomBackgroundColor(),
                                                                color: getRandomColor(),
                                                            }}
                                                            src={team?.imagePath}
                                                        >
                                                            {getUserName({ firstName: '', lastName: '', fullName: team.organizationName })}
                                                        </Avatar>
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
}

export default TabsFilter;