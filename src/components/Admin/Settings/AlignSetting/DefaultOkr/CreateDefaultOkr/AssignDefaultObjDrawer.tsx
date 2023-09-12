import React, { Fragment, useEffect, useState } from 'react';
import {
	Avatar,
	Box,
	Chip,
	ClickAwayListener,
	FormLabel,
	List,
	ListItem,
	Popper,
	Tab,
	Tabs,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { DefaultObjTab, DefaultObjTabPanel } from './DefaultObjTab';
import { DesignationRole } from './DesignationRole';
import { JobLevelRole } from './JobLevelRole';
import { UsersRole } from './UsersRole';

export const AssignDefaultObjDrawer: React.FC<any> = (props: any) => {
	const { selectedAssignTab, handleTabChange } = props;
	const { t } = useTranslation();
	const [selectedRoleTab, setSelectedRoleTab] = useState<any>(0);
	function a11yProps(index: number) {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	}
	const handleRoleTabChange = (event: React.ChangeEvent<HTMLInputElement>, newValue: Number) => {
		event.preventDefault();
		setSelectedRoleTab(newValue);
	};
	return (
		<>
			<Box className='drawer-input-field'>
				<Tabs
					className='okr-tabs drawer-tabs'
					value={selectedAssignTab}
					onChange={handleTabChange}
					aria-label='Admin Tabs'
				>
					<Tab label={t('Assign(0)')} value={0} {...a11yProps(0)} />
				</Tabs>
			</Box>

			<Box className='drawer-tabs-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					<Box className='drawer-input-field'>
						<DefaultObjTab {...props} selectedRoleTab={selectedRoleTab} handleRoleTabChange={handleRoleTabChange} />
					</Box>
					<Box className='drawer-blue-bg-full'>
						<DefaultObjTabPanel value={selectedRoleTab} index={0}>
							<DesignationRole {...props} />
						</DefaultObjTabPanel>
						<DefaultObjTabPanel value={selectedRoleTab} index={1}>
							<JobLevelRole {...props} />
						</DefaultObjTabPanel>
						<DefaultObjTabPanel value={selectedRoleTab} index={2}>
							<UsersRole {...props} />
						</DefaultObjTabPanel>
					</Box>
				</form>
			</Box>
		</>
	);
};
