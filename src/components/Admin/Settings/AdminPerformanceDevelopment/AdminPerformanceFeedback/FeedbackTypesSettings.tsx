import React, { useEffect, useState } from 'react';
import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Box,
	Chip,
	FormControlLabel,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Switch,
	TextField,
	Typography,
} from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';
import { AddIconSvg, DeleteIcon, EditIcon, RightArrowIcon, TickIcon } from '../../../../../config/svg/CommonSvgIcon';
import { CancelIcon } from '../../../../../config/svg/Action';
import { FeedbackCategorySettings } from './FeedbackCategorySettings';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
	deleteFeedbackType,
	getFeedbackCategoryData,
	getFeedbackType,
	insertFeedbackType,
	updateFeedbackType,
	updateFeedbackTypeEnable,
} from '../../../../../action/adminPerformanceDevelopment';
import { Enums } from '../../../../../config/enums';
import { PopperMenu } from '../../../CommonComponent/PopperMenu';
import { CreateFeedbackcategory } from './CreateFeedbackCategory';
import { useSnackbar } from 'notistack';

export const FeedbackTypesSettings: React.FC<any> = (props: any) => {
	const { loader, setLoader } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [expanded, setExpanded] = useState<any>([1]);
	const [disableToggle, setDisableToggle] = useState<boolean>(false);
	const [feedbackTypeList, setFeedbackTypeList] = useState<any>(null);
	const [noRecords, setNoRecords] = useState<any>(false);
	const [isEditFeedbackType, setIsEditFeedbackType] = useState<any>(null);
	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	const { enqueueSnackbar } = useSnackbar();

	const defaultPostData: any = {
		feedbackTypeId: 0,
		name: '',
		description: '',
		isCategoryRequired: false,
		isDefault: false,
		isEnabled: false,
	};
	const [createEditData, setCreateEditData] = useState<any>(defaultPostData);

	const [isCreateFeedbackType, setIsCreateFeedbackType] = useState<boolean>(false);
	const [addFeedbackCategoryDrawer, setAddFeedbackCategoryDrawer] = useState<any>({
		open: false,
		typeData: {},
	});
	const [feedbackTypeMappingData, setFeedbackTypeMappingData] = useState<any>({});
	const handleFeedbackMenuClose = () => {
		setAnchorEl(null);
	};

	useEffect(() => {
		getFeedbackTypeData();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const getFeedbackTypeData = async () => {
		try {
			setLoader(true);
			Promise.allSettled([dispatch(getFeedbackType())])
				.then((response: any) => {
					if (response) {
						let myResp: any = response[0];
						if (myResp && myResp?.value?.data && myResp?.value?.data?.status === Enums.STATUS_SUCCESS) {
							const { entityList } = myResp?.value?.data || {};
							setFeedbackTypeList(entityList);
							if (entityList.length === 0) {
								setNoRecords(true);
							}
						}
						setLoader(false);
					}
				})
				.catch((error) => {
					console.error(error);
					setNoRecords(false);
					setFeedbackTypeList([]);
					setLoader(false);
				});
		} catch (error) {
			console.error(error);
			setNoRecords(false);
			setFeedbackTypeList([]);
			setLoader(false);
		}
	};
	const handleChange = (event: any, isExpanded: any, panel: any, item: any) => {
		event.stopPropagation();
		event.preventDefault();
		if (isExpanded && !feedbackTypeMappingData[item.feedbackTypeId]) {
			getFeedbackTypeCategoryData(item.feedbackTypeId, panel);
		} else {
			setExpanded(isExpanded ? panel : false);
		}
	};

	const editFeedbackType = (e: any, item: any) => {
		e.preventDefault();
		e.stopPropagation();
		setIsEditFeedbackType(item);
		cancelCreateFeedbackType({});
	};
	const cancelEditFeedbackType = async (e: any, isSave = false) => {
		e.preventDefault();
		e.stopPropagation();
		if (!isSave) {
			setIsEditFeedbackType(null);
		} else {
			if (isEditFeedbackType.name.trim() === '') {
				return false;
			} else {
				try {
					setLoader(true);
					const response: any = await dispatch(updateFeedbackType(isEditFeedbackType));
					if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
						setIsEditFeedbackType(null);
						getFeedbackTypeData();
						showMsg('success', response?.data || {});
					} else {
						setLoader(false);
						showMsg('error', response?.data || {});
					}
				} catch (error) {
					console.error(error);
					setNoRecords(false);
					setFeedbackTypeList([]);
					setLoader(false);
				}
			}
		}
	};
	const getFeedbackTypeCategoryData = async (feedbackTypeId: number, panel: any) => {
		try {
			setLoader(true);
			let requestParams: any = `feedbackTypeId=${feedbackTypeId}`;
			const response: any = await dispatch(getFeedbackCategoryData(requestParams));
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				let feedbackCatData = response?.data.entityList;
				setFeedbackTypeMappingData({ ...feedbackTypeMappingData, [feedbackTypeId]: feedbackCatData });
				setExpanded(panel);
				setLoader(false);
			} else {
				setLoader(false);
			}
		} catch (error) {
			console.error(error);
			setNoRecords(false);
			setFeedbackTypeList([]);
			setLoader(false);
		}
	};
	const handleFeedbackCategoryDrawerOpen = (e: any, item: any) => {
		setAddFeedbackCategoryDrawer({ open: true, typeDate: item });
		setPopperMenuClicked(false);
	};
	const handleFeedbackCategoryDrawerClose = (event: any) => {
		setAddFeedbackCategoryDrawer({ open: false, typeDate: {} });
	};
	const cancelCreateFeedbackType = async (e: any, isSave = false) => {
		e?.preventDefault && e.preventDefault();
		if (!isSave) {
			setIsCreateFeedbackType(false);
		} else {
			if (createEditData.name.trim() === '') {
				return false;
			} else {
				try {
					setLoader(true);
					let postData = { ...createEditData };
					const response: any = await dispatch(insertFeedbackType(postData));
					if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
						setIsCreateFeedbackType(false);
						getFeedbackTypeData();
						showMsg('success', response?.data || {});
					} else {
						setLoader(false);
						showMsg('error', response?.data || {});
					}
				} catch (error) {
					console.error(error);
					setNoRecords(false);
					setFeedbackTypeList([]);
					setLoader(false);
				}
			}
		}
	};
	const enableFeedbackType = async (e: any, item: any, isChecked = false) => {
		try {
			e.preventDefault();
			e.stopPropagation();
			setLoader(true);
			setDisableToggle(true);
			const response: any = await dispatch(
				updateFeedbackTypeEnable({
					feedbackTypeId: item.feedbackTypeId,
					isEnabled: isChecked,
				})
			);
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				getFeedbackTypeData();
				setDisableToggle(false);
				showMsg('success', response?.data || {});
			} else {
				setLoader(false);
				setDisableToggle(false);
				showMsg('error', response?.data || {});
			}
		} catch (error) {
			console.error(error);
			setNoRecords(false);
			setFeedbackTypeList([]);
			setLoader(false);
		}
	};
	const showMsg = (variant: any, data: any) => {
		const { messageList } = data;
		const keys = messageList ? Object.keys(messageList) : [];
		const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
		enqueueSnackbar(messages || `Error occurred while performing action`, {
			variant: variant || 'success',
			autoHideDuration: 3000,
		});
	};
	const deleteFeedbackTypeData = async (e: any, item: any) => {
		try {
			e.preventDefault();
			e.stopPropagation();
			setLoader(true);
			setDisableToggle(true);
			const response: any = await dispatch(deleteFeedbackType(`feedbackTypeId=${item.feedbackTypeId}`));
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				getFeedbackTypeData();
				setDisableToggle(false);
				showMsg('success', response?.data || {});
			} else {
				setLoader(false);
				setDisableToggle(false);
				showMsg('error', response?.data || {});
			}
		} catch (error) {
			console.error(error);
			setNoRecords(false);
			setFeedbackTypeList([]);
			setLoader(false);
		}
	};
	const createFeedbackType = () => {
		setCreateEditData(defaultPostData);
		setIsCreateFeedbackType(true);
	};
	return (
		<>
			<Box className='performance-development-card full-rectangular-card feedback-type-settings'>
				<Box className='pd-card-header'>
					<Box>
						<Typography variant='h4' className='font-weight-normal'>
							{t('typeAndTheirMappings')}
						</Typography>
					</Box>
					<OKRButton
						className='btn-link add-feedback-type-btn'
						icon={<AddIconSvg />}
						text={t('addFeedbackType')}
						title={t('addFeedbackType')}
						handleClick={(e) => createFeedbackType()}
					/>
				</Box>
				<Box className='feedback-types-area'>
					<Box className='okr-list-panel-head'>
						<List component='ul'>
							<ListItem className='feedback-types-col1'>
								<Typography variant='body2' className='sort-title'>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('feedbackTypeName')}</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='feedback-types-col2'>
								<Typography variant='body2' className='sort-title'>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('createdBy')}</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='feedback-types-col3'>
								<Typography variant='body2' className='sort-title'>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('statusLabel')}</span>
									</span>
								</Typography>
							</ListItem>
						</List>
					</Box>
					{isCreateFeedbackType && (
						<Box className='feedback-types-listing-content'>
							<Accordion expanded={true}>
								<AccordionSummary expandIcon={``} aria-controls='panel1bh-content' id='panel1bh-header'>
									<List component='ul'>
										<ListItem className={`feedback-types-col1 feedback-types-edit-col`}>
											<TextField
												className='feedback-types-text-field'
												placeholder={t('addFeedbackType')}
												fullWidth
												defaultValue={createEditData.name}
												inputProps={{ maxLength: Enums.MAX_LENGTH_FEEDBACK_NAME, 'aria-label': 'feedback-type' }}
												onChange={(e: any) => {
													setCreateEditData({ ...createEditData, name: e.target.value });
												}}
											/>
										</ListItem>
										<ListItem className='feedback-types-col2'>
											<Box className='feedback-types-chip'>
												<Chip label={createEditData.isDefault ? t('defaultLabel') : t('Created by admin')} />
											</Box>
										</ListItem>
										<ListItem className='feedback-types-col3'>
											<Box className='status-switch'>
												<FormControlLabel
													control={
														<Switch
															name='feedbackTypeStatus'
															onChange={(e: any) => {
																setCreateEditData({ ...createEditData, isEnabled: e.target.checked });
															}}
															checked={createEditData.isEnabled}
														/>
													}
													label={''}
												/>
											</Box>
										</ListItem>
									</List>
									<Box className='pd-setting-card-actions'>
										<Box className='pd-setting-card-actions-left'></Box>
										<Box className='pd-setting-card-actions-right'>
											<OKRButton
												handleClick={(e) => cancelCreateFeedbackType(e, false)}
												className='btn-link'
												text={t('cancelBtn')}
											/>
											<OKRButton
												handleClick={(e) => cancelCreateFeedbackType(e, true)}
												className='btn-primary'
												text={t('addBtn')}
											/>
										</Box>
									</Box>
								</AccordionSummary>
								{/*<AccordionDetails>
									<FeedbackCategorySettings />
					</AccordionDetails>*/}
							</Accordion>
						</Box>
					)}
					{noRecords
						? 'No Records'
						: feedbackTypeList &&
						  feedbackTypeList.map((item: any, index: number) => (
								<Box className='feedback-types-listing-content'>
									<Accordion
										expanded={expanded === `panel${index + '_' + item.feedbackTypeId}`}
										onChange={(event: any, expanded: boolean) =>
											handleChange(event, expanded, `panel${index + '_' + item.feedbackTypeId}`, item)
										}
									>
										<AccordionSummary
											expandIcon={<RightArrowIcon />}
											aria-controls='panel1bh-content'
											id='panel1bh-header'
										>
											<List component='ul'>
												<ListItem
													className={`feedback-types-col1 ${
														isEditFeedbackType && isEditFeedbackType.feedbackTypeId === item.feedbackTypeId
															? 'feedback-types-edit-col'
															: ''
													}`}
												>
													{isEditFeedbackType && isEditFeedbackType.feedbackTypeId === item.feedbackTypeId ? (
														<>
															{isEditFeedbackType.name}
															<TextField
																className='feedback-types-text-field'
																placeholder={t('addFeedbackType')}
																fullWidth
																defaultValue={isEditFeedbackType.name}
																inputProps={{
																	maxLength: Enums.MAX_LENGTH_FEEDBACK_NAME,
																	'aria-label': 'feedback-type',
																}}
																onChange={(e: any) => {
																	setIsEditFeedbackType({ ...isEditFeedbackType, name: e.target.value });
																}}
															/>
															<Box className='edit-feedback-types-actions'>
																<OKRButton
																	handleClick={(e) => cancelEditFeedbackType(e, false)}
																	className='feedback-types-cancel-btn'
																	icon={<CancelIcon />}
																/>
																<OKRButton
																	handleClick={(e) => cancelEditFeedbackType(e, true)}
																	className='feedback-types-save-btn'
																	icon={<TickIcon />}
																/>
															</Box>
														</>
													) : (
														<>
															<Typography>{item.name}</Typography>
															<Box className='feedback-types-listing-actions'>
																<OKRButton
																	handleClick={(e) => editFeedbackType(e, item)}
																	icon={<EditIcon />}
																	title={t('editLabel')}
																/>
																<OKRButton
																	icon={<DeleteIcon />}
																	title={t('delete')}
																	handleClick={(e) => deleteFeedbackTypeData(e, item)}
																/>
																<PopperMenu
																	popperClassName={'popper-menu feedback-type-menu'}
																	anchorEl={anchorEl}
																	handleClose={handleFeedbackMenuClose}
																	includeKebabMenu={true}
																	menuClicked={popperMenuClicked}
																	setPopperMenuClicked={setPopperMenuClicked}
																	btnId={`type-more-btn`}
																	{...props}
																	children={
																		<>
																			<ListItem
																				onClick={(e) => {
																					handleFeedbackCategoryDrawerOpen(e, item);
																				}}
																			>
																				<ListItemAvatar>
																					<AddIconSvg />
																				</ListItemAvatar>
																				<ListItemText primary={t('addCategory')} />
																			</ListItem>
																		</>
																	}
																/>
															</Box>
														</>
													)}
												</ListItem>
												<ListItem className='feedback-types-col2'>
													<Box className='feedback-types-chip'>
														<Chip label={item.isDefault ? t('defaultLabel') : t('createdByAdmin')} />
													</Box>
												</ListItem>
												<ListItem className='feedback-types-col3'>
													<Box className='status-switch'>
														<FormControlLabel
															control={<Switch name='feedbackTypeStatus' />}
															label={''}
															disabled={disableToggle}
															checked={item.isEnabled}
															onChange={(e: any) => {
																enableFeedbackType(e, item, e.target.checked);
															}}
														/>
													</Box>
												</ListItem>
											</List>
										</AccordionSummary>
										<AccordionDetails>
											<FeedbackCategorySettings feedbackCategoryData={feedbackTypeMappingData[item.feedbackTypeId]} />
										</AccordionDetails>
									</Accordion>
								</Box>
						  ))}
				</Box>
				{addFeedbackCategoryDrawer.open ? (
					<CreateFeedbackcategory
						{...props}
						addFeedbackCategoryDrawer={addFeedbackCategoryDrawer}
						handleAdminFeedbackDrawerClose={handleFeedbackCategoryDrawerClose}
					/>
				) : (
					<></>
				)}
			</Box>
		</>
	);
};
