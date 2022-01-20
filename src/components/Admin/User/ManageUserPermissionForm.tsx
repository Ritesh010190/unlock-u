import React, { Fragment, useState } from 'react';
import { Box, Tabs, Tab, Collapse, List, Checkbox } from '@material-ui/core';
import { CheckedIcon, PartialCheckedIcon } from '../svg/formElementIcons';

export const ManageUserPermissionForm: React.FC<any> = (props) => {
	const [open, setOpen] = useState(false);
	const handleManagePermission = () => {
		setOpen((prev) => !prev);
	};
	return (
		<Fragment>
			<Tabs className='admin-tabs drawer-tabs' value={0} aria-label='Admin Tabs'>
				<Tab label={'Permission'} value={0} />
			</Tabs>

			<Box className='drawer-tabs-panel'>
				<Box className='permission-expand-collapse-list'>
					<Box className='permission-lists'>
						<Collapse in={open} timeout='auto' unmountOnExit>
							<List>
								<Checkbox checkedIcon={<CheckedIcon />} icon={<PartialCheckedIcon />} />
							</List>
						</Collapse>
					</Box>
				</Box>
			</Box>
		</Fragment>
	);
};
