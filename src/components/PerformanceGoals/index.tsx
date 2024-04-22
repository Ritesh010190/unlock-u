import React, { useEffect, useState } from 'react';
import { Box, Chip, Collapse, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';
import { AttachmentIcon, RightArrowIcon } from '../../config/svg/CommonSvgIcon';
import '../../styles/pages/user-goals-listing/user-goals-listing.scss';
import { AlertInfoIcon, ConversationIcon } from '../../config/svg/CommonSvg';
import CkEditor from '../Common/CkEditor/CkEditor';
import { CategorySettings } from './CategorySettings';
import { getPerformanceGoalList, saveUserGoalApi } from '../../action/adminSettings';
import { getUserDetails } from '../../config/utils';
import { useDispatch } from 'react-redux';
import { Enums } from '../../config/enums';

export const PerformanceGoals: React.FC<any> = (props) => {
	const { setImageList, imageList, uploadCase, activeStep, cycleData } = props;
	const [editorText, setEditorText] = useState<any>('');
	const [loader, setLoader] = useState<boolean>(false);
	const { t } = useTranslation();
	const [categorySettingsOpen, setCategorySettingsOpen] = useState<any>({ open: false });
	const dispatch = useDispatch();
	const [performanceGoalsList, setPerformanceGoalsList] = useState<any>({});
	const [expandedGoalList, setExpandedGoalList] = useState<number[]>([]);
	const [errorText, setErrorText] = useState<any>('');

	useEffect(() => {
		getUserPerformanceGoalsList();
	}, []);

	const handleExpandGoals = (e: any, goals: any) => {
		let list = Object.assign([], expandedGoalList);
		const elementIndex = list.indexOf(goals.performanceGoalLinkedFormCategoryId);
		if (elementIndex !== -1) {
			list.splice(elementIndex, 1);
		} else {
			list.push(goals.performanceGoalLinkedFormCategoryId);
		}
		setExpandedGoalList(list);
	};
	const handleSettingsDrawerOpen = (event: any, performanceGoalSetListingFormDetails: any) => {
		setCategorySettingsOpen({ open: true, data: performanceGoalSetListingFormDetails });
	};
	const userDetail = getUserDetails();

	const handleSettingsDrawerClose = (event: any) => {
		event.preventDefault();
		event.stopPropagation();
		setCategorySettingsOpen({ open: false, data: '' });
	};
	const getUserPerformanceGoalsList = async () => {
		try {
			let requestParam: any = `performanceGoalCycleId=12&employeeId=${userDetail.employeeId}&isMangerView=false`;
			const response: any = await dispatch(getPerformanceGoalList(requestParam));
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				setPerformanceGoalsList(response?.data.entity);
				setLoader(false);
			} else {
				setLoader(false);
			}
		} catch (error) {}
	};

	const saveUserGoalClick = async () => {
		try {
			const requestParams = {
				performanceGoalSetId: 0,
				employeeId: userDetail.employeeId,
				reportingTo: userDetail.reportingTo,
				performanceGoalCycleId: 12,
				status: 2,
				performanceGoalSetDetailRequest: [
					{
						performanceGoalLinkedFormDetailId: 55,
						description: editorText,
						isDescriptionChanged: true,
					},
				],
			};
			const response: any = await dispatch(saveUserGoalApi(requestParams));
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				setPerformanceGoalsList(response?.data.entity);
				getUserPerformanceGoalsList();
				//setLoader(false);
			} else {
				//setLoader(false);
			}
		} catch (error) {}
	};

	return (
		<>
			{/* <Box className='okr-tab-panel'> */}
			<Box className='user-goal-section-head pad-container'>
				<Box className='user-goal-section-head-left'>
					<Typography variant='h2'>{t('goalsLabel')}</Typography>
					{performanceGoalsList.status === Enums.ONE && <Chip className='default-grey-chip' label={t('notSetLabel')} />}
					{performanceGoalsList.status === Enums.TWO && <Chip className='lagging-chip' label={t('Approval pending')} />}
					{performanceGoalsList.status === Enums.THREE && <Chip className='on-track-chip' label={t('Approved')} />}
					{performanceGoalsList.alterMessage && (
						<Box className='goals-remaining-days'>
							<AlertInfoIcon />
							<Typography variant='h6'>{performanceGoalsList.alterMessage}</Typography>
						</Box>
					)}
				</Box>
				<Box className='user-goal-section-head-right'></Box>
			</Box>
			<Box className='pad-container'>
				<Box className='user-goals-section-content'>
					{performanceGoalsList?.performanceGoalSetListingCategories &&
					performanceGoalsList?.performanceGoalSetListingCategories?.length ? (
						performanceGoalsList?.performanceGoalSetListingCategories?.map((item: any) => (
							<Box className='user-goals-section-list-panel'>
								<Box className='user-goals-section-list-panel-inner'>
									<Box className='user-goals-section-name-panel'>
										<List disablePadding>
											<ListItem className='user-goals-col1'>
												<Box className='user-goal-title'>
													<Tooltip arrow title={item.categoryName}>
														<Typography variant='h4'>{item.categoryName}</Typography>
													</Tooltip>
												</Box>
												<Box className='user-goals-section-actions'>
													<OKRButton
														className={`btn-blue-chip ${
															expandedGoalList.indexOf(item.performanceGoalLinkedFormCategoryId) !== -1
																? t('expendLabel')
																: t('collapseLabel')
														}`}
														icon={<RightArrowIcon />}
														text={`${item?.performanceGoalSetListingFormDetails?.length} ${t('goalsLabel')}`}
														id={`goals-toggle-btn`}
														handleClick={(e) => handleExpandGoals(e, item)}
													/>
													<OKRButton
														title={t('categoryWeightage')}
														className='btn-oval-shape'
														text={`${item.weightage}%`}
													/>
													<Box className='user-goals-sec-hvr-actions'>
														<OKRButton
															className={`attachments-btn`}
															icon={<AttachmentIcon />}
															title={t('attachmentsLabel')}
															handleClick={(event: any) => handleSettingsDrawerOpen(event, item)}
														/>
														<OKRButton
															className={`conversation-btn`}
															icon={<ConversationIcon />}
															title={t('conversationLabel')}
															handleClick={(event: any) => handleSettingsDrawerOpen(event, item)}
														/>
													</Box>
												</Box>
											</ListItem>
										</List>
									</Box>
									{item?.performanceGoalSetListingFormDetails && item?.performanceGoalSetListingFormDetails.length ? (
										item?.performanceGoalSetListingFormDetails?.map((goalList: any) => (
											<Collapse
												in={expandedGoalList.indexOf(item.performanceGoalLinkedFormCategoryId) !== -1}
												className='user-goals-list-panel'
											>
												<Box className='user-goals-list-panel-inner'>
													<Box className='user-goal-name'>
														<Tooltip arrow title={goalList.name}>
															<Typography variant='h4' className='font-weight-normal'>
																{goalList.name}
															</Typography>
														</Tooltip>
													</Box>
													{!item.isEditable ? (
														<Box className='user-goal-description'>
															<CkEditor
																{...props}
																enableTagging={false}
																focusOnLoad={true}
																placeHolderText={t('descriptionLabel')}
																handleEditorChange={(value: string) => {
																	if (
																		value &&
																		(value.trim() === '' ||
																			value.trim() === '<p></p>' ||
																			value.trim() === '<p><br></p>')
																	) {
																		//setIsTaskEdited(false);
																	} else {
																		//setIsTaskEdited(true);
																	}
																	setEditorText(value);
																	setErrorText('');
																}}
																value={editorText}
																setImageList={setImageList}
																uploadType={'1'}
																imageList={imageList}
																uploadCase={uploadCase}
																uploadImage={true}
																showEmoticons={true}
															/>
														</Box>
													) : (
														<>
															<Box
																dangerouslySetInnerHTML={{
																	__html: goalList.description || '',
																}}
															></Box>
														</>
													)}
													<Box className='user-goals-actions'>
														<OKRButton
															title={t('goalWeightage')}
															className='btn-oval-shape'
															text={`${goalList.weightage}%`}
														/>
													</Box>
												</Box>
											</Collapse>
										))
									) : (
										<></>
									)}
								</Box>
							</Box>
						))
					) : (
						<></>
					)}
				</Box>
				{!performanceGoalsList.isEditable && (
					<Box className='performance-goals-action'>
						<Box></Box>
						<Box>
							<OKRButton className={'btn-link'} id='pip_create_saveAsDraft_form' text={t('saveDraft')} />
							<OKRButton
								className={'btn-primary'}
								id='pip_create_submit_form'
								text={t('submit')}
								handleClick={saveUserGoalClick}
							/>
						</Box>
					</Box>
				)}
			</Box>
			{/* </Box> */}
			{categorySettingsOpen.open && (
				<CategorySettings
					{...props}
					t={t}
					categorySettingsOpen={categorySettingsOpen}
					handleSettingsDrawerClose={handleSettingsDrawerClose}
				/>
			)}
		</>
	);
};
