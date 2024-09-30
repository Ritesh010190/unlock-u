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
	saveFeedbackPermission,
} from '../../../../../action/adminSettings';
import { useDispatch } from 'react-redux';
import { JobLevelIcon } from '../../../../../config/svg/formElementIcons';
import { OKRButton } from '../../../../Common/OKRButton';
import { HeaderTooltip } from '../../../../Reports/HeaderTooltip';
import { Enums } from '../../../../../config/enums';
import { useSnackbar } from 'notistack';

export const FeedbackPermissions: React.FC<any> = (props: any) => {
	const { formPermissionData, setFormPermissionData, getData, loader, setLoader } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [formErrors, setFormErrors] = useState<any>({});
	const [focussed, setFocussed] = React.useState<boolean>(false);
	const [selectedCategoryUser, setSelectedCategoryUser] = React.useState<any>([]);
	const permissionDefault = { grantPermissionToId: 0, grantPermissionToCategory: 0 };
	const accessDefault = { accessOnId: 0, accessOnCategory: 0 };
	const defaultData = {
		additionalPermissionId: 0,
		isGrantPermissionToEveryOne: true,
		isAccessOnEveryOne: true,
		moduleId: 0,
		permissionType: 0,
		isAllowToAddComment: true,
		additionalPermissionGrantToMappingRequest: [],
		additionalPermissionAccessOnMappingRequest: [],
		feedBackCategoryId: [],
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
		return dispatch(getCategoryPermissionSearch(searchStr, page, pageSize, 1));
	};

	const onSelectUser = (data: any, index: number, indexChild: number, key: any) => {
		let formDataCp = [...formData];
		formDataCp[index][indexChild][key] = data;
		setFormData(formDataCp);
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
			formDataCp[index][indexChild]['feedBackCategoryId'] = [];
		} else if (key === 'isAccessOnEveryOne' && value === true) {
			formDataCp[index][indexChild]['additionalPermissionAccessOnMappingRequest'] = [];
		} else if (key === 'isGrantPermissionToEveryOne' && value === true) {
			formDataCp[index][indexChild]['additionalPermissionGrantToMappingRequest'] = [];
		}
		setFormData(formDataCp);
	};
	const validateForm = () => {
		return true;
	};

	const { enqueueSnackbar } = useSnackbar();
	const showApiMsgs = (msg: string, variant: any) => {
		enqueueSnackbar(msg, {
			variant: variant,
			autoHideDuration: 5000,
		});
	};
	const saveForm = async (itemIndex: any) => {
		setLoader(true);
		if (validateForm()) {
			let data: any = [...formData];
			formData.forEach((levelOnePermission: any, levelOneIndex: number) => {
				levelOnePermission.forEach((permissionData: any, permissionIndex: number) => {
					let permissionDataCopy = { ...permissionData };
					if (permissionDataCopy.additionalPermissionGrantToMappingRequest.length > 0) {
						permissionDataCopy.additionalPermissionGrantToMappingRequest = [
							{
								...permissionDefault,
								grantPermissionToId: permissionDataCopy.additionalPermissionGrantToMappingRequest[0].employeeId,
								grantPermissionToCategory: 0,
							},
						];
					}
					if (permissionDataCopy.additionalPermissionAccessOnMappingRequest.length > 0) {
						permissionDataCopy.additionalPermissionAccessOnMappingRequest = [
							{
								...accessDefault,
								accessOnId: permissionDataCopy.additionalPermissionAccessOnMappingRequest[0].employeeId,
								accessOnCategory: 0,
							},
						];
					}
					if (permissionDataCopy.feedBackCategoryId.length > 0) {
						permissionDataCopy.feedBackCategoryId = [permissionDataCopy.feedBackCategoryId[0]['feedbackCategoryId']];
					}
					data[levelOneIndex][permissionIndex] = { ...permissionDataCopy };
				});
			});
			let response: any = await dispatch(saveFeedbackPermission(data[itemIndex]));
			if (response.data.status === Enums.STATUS_SUCCESS) {
				setLoader(false);
			} else {
				setLoader(false);
				if (response?.data?.messageList) {
					if (response?.data?.messageList.message) {
						showApiMsgs(response?.data?.messageList.message, 'error');
					} else {
						const responseAPI = response?.data?.messageList;
						const keys = Object.keys(responseAPI);
						const messages = keys.map((item) => responseAPI[item]);
						//showApiMsgs(`${messages} `, 'error');
						//setFormError(response?.data?.messageList);
					}
				}
			}
		}
	};
	console.log(formData);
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
								Initiators, Added reviewers (with rights) & Reporting Managers (with rights), have default permission to
								modify Feedback details, extend & resolve the Feedback.
							</Typography>
						</ListItem>
					</List>
				</Box>
				{formData &&
					formData.length > 0 &&
					formData.map((formElement: any, formIndex: number) => {
						return (
							<Box className='additional-permissions-box full-rectangular-card'>
								{formElement.map((element: any, index: number) => {
									return (
										<>
											<Box className={`${index + 1 !== 1 ? 'additional-permissions-box-divider' : ''}`}>
												<Box className='permission-section-title'>
													<Typography variant='subtitle2' className='permisssions-count-txt'>
														Permissions {index + 1} of {formElement.length}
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
																	<FormLabel
																		id='grant-permissions-to'
																		className='form-label-required'
																		component='legend'
																	>
																		<PermissionIcon />
																		{t('grantPermissionsTo')}
																		<i style={{ color: 'red' }}>*</i>
																	</FormLabel>
																	<HeaderTooltip
																		infoTooltipClass='permission-info-tooltip'
																		tooltipText={t('grantPermissionInfoText')}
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
																					handleFieldChange(
																						formIndex,
																						index,
																						'isGrantPermissionToEveryOne',
																						checked || false
																					);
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
																selectedUser={element['additionalPermissionGrantToMappingRequest']}
																setSelectedUser={(value: any) => {
																	onSelectUser(value, formIndex, index, 'additionalPermissionGrantToMappingRequest');
																}}
																formErrors={formErrors}
																setFormErrors={setFormErrors}
																//onInputFocus={onInputFocus}
																onInputFocus={() => {}}
																focussed={focussed}
																disabled={
																	element['isGrantPermissionToEveryOne'] &&
																	element['isGrantPermissionToEveryOne'] === true
																		? true
																		: false
																}
															/>
														</Box>
														<Box className='permission-form-field col-half'>
															<Box className='permissions-form-field-top'>
																<Box className='permissions-form-field-title'>
																	<FormLabel
																		id='grant-permissions-to'
																		className='form-label-required'
																		component='legend'
																	>
																		<JobLevelIcon />
																		{t('accessOn')}
																		<i style={{ color: 'red' }}>*</i>
																	</FormLabel>
																	<HeaderTooltip
																		infoTooltipClass='permission-info-tooltip'
																		tooltipText={t('accessOnPermissionInfoText')}
																	/>
																</Box>
																<Box className='everyone-switch'>
																	<FormControlLabel
																		control={
																			<Switch
																				name='isAccessOnEveryOne'
																				checked={element['isAccessOnEveryOne']}
																				onChange={(e) => {
																					const { checked } = e?.target || {};
																					handleFieldChange(formIndex, index, 'isAccessOnEveryOne', checked || false);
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
																selectedUser={element['additionalPermissionAccessOnMappingRequest']}
																setSelectedUser={(value: any) => {
																	onSelectUser(value, formIndex, index, 'additionalPermissionAccessOnMappingRequest');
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
													<Box className='col-full next-row'>
														<Box className='permission-form-field col-half'>
															<Box className='permissions-form-field-top'>
																<Box className='permissions-form-field-title'>
																	<FormLabel
																		id='grant-permissions-to'
																		className='form-label-required'
																		component='legend'
																	>
																		<PermissionIcon />
																		{t('Categories')}
																		<i style={{ color: 'red' }}>*</i>
																	</FormLabel>
																</Box>
															</Box>

															<PermissionSearch
																{...props}
																disabled={
																	element['everyonePermission'] && element['everyonePermission'] === true ? true : false
																}
																customSearch={true}
																searchCustomEmployee={searchCategoryPermission}
																selectedUser={element['feedBackCategoryId']}
																setSelectedUser={(value: any) => {
																	onSelectUser(value, formIndex, index, 'feedBackCategoryId');
																}}
																onInputFocus={() => {
																	searchCategoryPermission('finder=&pageIndex=1&pageSize=10', 1, 10);
																}}
																fieldLabel={'name'}
																fieldId={'feedbackCategoryId'}
																formErrors={formErrors}
																setFormErrors={setFormErrors}
																focussed={focussed}
															/>
														</Box>
														<Box className='permission-form-field col-half switch-col'>
															<Box className='everyone-switch'>
																<FormControlLabel
																	control={
																		<Switch
																			name='everyonePermission'
																			checked={element['everyonePermission']}
																			onChange={(e) => {
																				const { checked } = e?.target || {};
																				handleFieldChange(formIndex, index, 'everyonePermission', checked || false);
																			}}
																			//onChange={(e) => handleStatusChange(e, item, itemIndex, feedbackStatusDetails)}
																		/>
																	}
																	label={t('allowToAddComments')}
																/>
															</Box>
														</Box>
													</Box>
												</Box>
											</Box>
										</>
									);
								})}
								<Box className='permission-actions'>
									<Box className='permission-actions-left'>
										<OKRButton
											handleClick={() => {
												addRolePermission(formIndex);
											}}
											className='btn-add-key'
											icon={<AddIconSvg />}
											text={t('addPermissionLabel')}
											id={'add-goal-btn'}
										/>
									</Box>
									<Box className='permission-actions-right'>
										<OKRButton className='btn-link' id='save-as-draft' text={t('saveAsDraft')} />
										<OKRButton
											className='btn-primary'
											id='save-btn'
											text={t('saveBtn')}
											handleClick={() => {
												saveForm(formIndex);
											}}
										/>
									</Box>
								</Box>
							</Box>
						);
					})}
			</Box>
		</>
	);
};
