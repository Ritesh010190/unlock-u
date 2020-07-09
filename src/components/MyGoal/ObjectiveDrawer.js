import React from 'react';
import { Drawer, IconButton, Typography, FormControl, TextField } from '@material-ui/core';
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
							<form className='okr-form' noValidate autoComplete='off'>
								<FormControl className="create-objective" variant='outlined' style={{ width: '100%' }}>
									<TextField
										id="standard-full-width"
										label="Objective Name"
										placeholder="Type Objective Name..."
										fullWidth
										InputLabelProps={{
											shrink: true,
										}}
									/>
								</FormControl>
							</form>
						</div>
					</div>
				</div>
			</div>
		</Drawer>
	);
};
