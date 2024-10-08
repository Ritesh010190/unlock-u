import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import LinearLoader from '../../../../Common/Loader';
import { AlertInfoIcon } from '../../../../../config/svg/CommonSvg';
import { saveFeedbackPermission } from '../../../../../action/adminSettings';
import { useDispatch } from 'react-redux';
import { Enums } from '../../../../../config/enums';
import { useSnackbar } from 'notistack';
import { PermissionBox } from '../PermissionBox';

export const FeedbackPermissions: React.FC<any> = (props: any) => {
	const { formPermissionData, loader, setLoader, isFormEdited, setIsFormEdited, tabSelected, getData } = props;
	const dispatch = useDispatch();
	const [focussed, setFocussed] = React.useState<boolean>(false);
	const permissionDefault = { grantPermissionToId: 0, grantPermissionToCategory: 0 };
	const accessDefault = { accessOnId: 0, accessOnCategory: 0 };
	const defaultData = {
		additionalPermissionId: 0,
		isGrantPermissionToEveryOne: true,
		isAccessOnEveryOne: true,
		moduleId: 2,
		permissionType: 0,
		isAllowToAddComment: false,
		additionalPermissionGrantToMapping: [],
		additionalPermissionAccessOnMapping: [],
		additionalPermissionCategoriesMapping: [],
	};
	const [formData, setFormData] = useState<any>([
		[{ ...defaultData, permissionType: 1 }],
		[{ ...defaultData, permissionType: 2 }],
	]);
	useEffect(() => {
		if (formPermissionData && formPermissionData.length > 0) {
			let formPermissionDataCpy: any[] = [[], []];
			formPermissionData.forEach((element: any) => {
				if (element.permissionType === 1) {
					formPermissionDataCpy[0].push(element);
				} else if (element.permissionType === 2) {
					formPermissionDataCpy[1].push(element);
				}
			});
			setFormData(formPermissionDataCpy);
		} else {
			setFormData([[{ ...defaultData }], [{ ...defaultData }]]);
		}
	}, [formPermissionData]);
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

		let payload: any = [];
		formData.forEach((levelOnePermission: any, levelOneIndex: number) => {
			if (!payload[levelOneIndex]) {
				payload[levelOneIndex] = [];
			}
			levelOnePermission.forEach((permissionData: any, permissionIndex: number) => {
				let permissionDataCopy = Object.assign({}, permissionData);
				if (!permissionDataCopy['permissionType'] || permissionDataCopy['permissionType'] === 0) {
					permissionDataCopy['permissionType'] = levelOneIndex + 1;
				}
				if (permissionDataCopy.additionalPermissionGrantToMapping.length > 0) {
					permissionDataCopy.additionalPermissionGrantToMapping = [
						{
							...permissionDefault,
							grantPermissionToId: permissionDataCopy.additionalPermissionGrantToMapping[0].grantPermissionToId
								? permissionDataCopy.additionalPermissionGrantToMapping[0].grantPermissionToId
								: permissionDataCopy.additionalPermissionGrantToMapping[0].searchType === 2
								? permissionDataCopy.additionalPermissionGrantToMapping[0].teamId
								: permissionDataCopy.additionalPermissionGrantToMapping[0].employeeId,
							grantPermissionToCategory: permissionDataCopy.additionalPermissionGrantToMapping[0]
								.grantPermissionToCategory
								? permissionDataCopy.additionalPermissionGrantToMapping[0].grantPermissionToCategory
								: permissionDataCopy.additionalPermissionGrantToMapping[0].searchType,
						},
					];
				} else if (!permissionData.isGrantPermissionToEveryOne && itemIndex === levelOneIndex) {
					isFormValid = false;
					permissionData['additionalPermissionGrantToMappingError'] = 'Please select grant permission to';
				}

				if (permissionDataCopy.additionalPermissionAccessOnMapping.length > 0) {
					permissionDataCopy.additionalPermissionAccessOnMapping = [
						{
							...accessDefault,
							accessOnId: permissionDataCopy.additionalPermissionAccessOnMapping[0].accessOnId
								? permissionDataCopy.additionalPermissionAccessOnMapping[0].accessOnId
								: permissionDataCopy.additionalPermissionAccessOnMapping[0].searchType === 2
								? permissionDataCopy.additionalPermissionAccessOnMapping[0].teamId
								: permissionDataCopy.additionalPermissionAccessOnMapping[0].employeeId,
							accessOnCategory: permissionDataCopy.additionalPermissionAccessOnMapping[0].accessOnCategory
								? permissionDataCopy.additionalPermissionAccessOnMapping[0].accessOnCategory
								: permissionDataCopy.additionalPermissionAccessOnMapping[0].searchType,
						},
					];
				} else if (!permissionData.isAccessOnEveryOne && itemIndex === levelOneIndex) {
					isFormValid = false;
					permissionData['additionalPermissionAccessOnMappingError'] = 'Please select access on grade';
				}

				if (permissionDataCopy.additionalPermissionCategoriesMapping.length > 0) {
					console.log(permissionDataCopy.additionalPermissionCategoriesMapping);
					permissionDataCopy.additionalPermissionCategoriesMapping = [
						permissionDataCopy.additionalPermissionCategoriesMapping[0]['feedbackCategoryId'],
					];
				} else if (itemIndex === levelOneIndex) {
					isFormValid = false;
					permissionDataCopy['additionalPermissionCategoriesMappingError'] = 'Please select category';
				}
				data[levelOneIndex][permissionIndex] = { ...permissionData };
				payload[levelOneIndex][permissionIndex] = { ...permissionDataCopy };
			});
		});
		setFormData(data);
		if (isFormValid) {
			setLoader(true);
			console.log(payload, formData);

			let response: any = await dispatch(saveFeedbackPermission(payload[itemIndex]));
			if (response?.data?.status === Enums.STATUS_SUCCESS) {
				setLoader(false);
				getData(1);
				setIsFormEdited(false);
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
								callingTab={'feedback'}
								isFormEdited={isFormEdited}
								getData={getData}
								tabSelected={tabSelected}
								permissionType={formIndex + 1}
							/>
						);
					})}
			</Box>
		</>
	);
};
