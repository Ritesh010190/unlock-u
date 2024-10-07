import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import LinearLoader from '../../../../Common/Loader';
import { AlertInfoIcon } from '../../../../../config/svg/CommonSvg';
import { saveFeedbackPermission } from '../../../../../action/adminSettings';
import { useDispatch } from 'react-redux';
import { useSnackbar } from 'notistack';
import { Enums } from '../../../../../config/enums';
import { PermissionBox } from '../PermissionBox';

export const GoalSettingsPermissions: React.FC<any> = (props: any) => {
	const { formPermissionData, loader, setLoader, isFormEdited, setIsFormEdited, tabSelected, getData } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [formErrors, setFormErrors] = useState<any>({});
	const [focussed, setFocussed] = React.useState<boolean>(false);
	const permissionDefault = { grantPermissionToId: 0, grantPermissionToCategory: 0 };
	const accessDefault = { accessOnId: 0, accessOnCategory: 0 };
	const defaultData = {
		additionalPermissionId: 0,
		isGrantPermissionToEveryOne: true,
		isAccessOnEveryOne: true,
		moduleId: 1,
		permissionType: 0,
		isAllowToAddComment: false,
		additionalPermissionGrantToMappingRequest: [],
		additionalPermissionAccessOnMappingRequest: [],
		feedBackCategoryId: [],
	};
	const [formData, setFormData] = useState<any>([[{ ...defaultData }]]);
	useEffect(() => {
		console.log('formPermissionData', formPermissionData);
		if (formPermissionData && formPermissionData.length > 0) {
			//setFormData([formPermissionData]);
		} else {
			//setFormData([[{ ...defaultData }]]);
		}
	}, [formPermissionData]);

	const deleteRolePermission = (index: number, indexChild: number) => {
		let formDataCp = [...formData];
		formDataCp[index].splice(indexChild, 1);
		setFormData(formDataCp);
	};
	const { enqueueSnackbar } = useSnackbar();
	const showApiMsgs = (msg: string, variant: any) => {
		enqueueSnackbar(msg, {
			variant: variant,
			autoHideDuration: 5000,
		});
	};
	const saveForm = async (itemIndex: any) => {
		let isFormValid = true;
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
							searchType: permissionDataCopy.additionalPermissionGrantToMappingRequest[0].searchType,
						},
					];
				} else if (!permissionData.isGrantPermissionToEveryOne) {
					isFormValid = false;
					permissionDataCopy['additionalPermissionGrantToMappingRequestError'] = 'Please select grant permission to';
				}

				if (permissionDataCopy.additionalPermissionAccessOnMappingRequest.length > 0) {
					permissionDataCopy.additionalPermissionAccessOnMappingRequest = [
						{
							...accessDefault,
							accessOnId: permissionDataCopy.additionalPermissionAccessOnMappingRequest[0].employeeId,
							accessOnCategory: 0,
							searchType: permissionDataCopy.additionalPermissionAccessOnMappingRequest[0].searchType,
						},
					];
				} else if (!permissionData.isAccessOnEveryOne) {
					isFormValid = false;
					permissionDataCopy['additionalPermissionAccessOnMappingRequestError'] = 'Please select access on grade';
				}
				data[levelOneIndex][permissionIndex] = { ...permissionDataCopy };
			});
		});
		setFormData(data);
		if (isFormValid) {
			setLoader(true);
			/*let data: any = [...formData];
			formData.forEach((levelOnePermission: any, levelOneIndex: number) => {
				levelOnePermission.forEach((permissionData: any, permissionIndex: number) => {
					let permissionDataCopy = { ...permissionData };
					if (permissionDataCopy.additionalPermissionGrantToMappingRequest.length > 0) {
						permissionDataCopy.additionalPermissionGrantToMappingRequest = [
							{
								...permissionDefault,
								grantPermissionToId: permissionDataCopy.additionalPermissionGrantToMappingRequest[0].employeeId,
								grantPermissionToCategory: 0,
								searchType: permissionDataCopy.additionalPermissionGrantToMappingRequest[0].searchType,
							},
						];
					}
					if (permissionDataCopy.additionalPermissionAccessOnMappingRequest.length > 0) {
						permissionDataCopy.additionalPermissionAccessOnMappingRequest = [
							{
								...accessDefault,
								accessOnId: permissionDataCopy.additionalPermissionAccessOnMappingRequest[0].employeeId,
								accessOnCategory: 0,
								searchType: permissionDataCopy.additionalPermissionAccessOnMappingRequest[0].searchType,
							},
						];
					}
					if (permissionDataCopy.feedBackCategoryId.length > 0) {
						//permissionDataCopy.feedBackCategoryId = [permissionDataCopy.feedBackCategoryId[0]['feedbackCategoryId']];
					}
					data[levelOneIndex][permissionIndex] = { ...permissionDataCopy };
				});
			});*/
			let response: any = await dispatch(saveFeedbackPermission(data));
			if (response?.data?.status === Enums.STATUS_SUCCESS) {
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
				} else {
					showApiMsgs('Something went wrong', 'error');
				}
			}
		}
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
								{t('goalSettingNotes')}
							</Typography>
						</ListItem>
					</List>
				</Box>
				{formData &&
					formData.length > 0 &&
					formData.map((formElement: any, formIndex: number) => {
						return (
							<PermissionBox
								formElement={formElement}
								formIndex={formIndex}
								formData={formData}
								setFormData={setFormData}
								setIsFormEdited={setIsFormEdited}
								setFocussed={setFocussed}
								formErrors={formErrors}
								setFormErrors={setFormErrors}
								focussed={focussed}
								defaultData={defaultData}
								saveForm={saveForm}
								hideCategory={true}
								isFormEdited={isFormEdited}
								callingTab={'goalSetting'}
								getData={getData}
								tabSelected={tabSelected}
							/>
						);
					})}
			</Box>
		</>
	);
};
