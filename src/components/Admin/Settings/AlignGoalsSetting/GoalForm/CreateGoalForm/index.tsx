import React, { Fragment, useEffect, useState } from 'react';
import {
	Box,
	Collapse,
	FormControlLabel,
	FormLabel,
	Link,
	Switch,
	TextField,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../../config/svg/GlobalSvg';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkr.scss';
import {
	AddIconSvg,
	DeleteIcon,
	RightArrowIcon,
	TickIcon,
	WeightageIcon,
} from '../../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../../Common/OKRButton';
import { CancelIcon } from '../../../../../../config/svg/Action';
import { CreateGoalSettings } from './CreateGoalSettings';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import { DragIndicator } from '../../../../../../config/svg/CommonSvg';
import { ErrorIcon } from '../../../../../../config/svg/formElementIcons';
import { CreateGoalSettingsWrapper } from './CreateGoalSettingsWrapper';

export const CreateGoalForm: React.FC<any> = (props: any) => {
	const { setGoalFormOpen, setTabSelected, refObject } = props;

	const { t } = useTranslation();
	const [isFormEdited, setIsFormEdited] = useState<boolean>(false);
	const defaultGoalFormData: any = {
		name: '',
		isCategoryWeightage: true,
		isQuestionWeightage: true,
		status: 0,
		performanceGoalFormCategoryRequest: [
			{
				name: '',
				description: '',
				weightage: 0,
				sequence: 1,
				performanceGoalFormDetailRequest: [
					{
						name: '',
						weightage: 0,
						questionType: 0,
						isMandatory: true,
						sequence: 1,
					},
				],
			},
		],
	};
	const [goalFormData, setGoalFormData] = useState<any>(defaultGoalFormData);

	const handleBackButtonOnClick = () => {
		setGoalFormOpen(false);
		setTabSelected(1);
	};

	const handleAddNewCategory = (event: any, category: any, catIndex: number) => {
		try {
			const catObjectToInsert = {
				name: '',
				description: '',
				weightage: 0,
				sequence: 0,
				performanceGoalFormDetailRequest: [
					{
						name: '',
						weightage: 0,
						questionType: 0,
						isMandatory: true,
						sequence: 0,
					},
				],
			};
			const goalFormDataCopy = { ...goalFormData };
			const { performanceGoalFormCategoryRequest } = goalFormDataCopy || {};
			let performanceGoalFormCategoryRequestCopy: any[] = [];
			if (performanceGoalFormCategoryRequest && performanceGoalFormCategoryRequest?.length) {
				performanceGoalFormCategoryRequestCopy = [...performanceGoalFormCategoryRequest];
				performanceGoalFormCategoryRequestCopy.splice(catIndex + 1, 0, catObjectToInsert);
				performanceGoalFormCategoryRequestCopy = performanceGoalFormCategoryRequestCopy?.map(
					(item: any, indexVal: number) => {
						item.sequence = indexVal + 1;
						return item;
					}
				);
			}
			setGoalFormData({
				...goalFormData,
				performanceGoalFormCategoryRequest: [...performanceGoalFormCategoryRequestCopy],
			});
			setIsFormEdited(true);
		} catch (error) {
			// setIsAssessmentFormEdited(true);
			console.error(error);
		}
	};

	const handleAddNewGoal = (event: any, category: any, catIndex: number) => {
		try {
			const updatedAssessmentFormDetails = { ...goalFormData };
			const { performanceGoalFormCategoryRequest } = updatedAssessmentFormDetails || {};
			let currentCatCopy: any = { ...performanceGoalFormCategoryRequest[catIndex] };
			currentCatCopy.performanceGoalFormDetailRequest?.push({
				name: '',
				weightage: 0,
				questionType: 0,
				isMandatory: true,
				sequence: currentCatCopy && currentCatCopy.sequence ? currentCatCopy?.sequence + 1 : 1,
			});
			let copyPerformanceGoalFormCategoryRequest = [...performanceGoalFormCategoryRequest];
			copyPerformanceGoalFormCategoryRequest[catIndex] = currentCatCopy;
			if (copyPerformanceGoalFormCategoryRequest && copyPerformanceGoalFormCategoryRequest?.length) {
				setGoalFormData({
					...goalFormData,
					performanceGoalFormCategoryRequest: [...copyPerformanceGoalFormCategoryRequest],
				});
			}
			setIsFormEdited(true);
		} catch (error) {
			// setIsAssessmentFormEdited(true);
			console.error(error);
		}
	};
	const getItemStyle = (isDragging: any, draggableStyle: any) => ({
		// styles we need to apply on draggable
		...draggableStyle,
		...(isDragging && {
			background: 'rgb(235,235,235)',
		}),
	});
	const reorder = (list: any, startIndex: number, endIndex: number) => {
		try {
			const result = Array.from(list);
			const [removed] = result.splice(startIndex, 1);
			result.splice(endIndex, 0, removed);
			return result;
		} catch (e) {
			console.error(e);
			return [];
		}
	};
	const onDragEndCategory = (result: any, sectionList: any[]) => {
		try {
			if (!result.destination) {
				return;
			} else if (result.source?.index === result.destination?.index) {
				return;
			}

			const items = reorder(sectionList, result.source.index, result.destination.index);
			const data = items.map((ele: any, indexVal: number) => {
				ele.sequence = indexVal + 1;
				return ele;
			});

			const updatedAssessmentFormDetails = { ...goalFormData };
			const { performanceGoalFormCategoryRequest } = updatedAssessmentFormDetails || {};
			let copyPerformanceGoalFormCategoryRequest = data && data?.length ? data : performanceGoalFormCategoryRequest;
			setGoalFormData({
				...goalFormData,
				performanceGoalFormCategoryRequest: [...copyPerformanceGoalFormCategoryRequest],
			});
			setIsFormEdited(true);
		} catch (e) {
			console.error(e);
		}
	};

	const handleEditCategoryName = (event: any, section: any, indexVal: number) => {
		event.preventDefault();
		event.stopPropagation();
		const updatedAssessmentFormDetails = { ...goalFormData };
		updatedAssessmentFormDetails.performanceGoalFormCategoryRequest[indexVal].isCategoryEditable = true;
		setGoalFormData({ ...updatedAssessmentFormDetails });
		setIsFormEdited(true);
	};

	const handleFormCategoryNameChange = (event: any, category: any) => {
		event.preventDefault();
		event.stopPropagation();
		const { value } = event?.target || {};
		updateFormCategory(category, 'name', value, 'category');
		// setOpen(true);
	};

	const updateFormCategory = (category: any, key: string, value: any, updateType: any) => {
		try {
			const { performanceGoalFormCategoryRequest } = goalFormData;
			let copyPerformanceGoalFormCategoryRequest =
				performanceGoalFormCategoryRequest && performanceGoalFormCategoryRequest?.length
					? [...performanceGoalFormCategoryRequest]
					: [];
			if (updateType === 'category') {
				copyPerformanceGoalFormCategoryRequest = copyPerformanceGoalFormCategoryRequest.map((rec: any) => {
					if (rec?.sequence === category?.sequence) {
						if (key === 'name') {
							rec.name = value;
							rec.isCategoryNameError = false;
							rec.categoryNameErrorMessage = '';
						}
						if (key === 'description') {
							rec.description = value;
							rec.isCategoryDescriptionError = false;
							rec.categoryNameErrorMessage = '';
						}

						if (key === 'weightage') {
							rec.weightage = value;
							rec.isWeightageDescriptionError = false;
							rec.weightageNameErrorMessage = '';
						}
						rec.isExpand = true;
					}
					return rec;
				});
			}
			setGoalFormData({
				...goalFormData,
				performanceGoalFormCategoryRequest: [...copyPerformanceGoalFormCategoryRequest],
			});
			setIsFormEdited(true);
		} catch (error) {
			// setIsAssessmentFormEdited(true);
			console.error(error);
		}
	};

	const onDragEnd = (result: any, goalsList: any, categoryIndex: number) => {
		try {
			if (!result.destination) {
				return;
			} else if (result.source?.index === result.destination?.index) {
				return;
			}

			const items = reorder(goalsList, result.source.index, result.destination.index);
			const data = items.map((ele: any, indexVal: number) => {
				ele.sequence = indexVal + 1;
				return ele;
			});

			const updatedAssessmentFormDetails = { ...goalFormData };
			const { performanceGoalFormCategoryRequest } = updatedAssessmentFormDetails || {};
			let copyPerformanceGoalFormCategoryRequest =
				performanceGoalFormCategoryRequest && performanceGoalFormCategoryRequest?.length
					? [...performanceGoalFormCategoryRequest]
					: [];
			copyPerformanceGoalFormCategoryRequest = copyPerformanceGoalFormCategoryRequest?.map(
				(item: any, indexVal: number) => {
					if (indexVal === categoryIndex) {
						item.ratingFormDetailRequest = data && data?.length ? data : item.ratingFormDetailRequest;
					}

					return item;
				}
			);
			setGoalFormData({
				...goalFormData,
				performanceGoalFormCategoryRequest: [...copyPerformanceGoalFormCategoryRequest],
			});
			setIsFormEdited(true);
		} catch (e) {
			console.error(e);
		}
	};

	const handleSectionClick = (e: any, catIndex: number, catId: any) => {
		e.preventDefault();
		e.stopPropagation();
		let element = document.getElementById(catId);
		let currentTop = 0;
		if (element) {
			currentTop = element.getBoundingClientRect().top;
		}
		const updatedGoalFormData = { ...goalFormData };
		const expandDetails = updatedGoalFormData.performanceGoalFormCategoryRequest[catIndex].isExpand;
		updatedGoalFormData.performanceGoalFormCategoryRequest[catIndex].isExpand =
			!updatedGoalFormData.performanceGoalFormCategoryRequest[catIndex].isExpand;
		setGoalFormData({ ...updatedGoalFormData });
		if (!expandDetails) {
			setTimeout(() => {
				if (element) {
					const newTop = element.getBoundingClientRect().top;
					const scrollDifference = newTop - currentTop;

					window.scrollBy(0, scrollDifference);
				}
			}, 400);
		}
		//setOpen(!open);
	};
	return (
		<>
			<Box className='create-goal-form'>
				<Box className='admin-tabpanel-inner'>
					<Box className='admin-tabpanel-head'>
						<Box className='back-to-main' onClick={handleBackButtonOnClick}>
							<Typography variant='body2'>
								<Link id='back-btn'>
									<BackArrow /> {t('back')}
								</Link>
							</Typography>
						</Box>
						<Typography variant='h2'>{t('goalFormCreation')}</Typography>
					</Box>
				</Box>
				<Box className='full-rectangular-card create-goal-form-card'>
					<Box className='add-goal-form-wrapper'>
						<Box className='add-goal-form-field-edit'>
							<Typography variant='h4'>Bench Sales</Typography>
						</Box>
						<Box className='helperText-bottom add-goal-form-field'>
							<TextField className='add-goal-field' placeholder={t('addGoalFormName')} fullWidth />
							<Box className='add-goal-form-actions'>
								<OKRButton className='add-goal-cancel-btn' icon={<CancelIcon />} />
								<OKRButton className='add-goal-save-btn' icon={<TickIcon />} />
							</Box>
						</Box>
					</Box>
					<Box className='weightage-toggle-wrapper'>
						<Box className='weightage-switch'>
							<FormControlLabel
								control={<Switch name='categoryWeightage' checked={false} />}
								label={t('categoryWeightage')}
								labelPlacement='end'
								className='toggle-label'
							/>
						</Box>
						<Box className='weightage-switch'>
							<FormControlLabel
								control={<Switch name='goalWeightage' checked={false} />}
								label={t('goalWeightage')}
								labelPlacement='end'
								className='toggle-label'
							/>
						</Box>
					</Box>
				</Box>
				{goalFormData &&
				goalFormData?.performanceGoalFormCategoryRequest &&
				goalFormData?.performanceGoalFormCategoryRequest?.length ? (
					<Fragment>
						<DragDropContext
							onDragEnd={(result: any) => onDragEndCategory(result, goalFormData?.performanceGoalFormCategoryRequest)}
						>
							<Droppable droppableId='list'>
								{(provided: any) => (
									<div ref={provided.innerRef} className='' {...provided.droppableProps}>
										{goalFormData.performanceGoalFormCategoryRequest.map((catItem: any, catIndex: number) => (
											<Draggable
												key={`draggable_${catItem.sequence}_index_${catIndex}_section_`}
												draggableId={`draggable_${catItem.sequence}_questionIndex_`}
												index={catIndex}
												isDragDisabled={false}
											>
												{(provided: any, snapshot: any) => (
													<Fragment>
														<Box
															ref={provided.innerRef}
															{...provided.draggableProps}
															{...provided.dragHandleProps}
															style={getItemStyle(snapshot.isDragging, provided.draggableProps?.style)}
															className='assessment-section-list-row'
															id={`form_section_item_index_${catIndex}`}
														>
															<Tooltip arrow title={t('dragDropLabel')}>
																<span className='drag-icon'>
																	<DragIndicator />
																</span>
															</Tooltip>
															<Box
																className={`full-rectangular-card create-cat-goal-list-row ${
																	catItem.isExpand ? 'expand-row' : ''
																}`}
															>
																<Box className='create-category-head'>
																	<Box
																		className={`rotating-arrow`}
																		onClick={(e: any) =>
																			handleSectionClick(e, catIndex, `form_section_item_index_${catIndex}`)
																		}
																	>
																		<RightArrowIcon />
																	</Box>
																	<Box className='create-category-title'>
																		<Typography variant='subtitle2' className='section-count input-label-pad'>
																			{`${t('categoryLabel')} ${catItem.sequence} of ${
																				goalFormData.performanceGoalFormCategoryRequest?.length
																			}`}
																		</Typography>
																		{0 && catItem?.isEditable ? (
																			<Box className='section-title-wrap'>
																				<Box
																					className='title-read-mode'
																					onClick={(e: any) => handleEditCategoryName(e, catItem, catIndex)}
																				>
																					<Typography>{catItem?.name || ''}</Typography>
																				</Box>
																				{/* <OKRButton icon={<DeleteIcon />} className={'editIcon'} title={t('delete')} /> */}
																			</Box>
																		) : (
																			<></>
																		)}
																		{1 || catItem?.isEditable ? (
																			<Box className='section-title-wrap'>
																				<Box className='title-edit-mode'>
																					<TextField
																						id='section-title'
																						className='error-top-pos'
																						maxRows={3}
																						multiline
																						placeholder={t('addCategoryName')}
																						name={t('addCategoryName')}
																						InputLabelProps={{
																							shrink: true,
																						}}
																						InputProps={{
																							'aria-label': t('addCategoryName'),
																							disableUnderline: true,
																						}}
																						value={catItem?.name || ''}
																						error={catItem?.isCategoryNameError || false}
																						helperText={
																							catItem?.isCategoryNameError && catItem?.categoryNameErrorMessage ? (
																								<>
																									<ErrorIcon /> {catItem?.categoryNameErrorMessage || ''}
																								</>
																							) : null
																						}
																						onClick={(event: any) => {
																							event.preventDefault();
																							event.stopPropagation();
																						}}
																						onChange={(e: any) => handleFormCategoryNameChange(e, catItem)}
																						inputProps={{ maxLength: 50 }}
																					/>
																				</Box>
																			</Box>
																		) : (
																			<></>
																		)}
																	</Box>
																	<Box className='weightage-wrapper'>
																		<Box className='weightage-field'>
																			<TextField
																				fullWidth
																				className='helperText-bottom'
																				placeholder={t('enterWeightage')}
																				label={
																					<>
																						<WeightageIcon /> <Typography>{t('weightageLabel')}</Typography>
																					</>
																				}
																				name={t('weightageLabel')}
																				InputLabelProps={{
																					shrink: true,
																				}}
																				inputProps={{
																					maxLength: 3,
																				}}
																				InputProps={{
																					'aria-label': t('weightageLabel'),
																					disableUnderline: true,
																				}}
																				value={catItem.weightage}
																				onChange={(e: any) => {
																					updateFormCategory(catItem, 'weightage', e?.target?.value || 0, 'category');
																				}}
																			/>
																		</Box>
																		<OKRButton icon={<DeleteIcon />} className='editIcon' title={t('delete')} />
																	</Box>
																</Box>
																<Collapse className='create-goal-content' in={catItem.isExpand} timeout='auto'>
																	<Box className='create-goal-content-inner'>
																		<CreateGoalSettingsWrapper
																			goalFormList={catItem.performanceGoalFormDetailRequest}
																			category={catItem}
																			indexVal={catIndex}
																			onDragEnd={onDragEnd}
																			getItemStyle={getItemStyle}
																			goalFormData={goalFormData}
																			setGoalFormData={setGoalFormData}
																		/>
																	</Box>
																	<Box className='section-actions'>
																		<OKRButton
																			className='btn-add-key'
																			icon={<AddIconSvg />}
																			text={t('addGoalLabel')}
																			id={'add-goal-btn'}
																			handleClick={(e: any) => handleAddNewGoal(e, catItem, catIndex)}
																		/>

																		<OKRButton
																			className='btn-text'
																			text={t('addCategoryLabel')}
																			id={'add-category-btn'}
																			handleClick={(e: any) => handleAddNewCategory(e, catItem, catIndex)}
																		/>
																	</Box>
																</Collapse>
															</Box>
														</Box>
													</Fragment>
												)}
											</Draggable>
										))}
									</div>
								)}
							</Droppable>
						</DragDropContext>
					</Fragment>
				) : (
					<></>
				)}
				<Box className='create-goal-form-actions'>
					<OKRButton className='btn-link' id='save-as-draft' text={t('saveAsDraft')} />
					<OKRButton className='btn-primary' id='save-btn' text={t('saveBtn')} />
				</Box>
			</Box>
		</>
	);
};
