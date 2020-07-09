import React from 'react';
import { Drawer, IconButton, Typography, FormControl, TextField, InputLabel, ButtonGroup, Button } from '@material-ui/core';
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
					<Typography variant='h4'>{'Create New Objective	'}</Typography>
				</div>
				<div className='okr-drawer-content' id='custom-scroll'>
					<div className='okr-drawer-content-inner'>
						<div className='okr-drawer-form-area'>
							<form className='okr-form' noValidate autoComplete='off'>
								<TextField
									className="objective-name"
									id="obj-name"
									label="Objective Name"
									placeholder="Type Objective Name..."
									fullWidth
									InputLabelProps={{
										shrink: true,
									}}
								/>
								<TextField
									className="objective-description"
									id="obj-description"
									label="Objective Description"
									placeholder="Type your description here..."
									fullWidth
									InputLabelProps={{
										shrink: true,
									}}
								/>
								<FormControl className="objective-cycle" variant='outlined' style={{ width: '100%' }}>
									<InputLabel shrink for='obj-cycle' margin={10}>
										Objective Cycle
									</InputLabel>
									<ButtonGroup color="primary" aria-label="outlined primary button group">
										<Button>Quarterly</Button>
										<Button>1/2 Yearly</Button>
										<Button>Annual</Button>
										<Button>3 Years</Button>
									</ButtonGroup>
								</FormControl>
								<div className="due-date">
									<TextField
										id="date"
										label="Start Date"
										type="date"
										defaultValue="2020-06-01"
										className="start-date"
										InputLabelProps={{
											shrink: true,
										}}
									/>
									<TextField
										id="date"
										label="End Date"
										type="date"
										defaultValue="2020-09-30"
										className="end-date"
										InputLabelProps={{
											shrink: true,
										}}
									/>
								</div>
								<FormControl className='assign-contributor' variant='outlined' style={{ width: '100%' }}>
									<InputLabel shrink for='employee-search' margin={10}>
										{'Assign a Contributor(s)'}
									</InputLabel>
								</FormControl>
								<div className='okr-form-action'>
									<Button className='submitBtn btn1' color='primary'>
										{'Save & Add Another'}
									</Button>
									<Button className='cancel-btn btn2' color='primary'>
										{'Save & Exit'}
									</Button>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
		</Drawer>
	);
};
