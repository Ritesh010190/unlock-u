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
import { getFeedbackCategoryData, getFeedbackType } from '../../../../../action/adminPerformanceDevelopment';
import { Enums } from '../../../../../config/enums';

export const FeedbackTypesSettings: React.FC<any> = (props: any) => {
	const { isCreateFeedbackType, createFeedbackType, cancelCreateFeedbackType, loader, setLoader } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [expanded, setExpanded] = useState<any>([1]);
	const [feedbackTypeList, setFeedbackTypeList] = useState<any>(null);
	const [noRecords, setNoRecords] = useState<any>(false);
	const [isEditFeedbackType, setIsEditFeedbackType] = useState<any>(null);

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
		//event.stopPropagation();
		setExpanded(isExpanded ? panel : false);
		if (isExpanded) {
			getFeedbackTypeCategoryData(item.feedbackTypeId);
		}
	};

	const editFeedbackType = (e: any, item: any) => {
		e.preventDefault();
		e.stopPropagation();
		setIsEditFeedbackType(item);
	};
	const cancelEditFeedbackType = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		setIsEditFeedbackType(null);
	};
	const getFeedbackTypeCategoryData = async (feedbackTypeId: number) => {
		try {
			setLoader(true);
			let requestParams: any = `feedbackTypeId=${feedbackTypeId}`;
			const response: any = await dispatch(getFeedbackCategoryData(requestParams));
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				let feedbackCatData = response?.data.entityList;
				console.log(response);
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
	//feedcatdateAll{1: [],2:[],........., 160:[]}
	//feedcatdateAll[isTemplateExpression.feedbackTypeId]
	return (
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
					handleClick={(e) => createFeedbackType(e)}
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
										<TextField className='feedback-types-text-field' placeholder={t('addFeedbackType')} fullWidth />
									</ListItem>
									<ListItem className='feedback-types-col2'>
										<Box className='feedback-types-chip'>
											<Chip label={t('defaultLabel')} />
										</Box>
									</ListItem>
									<ListItem className='feedback-types-col3'>
										<Box className='status-switch'>
											<FormControlLabel control={<Switch name='feedbackTypeStatus' />} label={''} />
										</Box>
									</ListItem>
								</List>
								<Box className='pd-setting-card-actions'>
									<Box className='pd-setting-card-actions-left'></Box>
									<Box className='pd-setting-card-actions-right'>
										<OKRButton
											handleClick={(e) => cancelCreateFeedbackType(e)}
											className='btn-link'
											text={t('cancelBtn')}
										/>
										<OKRButton
											handleClick={(e) => cancelCreateFeedbackType(e)}
											className='btn-primary'
											text={t('addBtn')}
										/>
									</Box>
								</Box>
							</AccordionSummary>
							<AccordionDetails>
								<FeedbackCategorySettings />
							</AccordionDetails>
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
														<TextField
															className='feedback-types-text-field'
															placeholder={t('addFeedbackType')}
															fullWidth
														/>
														<Box className='edit-feedback-types-actions'>
															<OKRButton
																handleClick={(e) => cancelEditFeedbackType(e)}
																className='feedback-types-cancel-btn'
																icon={<CancelIcon />}
															/>
															<OKRButton
																handleClick={(e) => cancelEditFeedbackType(e)}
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
															<OKRButton icon={<DeleteIcon />} title={t('delete')} />
														</Box>
													</>
												)}
											</ListItem>
											<ListItem className='feedback-types-col2'>
												<Box className='feedback-types-chip'>
													<Chip label={t('defaultLabel')} />
												</Box>
											</ListItem>
											<ListItem className='feedback-types-col3'>
												<Box className='status-switch'>
													<FormControlLabel control={<Switch name='feedbackTypeStatus' />} label={''} />
												</Box>
											</ListItem>
										</List>
									</AccordionSummary>
									<AccordionDetails>
										<FeedbackCategorySettings />
									</AccordionDetails>
								</Accordion>
							</Box>
					  ))}
			</Box>
		</Box>
	);
};
