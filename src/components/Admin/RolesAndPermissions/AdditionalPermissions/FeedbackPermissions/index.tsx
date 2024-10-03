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
import { PermissionBox } from '../PermissionBox';

export const FeedbackPermissions: React.FC<any> = (props: any) => {
	const { formPermissionData, setFormPermissionData, getData, loader, setLoader } = props;
	const dispatch = useDispatch();
	const [focussed, setFocussed] = React.useState<boolean>(false);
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
						},
					];
				} else if (!permissionData.isGrantPermissionToEveryOne && itemIndex === levelOneIndex) {
					isFormValid = false;
					permissionDataCopy['additionalPermissionGrantToMappingRequestError'] = 'Please select grant permission to';
				}

				if (permissionDataCopy.additionalPermissionAccessOnMappingRequest.length > 0) {
					permissionDataCopy.additionalPermissionAccessOnMappingRequest = [
						{
							...accessDefault,
							accessOnId: permissionDataCopy.additionalPermissionAccessOnMappingRequest[0].employeeId,
							accessOnCategory: 0,
						},
					];
				} else if (!permissionData.isAccessOnEveryOne && itemIndex === levelOneIndex) {
					isFormValid = false;
					permissionDataCopy['additionalPermissionAccessOnMappingRequestError'] = 'Please select access on grade';
				}

				if (permissionDataCopy.feedBackCategoryId.length > 0) {
					permissionDataCopy.feedBackCategoryId = [permissionDataCopy.feedBackCategoryId[0]['feedbackCategoryId']];
				} else if (itemIndex === levelOneIndex) {
					isFormValid = false;
					permissionDataCopy['feedBackCategoryIdError'] = 'Please select category';
				}
				data[levelOneIndex][permissionIndex] = { ...permissionDataCopy };
			});
		});
		setFormData(data);
		if (isFormValid) {
			setLoader(true);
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
					}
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
							<PermissionBox
								formElement={formElement}
								formIndex={formIndex}
								formData={formData}
								setFormData={setFormData}
								setIsFormEdited={setIsFormEdited}
								setFocussed={setFocussed}
								focussed={focussed}
								defaultData={defaultData}
								saveForm={saveForm}
							/>
						);
					})}
			</Box>
		</>
	);
};
