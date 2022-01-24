import React, { Fragment, useState } from 'react';
import { Box, Tabs, Tab, Collapse, List, Checkbox, Typography, Link, ListItem } from '@material-ui/core';
import { CheckedIcon, UnCheckedIcon } from '../svg/formElementIcons';
import { useTranslation } from 'react-i18next';
import { ResetIcon, RightArrowIcon } from '../svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';

export const ManageUserPermissionForm: React.FC<any> = (props) => {
	const { t } = useTranslation();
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
				<Box className='user-permissions-panel'>
					<Box className='user-permissions-list'>
						<Box className='user-permissions-head'>
							<Typography variant='h5'>{t('userPermissionsLabel')}</Typography>
							<Link>
								<ResetIcon />
								{t('resetAllLabel')}
							</Link>
						</Box>
						<Box className='permission-collapsible'>
							<Box className='permission-collapsible-body'>
								<Box className='permission-collapsible-head' onClick={handleManagePermission}>
									<Box className='permission-collapsible-head-content'>
										<Box className='rotating-arrow'>
											<RightArrowIcon />
										</Box>
										<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
										<Box>
											<Typography variant='body1'>General</Typography>
											<Typography className='subtitle3'>General description here</Typography>
										</Box>
									</Box>
									<OKRButton className='reset-btn' icon={<ResetIcon />} />
								</Box>
								<Collapse className='permission-collapsible-content' in={open} timeout='auto' unmountOnExit>
									<List>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
									</List>
								</Collapse>
							</Box>
							<Box className='permission-collapsible-body'>
								<Box className='permission-collapsible-head' onClick={handleManagePermission}>
									<Box className='permission-collapsible-head-content'>
										<Box className='rotating-arrow'>
											<RightArrowIcon />
										</Box>
										<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
										<Box>
											<Typography variant='body1'>General</Typography>
											<Typography className='subtitle3'>General description here</Typography>
										</Box>
									</Box>
									<OKRButton className='reset-btn' icon={<ResetIcon />} />
								</Box>
								<Collapse className='permission-collapsible-content' in={open} timeout='auto' unmountOnExit>
									<List>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
									</List>
								</Collapse>
							</Box>
							<Box className='permission-collapsible-body'>
								<Box className='permission-collapsible-head' onClick={handleManagePermission}>
									<Box className='permission-collapsible-head-content'>
										<Box className='rotating-arrow'>
											<RightArrowIcon />
										</Box>
										<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
										<Box>
											<Typography variant='body1'>General</Typography>
											<Typography className='subtitle3'>General description here</Typography>
										</Box>
									</Box>
									<OKRButton className='reset-btn' icon={<ResetIcon />} />
								</Box>
								<Collapse className='permission-collapsible-content' in={open} timeout='auto' unmountOnExit>
									<List>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
									</List>
								</Collapse>
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
		</Fragment>
	);
};
