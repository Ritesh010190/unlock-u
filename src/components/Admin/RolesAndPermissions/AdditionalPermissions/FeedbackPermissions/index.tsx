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
	const { formPermissionData, setFormPermissionData, getData, loader, setLoader } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [formErrors, setFormErrors] = useState<any>({});
	const [focussed, setFocussed] = React.useState<boolean>(false);
	const [selectedCategoryUser, setSelectedCategoryUser] = React.useState<any>([]);
	const defaultData = {
		additionalPermissionId: 3,
		additionalPermissionMappingResponse: [],
		isAccessOnEveryOne: true,
		isGrantPermissionToEveryOne: true,
		moduleId: 2,
		permissionName: 'Read',
		permissionType: 1,
		grantPermissionToCategory: [],
		accessOnEveryOne: [],
		feedbackCategoryIds: [],
	};
	const [formData, setFormData] = useState<any>([[{ ...defaultData }], [{ ...defaultData }]]);
	const [isFormEdited, setIsFormEdited] = React.useState<boolean>(false);
	useEffect(() => {
		//dispatch(getSystemPermissionAdminData('moduleId=2'));
	}, [formPermissionData]);
	const searchCustomEmployee = (searchStr: string, page: number, pageSize: number) => {
		return dispatch(getSystemPermissionSearch(searchStr, page, pageSize, 1));
	};
	const searchCategoryPermission = (searchStr: string, page: number, pageSize: number) => {
		console.log('serach here', searchStr, page, pageSize);
		return dispatch(getCategoryPermissionSearch(searchStr, page, pageSize, 1));
	};

	const onSelectUser = (data: any, index: number, indexChild: number, key: any) => {
		let formDataCp = [...formData];
		formDataCp[index][indexChild][key] = data;
		setFormData(formDataCp);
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
	const addRolePermission = (index: number) => {
		let formDataCp = [...formData];
		formDataCp[index].push({ ...defaultData });
		setFormData(formDataCp);
	};
	const deleteRolePermission = (index: number, indexChild: number) => {
		let formDataCp = [...formData];
		formDataCp[index].splice(indexChild, 1);
		setFormData(formDataCp);
	};
	const handleFieldChange = (index: number, indexChild: number, key: any, value: any) => {
		let formDataCp = [...formData];
		formDataCp[index][indexChild][key] = value;
		if (key === 'everyonePermission' && value === true) {
			formDataCp[index][indexChild]['feedbackCategoryIds'] = [];
		} else if (key === 'isAccessOnEveryOne' && value === true) {
			formDataCp[index][indexChild]['accessOnEveryOne'] = [];
		} else if (key === 'isGrantPermissionToEveryOne' && value === true) {
			formDataCp[index][indexChild]['grantPermissionToCategory'] = [];
		}
		setFormData(formDataCp);
	};
	console.log(formPermissionData, formData);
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
					{formData &&
						formData.length > 0 &&
						formData[0].map((element: any, index: number) => {
							return (
								<Box className={`${index + 1 != formData[0].length ? 'divider' : ''}`}>
									<Box className='permission-section-title'>
										<Typography variant='subtitle2' className='permisssions-count-txt'>
											Permissions {index + 1} of {formData[0].length}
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
														<HeaderTooltip
															infoTooltipClass='permission-info-tooltip'
															tooltipText={t('grantPermissionLabel')}
														/>
													</Box>
													<Box className='everyone-switch'>
														<FormControlLabel
															control={
																<Switch
																	name='isGrantPermissionToEveryOne'
																	checked={element['isGrantPermissionToEveryOne']}
																	onChange={(e) => {
																		const { checked } = e?.target || {};
																		handleFieldChange(0, index, 'isGrantPermissionToEveryOne', checked || false);
																	}}
																/>
															}
															label={t('everyOneLabel')}
														/>
													</Box>
												</Box>
												<PermissionSearch
													{...props}
													searchCustomEmployee={searchCustomEmployee}
													selectedUser={element['grantPermissionToCategory']}
													setSelectedUser={(value: any) => {
														onSelectUser(value, 0, index, 'grantPermissionToCategory');
													}}
													formErrors={formErrors}
													setFormErrors={setFormErrors}
													//onInputFocus={onInputFocus}
													onInputFocus={() => {}}
													focussed={focussed}
													disabled={
														element['isGrantPermissionToEveryOne'] && element['isGrantPermissionToEveryOne'] === true
															? true
															: false
													}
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
																	name='isAccessOnEveryOne'
																	checked={element['isAccessOnEveryOne']}
																	onChange={(e) => {
																		const { checked } = e?.target || {};
																		handleFieldChange(0, index, 'isAccessOnEveryOne', checked || false);
																	}}
																	//onChange={(e) => handleStatusChange(e, item, itemIndex, feedbackStatusDetails)}
																/>
															}
															label={t('everyOneLabel')}
														/>
													</Box>
												</Box>
												<PermissionSearch
													{...props}
													disabled={
														element['isAccessOnEveryOne'] && element['isAccessOnEveryOne'] === true ? true : false
													}
													searchCustomEmployee={searchCustomEmployee}
													selectedUser={element['accessOnEveryOne']}
													setSelectedUser={(value: any) => {
														onSelectUser(value, 0, index, 'accessOnEveryOne');
													}}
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
														<HeaderTooltip
															infoTooltipClass='permission-info-tooltip'
															tooltipText={t('grantPermissionLabel')}
														/>
													</Box>
												</Box>

												<PermissionSearch
													{...props}
													disabled={
														element['everyonePermission'] && element['everyonePermission'] === true ? true : false
													}
													customSearch={true}
													searchCustomEmployee={searchCategoryPermission}
													selectedUser={element['feedbackCategoryIds']}
													setSelectedUser={(value: any) => {
														onSelectUser(value, 0, index, 'feedbackCategoryIds');
													}}
													formErrors={formErrors}
													setFormErrors={setFormErrors}
													focussed={focussed}
													onInputFocus={() => {}}
												/>
											</Box>
											<Box className='permission-form-field col-half'>
												<Box className='everyone-switch'>
													<FormControlLabel
														control={
															<Switch
																name='everyonePermission'
																checked={element['everyonePermission']}
																onChange={(e) => {
																	const { checked } = e?.target || {};
																	handleFieldChange(0, index, 'everyonePermission', checked || false);
																}}
																//onChange={(e) => handleStatusChange(e, item, itemIndex, feedbackStatusDetails)}
															/>
														}
														label={t('everyOneLabel')}
													/>
												</Box>
											</Box>
										</Box>
									</Box>
								</Box>
							);
						})}
					<Box className='permission-actions'>
						<Box className='permission-actions-left'>
							<OKRButton
								handleClick={() => {
									addRolePermission(0);
								}}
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
