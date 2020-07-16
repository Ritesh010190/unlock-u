import React, { Fragment, useState, useRef } from 'react';
import { Popper, Grow } from '@material-ui/core';

export default function FilterList(props) {
    const [open, setOpen] = useState(false);
    const anchorRef = useRef(null);
    const handleToggle = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setOpen((prev) => !prev);
    };

    const handleClose = (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (anchorRef.current && anchorRef.current.contains(event.target)) {
            return;
        }
        setOpen(false);
    };
    return (
        <Popper className='okr-filter' open={open} anchorEl={anchorRef.current} placement='bottom-end' transition>
            {({ TransitionProps }) => (
                <Grow {...TransitionProps}>
                    <Paper>
                        <ClickAwayListener onClickAway={handleClose}>
                        </ClickAwayListener>
                    </Paper>
                </Grow>
            )}
        </Popper>
    )
}
