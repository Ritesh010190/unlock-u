import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography, FormControl } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { MultiSelect } from '../../../../CommonComponent/MultiSelect';
import { ListRole } from './ListRole';
import { OKRButton } from '../../../../../Common/OKRButton';
import { CancelIcon, TickIcon } from '../../../../../../config/svg/Action';

export const JobLevelRole: React.FC<any> = (props: any) => {
	const {
		defaultOkPerformanceRoleDetails,
		setDefaultOkrFormEdited,
		selectedPerformanceRoleOptions,
		setSelectedPerformanceRoleOptions,
	} = props;
	const { t } = useTranslation();

	const updateValue = () => {
		const updateDetails =
			defaultOkPerformanceRoleDetails && defaultOkPerformanceRoleDetails?.length
				? defaultOkPerformanceRoleDetails.map((item: any) => {
						return {
							label: item?.performanceRoleName || '',
							value: item?.performanceRoleId || 0,
							userCount: item?.userCount || 0,
							id: item?.performanceRoleId || 0,
						};
				  })
				: [];
		return updateDetails;
	};
	const onSelectEmployee = (selectedDesignationOptions: any, actionMeta: any) => {
		setSelectedPerformanceRoleOptions(selectedDesignationOptions);
		setDefaultOkrFormEdited(true);
	};
	const customFilter = (option: any, searchText: any) => {
		if (
			option.label.toLowerCase().includes(searchText.toLowerCase()) ||
			option.data.userCount.toLowerCase().includes(searchText.toLowerCase())
		) {
			return true;
		}
	};
	// console.log('JobLevelRole ===> ', defaultOkPerformanceRoleDetails, selectedPerformanceRoleOptions);

	return (
		<>
			<Box className='select-role-fields'>
				<FormControl variant='outlined'>
					<MultiSelect
						key={'employeeSelect'}
						{...props}
						isMulti={true}
						selectedOptions={selectedPerformanceRoleOptions}
						optionsList={updateValue()}
						onSelectOption={onSelectEmployee}
						customFilter={customFilter}
						placeHolder={t('jobLevelPlaceholder')}
						noOptionsMessage={t('userNotFound')}
						showNoOptions={true}
						performSearch={() => {}}
						labelTemplate={'numberUserLabel'}
						id={'employee-select'}
						selectClassName={`select-search-dropdown select-search-icon`}
						selectClassNamePrefix={'react-select'}
					/>
					<Box className='textfield-action-btn'>
						<OKRButton className='cancel-btn' id={'cancel-btn'} icon={<CancelIcon />} />
						<OKRButton className='save-btn' id={'save-btn'} icon={<TickIcon />} />
					</Box>
				</FormControl>
				{/* <Box className='action-btn'>
			<Typography variant='subtitle2' className='action-btn-count'>
				{!selectedUserList.length && employeeList.length > 0 && `(${employeeList.length} ${t('membersLabel')})`}
			</Typography>
			<OKRButton
				disabled={!employeeList.length}
				className='btn-secondary'
				id='action-add-btn'
				text={t('addBtn')}
				handleClick={handleAddUserNextClick}
			/>
		</Box> */}
			</Box>
			<Box className='drawer-blue-bg-full'>
				<ListRole titleHead={t('JobLevels')} listHeadCol2={t('numberUser')} selectedItemList={[]} />
			</Box>
		</>
	);
};
