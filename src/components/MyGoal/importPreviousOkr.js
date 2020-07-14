import React, { Fragment } from 'react';

export default function ImportPreviousOkr() {
    return (
        <Drawer className='okr-drawer' anchor='right' open={true}>
            <IconButton className='drawer-close-btn' onClick={handleDrawerClose}>
                <RightArrowIcon />
            </IconButton>
        </Drawer>
    );
}