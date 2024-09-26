import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, FormControlLabel, FormLabel, List, ListItem, Switch, Tab, Tabs, Typography } from '@material-ui/core';
import LinearLoader from '../../../../Common/Loader';
import { AlertInfoIcon } from '../../../../../config/svg/CommonSvg';
import { AddIconSvg, PermissionIcon } from '../../../../../config/svg/CommonSvgIcon';
import { PermissionSearch } from '../PermissionSearch';
import {
	getCategoryPermissionSearch,
	getSystemPermissionAdminData,
	getSystemPermissionSearch,
} from '../../../../../action/adminSettings';
import { useDispatch } from 'react-redux';
import { JobLevelIcon } from '../../../../../config/svg/formElementIcons';
import { OKRButton } from '../../../../Common/OKRButton';
import { HeaderTooltip } from '../../../../Reports/HeaderTooltip';

export const FeedbackPermissions: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [loader, setLoader] = useState<any>(false);
	const [formErrors, setFormErrors] = useState<any>({});
	const [focussed, setFocussed] = React.useState<boolean>(false);
	const [selectedUser, setSelectedUser] = React.useState<any>([]);
	const [selectedAccessUser, setSelectedAccessUser] = React.useState<any>([]);
	const [selectedCategoryUser, setSelectedCategoryUser] = React.useState<any>([]);

	const [isFormEdited, setIsFormEdited] = React.useState<boolean>(false);
	useEffect(() => {
		dispatch(getSystemPermissionAdminData('moduleId=2'));
	}, []);
	const searchCustomEmployee = (searchStr: string, page: number, pageSize: number) => {
		return dispatch(getSystemPermissionSearch(searchStr, page, pageSize, 1));
	};
	const searchCategoryPermission = (searchStr: string, page: number, pageSize: number) => {
		return dispatch(getCategoryPermissionSearch(searchStr, page, pageSize, 1));
	};

	const onSelectUser = (data: any) => {
		if (data && data.length === 0 && props.selectedUser && props.selectedUser.employeeId) {
		} else {
			setSelectedUser(data);
		}
		setIsFormEdited(true);
		setFocussed(true);
	};
	const onAccessSelectUser = (data: any) => {
		if (data && data.length === 0 && props.selectedAccessUser && props.selectedAccessUser.employeeId) {
		} else {
			setSelectedAccessUser(data);
		}
		setIsFormEdited(true);
		setFocussed(true);
	};
	const onCategorySelectUser = (data: any) => {
		if (data && data.length === 0 && props.selectedCategoryUser && props.selectedCategoryUser.employeeId) {
		} else {
			setSelectedCategoryUser(data);
		}
		setIsFormEdited(true);
		setFocussed(true);
	};
	return (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}

			<Box className='additional-permissions-area'>
				<Box className='page-info-box'>
					<AlertInfoIcon />
					<List>
						<ListItem>
							<Typography variant='body2' className='font-weight-normal'>
								Reporting Managers, have default permission to modify responses, send back for reconsideration & approve
								the set goals of their Direct Reportee's.
							</Typography>
						</ListItem>
					</List>
				</Box>
				<Box className='additional-permissions-box full-rectangular-card'>
					<Box className='permission-section-title'>
						<Typography variant='subtitle2' className='permisssions-count-txt'>
							Permissions 1 of 1
						</Typography>
						<Typography variant='h4' className='font-weight-normal'>
							Read Only
						</Typography>
						<Typography>The authorized person can only view the goals.</Typography>
					</Box>
					<Box className='permissions-section-fields'>
						<Box className='col-full'>
							<Box className='permission-form-field col-half'>
								<Box className='permissions-form-field-top'>
									<Box className='permissions-form-field-title'>
										<FormLabel id='grant-permissions-to' className='form-label-required' component='legend'>
											<PermissionIcon />
											{t('grantPermissionsTo')}
											<i style={{ color: 'red' }}>*</i>
										</FormLabel>
										<HeaderTooltip infoTooltipClass='permission-info-tooltip' tooltipText={t('grantPermissionLabel')} />
									</Box>
									<Box className='everyone-switch'>
										<FormControlLabel
											control={
												<Switch
													name='everyonePermission'
													checked={false}
													//onChange={(e) => handleStatusChange(e, item, itemIndex, feedbackStatusDetails)}
												/>
											}
											label={t('everyOneLabel')}
										/>
									</Box>
								</Box>
								<PermissionSearch
									{...props}
									searchCustomEmployee={searchCustomEmployee}
									selectedUser={selectedUser}
									setSelectedUser={onSelectUser}
									formErrors={formErrors}
									setFormErrors={setFormErrors}
									//onInputFocus={onInputFocus}
									onInputFocus={() => {}}
									focussed={focussed}
									//disabled={props.selectedUser && (props.selectedUser.employeeId || props.selectedUser.teamId) ? true : false}
								/>
							</Box>
							<Box className='permission-form-field col-half'>
								<Box className='permissions-form-field-top'>
									<Box className='permissions-form-field-title'>
										<FormLabel id='grant-permissions-to' className='form-label-required' component='legend'>
											<JobLevelIcon />
											{t('accessOn')}
											<i style={{ color: 'red' }}>*</i>
										</FormLabel>
									</Box>
									<Box className='everyone-switch'>
										<FormControlLabel
											control={
												<Switch
													name='everyonePermission'
													checked={false}
													//onChange={(e) => handleStatusChange(e, item, itemIndex, feedbackStatusDetails)}
												/>
											}
											label={t('everyOneLabel')}
										/>
									</Box>
								</Box>
								<PermissionSearch
									{...props}
									searchCustomEmployee={searchCustomEmployee}
									selectedUser={selectedAccessUser}
									setSelectedUser={onAccessSelectUser}
									formErrors={formErrors}
									setFormErrors={setFormErrors}
									//onInputFocus={onInputFocus}
									onInputFocus={() => {}}
									focussed={focussed}
									//disabled={props.selectedUser && (props.selectedUser.employeeId || props.selectedUser.teamId) ? true : false}
								/>
							</Box>
						</Box>
						<Box></Box>
						<Box className='col-full'>
							<Box className='permission-form-field col-half'>
								<Box className='permissions-form-field-top'>
									<Box className='permissions-form-field-title'>
										<FormLabel id='grant-permissions-to' className='form-label-required' component='legend'>
											<PermissionIcon />
											{t('Categories')}
											<i style={{ color: 'red' }}>*</i>
										</FormLabel>
										<HeaderTooltip infoTooltipClass='permission-info-tooltip' tooltipText={t('grantPermissionLabel')} />
									</Box>
								</Box>
								<PermissionSearch
									{...props}
									searchCustomEmployee={searchCategoryPermission}
									selectedUser={selectedCategoryUser}
									setSelectedUser={onCategorySelectUser}
									formErrors={formErrors}
									setFormErrors={setFormErrors}
									//onInputFocus={onInputFocus}
									onInputFocus={() => {
										searchCategoryPermission('', 1, 6);
									}}
									focussed={focussed}
									performSearch={searchCategoryPermission}
									//disabled={props.selectedUser && (props.selectedUser.employeeId || props.selectedUser.teamId) ? true : false}
								/>
							</Box>
							<Box className='permission-form-field col-half'>
								<Box className='everyone-switch'>
									<FormControlLabel
										control={
											<Switch
												name='everyonePermission'
												checked={false}
												//onChange={(e) => handleStatusChange(e, item, itemIndex, feedbackStatusDetails)}
											/>
										}
										label={t('everyOneLabel')}
									/>
								</Box>
							</Box>
						</Box>
					</Box>
					<Box className='permission-actions'>
						<Box className='permission-actions-left'>
							<OKRButton
								className='btn-add-key'
								icon={<AddIconSvg />}
								text={t('addPermissionLabel')}
								id={'add-goal-btn'}
							/>
						</Box>
						<Box className='permission-actions-right'>
							<OKRButton className='btn-link' id='save-as-draft' text={t('saveAsDraft')} />
							<OKRButton className='btn-primary' id='save-btn' text={t('saveBtn')} />
						</Box>
					</Box>
				</Box>
			</Box>
		</>
	);
};
