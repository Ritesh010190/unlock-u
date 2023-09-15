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
import { Enums } from '../../../../../../config/enums';

export const AssignDefaultObjDrawer: React.FC<any> = (props: any) => {
	const {
		selectedAssignTab,
		handleTabChange,
		defaultOkrDesignationDetails,
		defaultOkPerformanceRoleDetails,
		setDefaultOkrFormEdited,
		selectedDesignationOptions,
		setSelectedDesignationOptions,
		selectedPerformanceRoleOptions,
		setSelectedPerformanceRoleOptions,
		selectedRoleTab,
		setSelectedRoleTab,
		selectedUsersOptions,
		setSelectedUsersOptions,
		handleUpdateAssignIds,
		defaultOkrFormDetails,
		allEmployeeChecked,
		handleAllEmployeeSelection,
	} = props;
	const { t } = useTranslation();

	useEffect(() => {
		if (defaultOkrFormDetails && defaultOkrFormDetails?.assignType) {
			console.log(defaultOkrFormDetails?.assignIds);
			if (defaultOkrFormDetails?.assignType === Enums.ONE) {
				setSelectedRoleTab(Enums.ZERO);
			} else if (defaultOkrFormDetails?.assignType === Enums.TWO) {
				setSelectedRoleTab(Enums.ONE);
			} else if (defaultOkrFormDetails?.assignType === Enums.THREE) {
				setSelectedRoleTab(Enums.TWO);
			} else if (defaultOkrFormDetails?.assignType === Enums.FOUR) {
				setSelectedRoleTab(Enums.ZERO);
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const a11yProps = (index: number) => {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	};
	const handleRoleTabChange = (event: React.ChangeEvent<HTMLInputElement>, newValue: Number) => {
		event.preventDefault();
		setSelectedRoleTab(newValue);
		setSelectedDesignationOptions([]);
		setSelectedPerformanceRoleOptions([]);
	};
	const getSelectedRecordCount = () => {
		return 10;
	};
	// console.log('AssignDefaultObjDrawer ===> ', defaultOkrDesignationDetails, defaultOkPerformanceRoleDetails);

	return (
		<>
			<Box className='drawer-input-field'>
				<Tabs
					className='okr-tabs drawer-tabs'
					value={selectedAssignTab}
					onChange={handleTabChange}
					aria-label='Admin Tabs'
				>
					<Tab label={`Assign(${getSelectedRecordCount()})`} value={0} {...a11yProps(0)} />
				</Tabs>
			</Box>

			<Box className='drawer-tabs-panel default-obj-role-drawer'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					<Box className='drawer-field-space role-tab-selection'>
						<DefaultObjTab
							{...props}
							selectedRoleTab={selectedRoleTab}
							handleRoleTabChange={handleRoleTabChange}
							allEmployeeChecked={allEmployeeChecked}
							handleAllEmployeeSelection={handleAllEmployeeSelection}
						/>
					</Box>
					<Box className=''>
						<DefaultObjTabPanel value={selectedRoleTab} index={0}>
							<DesignationRole
								defaultOkrDesignationDetails={defaultOkrDesignationDetails}
								setDefaultOkrFormEdited={setDefaultOkrFormEdited}
								selectedDesignationOptions={selectedDesignationOptions}
								setSelectedDesignationOptions={setSelectedDesignationOptions}
								handleUpdateAssignIds={handleUpdateAssignIds}
								defaultOkrFormDetails={defaultOkrFormDetails}
								allEmployeeChecked={allEmployeeChecked}
							/>
						</DefaultObjTabPanel>
						<DefaultObjTabPanel value={selectedRoleTab} index={1}>
							<JobLevelRole
								defaultOkPerformanceRoleDetails={defaultOkPerformanceRoleDetails}
								setDefaultOkrFormEdited={setDefaultOkrFormEdited}
								selectedPerformanceRoleOptions={selectedPerformanceRoleOptions}
								setSelectedPerformanceRoleOptions={setSelectedPerformanceRoleOptions}
								handleUpdateAssignIds={handleUpdateAssignIds}
								defaultOkrFormDetails={defaultOkrFormDetails}
								allEmployeeChecked={allEmployeeChecked}
							/>
						</DefaultObjTabPanel>
						<DefaultObjTabPanel value={selectedRoleTab} index={2}>
							<UsersRole
								setDefaultOkrFormEdited={setDefaultOkrFormEdited}
								selectedUsersOptions={selectedUsersOptions}
								setSelectedUsersOptions={setSelectedUsersOptions}
								handleUpdateAssignIds={handleUpdateAssignIds}
								defaultOkrFormDetails={defaultOkrFormDetails}
								allEmployeeChecked={allEmployeeChecked}
							/>
						</DefaultObjTabPanel>
					</Box>
				</form>
			</Box>
		</>
	);
};
