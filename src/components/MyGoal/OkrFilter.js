import React, { Fragment, useState, useRef } from 'react';
import { Popper, Grow, Typography, List, ListItem, Checkbox, Paper, ClickAwayListener, FormControlLabel, Button } from '@material-ui/core';
import { FilterIcon } from '../../config/svg/MyGoalSvg';

export default function OkrFilter() {
    const [openFilter, setOpenFilter] = useState(false);
    const anchorRef = useRef(null);

    const handleToggleFilter = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setOpenFilter((prev) => !prev);
    };

    const handleClose = (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (anchorRef.current && anchorRef.current.contains(event.target)) {
            return;
        }
        setOpenFilter(false);
    };
    return (
        <Fragment>
            <Button onClick={handleToggleFilter} className='filter-btn' color='primary'>
                <FilterIcon />
            </Button>
            <Popper className='okr-filter' open={openFilter} anchorEl={anchorRef.current} placement='bottom-end' transition>
                {({ TransitionProps }) => (
                    <Grow {...TransitionProps}>
                        <Paper>
                            <ClickAwayListener onClickAway={handleClose}>
                                <div className="okr-type-filter">
                                    <Typography variant="body2">By Type:</Typography>
                                    <List>
                                        <ListItem>
                                            <FormControlLabel
                                                control={
                                                    <Checkbox
                                                        id='organizational'
                                                        color='primary'
                                                    />
                                                }
                                                label='Organizational'
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <FormControlLabel
                                                control={
                                                    <Checkbox
                                                        id='private'
                                                        color='primary'
                                                    />
                                                }
                                                label='Private'
                                            />
                                        </ListItem>
                                    </List>
                                </div>
                                <div className="okr-progress-filter">
                                    <Typography variant="body2">By Progress:</Typography>
                                    <List>
                                        <ListItem>
                                            <FormControlLabel
                                                control={
                                                    <Checkbox
                                                        id='not-started'
                                                        color='primary'
                                                    />
                                                }
                                                label='No Started'
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <FormControlLabel
                                                control={
                                                    <Checkbox
                                                        id='at-risk'
                                                        color='primary'
                                                    />
                                                }
                                                label='At Risk'
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <FormControlLabel
                                                control={
                                                    <Checkbox
                                                        id='in-progress'
                                                        color='primary'
                                                    />
                                                }
                                                label='In Progress'
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <FormControlLabel
                                                control={
                                                    <Checkbox
                                                        id='completed'
                                                        color='primary'
                                                    />
                                                }
                                                label='Completed'
                                            />
                                        </ListItem>
                                    </List>
                                </div>
                            </ClickAwayListener>
                        </Paper>
                    </Grow>
                )}
            </Popper>
        </Fragment>
    )
}
