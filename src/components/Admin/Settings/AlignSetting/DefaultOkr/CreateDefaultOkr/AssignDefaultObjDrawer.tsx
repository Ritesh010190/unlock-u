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

export const AssignDefaultObjDrawer: React.FC<any> = (props: any) => {
	const { selectedAssignTab, handleTabChange } = props;
	const { t } = useTranslation();
	function a11yProps(index: number) {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	}
	return (
		<Box className='default-assign'>
			<Tabs
				className='okr-tabs drawer-tabs'
				value={selectedAssignTab}
				onChange={handleTabChange}
				aria-label='Admin Tabs'
			>
				<Tab label={t('Assign')} value={0} {...a11yProps(0)} />
			</Tabs>
			<Box className='drawer-tabs-panel'>Assign</Box>
		</Box>
	);
};
