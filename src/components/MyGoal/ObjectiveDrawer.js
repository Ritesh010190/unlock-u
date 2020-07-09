import React from 'react';
import { Drawer, IconButton, Typography, FormControl, InputLabel } from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/NotificationSvg';

export const ObjectiveDrawer = (props) => {
	const { handleDrawerClose } = props;
	return (
		<Drawer className='okr-drawer' anchor='right' open={true}>
			<IconButton className='drawer-close-btn' onClick={handleDrawerClose}>
				<RightArrowIcon />
			</IconButton>
			<div className='okr-drawer-area'>
				<div className='drawer-head'>
					<Typography variant='h4'>{'Create Objective	'}</Typography>
				</div>
				<div className='okr-drawer-content' id='custom-scroll'>
					<div className='okr-drawer-content-inner'>
						<div className='okr-drawer-form-area'>
							<form className='create-okr-form' noValidate autoComplete='off'>
								<FormControl>
									<InputLabel shrink for='objective-name' margin={10}>
										{'Objective Name'}
									</InputLabel>
								</FormControl>
							</form>
						</div>
					</div>
				</div>
			</div>
		</Drawer>
	);
};
