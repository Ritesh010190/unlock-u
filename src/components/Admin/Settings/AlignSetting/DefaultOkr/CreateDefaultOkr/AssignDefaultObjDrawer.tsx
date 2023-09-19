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
		setAllEmployeeChecked,
		handleSelectedRoleDeletion,
	} = props;
	const { t } = useTranslation();

	useEffect(() => {
		if (defaultOkrFormDetails && defaultOkrFormDetails?.assignType) {
			if (defaultOkrFormDetails?.assignType === Enums.ONE) {
				setSelectedRoleTab(Enums.ZERO);
				const updateDetails: any = [];

				defaultOkrDesignationDetails &&
					defaultOkrDesignationDetails?.length &&
					defaultOkrDesignationDetails.forEach((item: any) => {
						const isExist = defaultOkrFormDetails?.assignIds?.find((rec: any) => rec?.assignId === item?.designationId);
						if (isExist) {
							updateDetails.push({
								label: item?.designationName || '',
								value: item?.designationId || 0,
								userCount: item?.userCount || 0,
								id: item?.designationId || 0,
							});
						}
					});
				setSelectedDesignationOptions(updateDetails);
			} else if (defaultOkrFormDetails?.assignType === Enums.TWO) {
				setSelectedRoleTab(Enums.ONE);
				const updateDetails: any = [];

				defaultOkPerformanceRoleDetails &&
					defaultOkPerformanceRoleDetails?.length &&
					defaultOkPerformanceRoleDetails.forEach((item: any) => {
						const isExist = defaultOkrFormDetails?.assignIds?.find(
							(rec: any) => rec?.assignId === item?.performanceRoleId
						);
						if (isExist) {
							updateDetails.push({
								label: item?.performanceRoleName || '',
								value: item?.performanceRoleId || 0,
								userCount: item?.userCount || 0,
								id: item?.performanceRoleId || 0,
							});
						}
					});
				setSelectedPerformanceRoleOptions(updateDetails);
			} else if (defaultOkrFormDetails?.assignType === Enums.THREE) {
				setSelectedRoleTab(Enums.TWO);
				const updateDetails = defaultOkrFormDetails?.assignIds?.map((item: any) => {
					return {
						label: item?.name || '',
						value: item?.assignId || 0,
						userCount: item?.userCount || 0,
						id: item?.assignId || 0,
						firstName: item?.firstName || '',
						lastName: item?.lastName || '',
						employeeId: item?.employeeId || '',
						imagePath: item?.imagePath || '',
						emailId: item?.emailId || '',
						isActive: item?.isActive,
					};
				});
				setSelectedUsersOptions(updateDetails);
			} else if (defaultOkrFormDetails?.assignType === Enums.FOUR) {
				setSelectedRoleTab(Enums.ZERO);
				setAllEmployeeChecked(true);
			} else {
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
								handleSelectedRoleDeletion={handleSelectedRoleDeletion}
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
								handleSelectedRoleDeletion={handleSelectedRoleDeletion}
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
								handleSelectedRoleDeletion={handleSelectedRoleDeletion}
							/>
						</DefaultObjTabPanel>
					</Box>
				</form>
			</Box>
		</>
	);
};
