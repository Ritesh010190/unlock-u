import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
	Box,
	Chip,
	List,
	ListItem,
	Typography,
	TablePagination,
	Tooltip,
	TextField,
	InputAdornment,
} from '@material-ui/core';
import { OKRButton } from '../../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { DeleteIcon, EditIcon, FormIcon, SearchIcon } from '../../../../config/svg/CommonSvg';
import { CloneIcon, CrossIcon, SortingIcon } from '../../../../config/svg/CommonSvgIcon';
import '../../../../styles/pages/admin/settings/perfomanceReviewListing.scss';
import {
	addPerformanceCycle,
	deletePerformanceCycle,
	getPerformanceCycleList,
	performanceCycleExcludeEmployeeList,
	performanceCycleLinkedForm,
	publishPerformanceCycle,
	ratingFormCreate,
	ratingFormUpdate,
	updateCompetencyRatingSettingTabValue,
	updatePerformanceCycle,
} from '../../../../action/adminSettings';
import { Enums } from '../../../../config/enums';
import { checkSupportPermissionType, getFullName, getMonthDateYear } from '../../../../config/utils';
import { MainDrawer } from '../../CommonComponent/MainDrawer';
import { AddPerformanceReview } from './AddPerformanceReview';
import { AssessmentFormsDrawer } from './AssessmentFormsDrawer';
import { NoRecord } from '../../CommonComponent/NoRecord';
import { useSnackbar } from 'notistack';
import { AssessmentPreviewDialog } from './AssessmentManageForm';
import { Visibility } from '../../../../config/svg/ProfileSvg';
import AlertDialog from '../../../Common/Dialog';
import LinearLoader from '../../../Common/Loader';
import { supportModulePerform } from '../../AdminConstant';
import { DialogComponent } from '../../CommonComponent/DialogComponent';

export const PerformanceReview: React.FC<any> = (props: any) => {
	const {
		openAssessmentForm,
		setOpenAssessmentForm,
		settingDropdownSelected,
		handleAddPerformanceReviewBtnClick,
		setAssessmentTabSelected,
		assessmentTabSelected,
		performanceReviewFormType,
		setPerformanceReviewFormType,
	} = props;

	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { enqueueSnackbar } = useSnackbar();
	const { competencyRatingSettingTabValue } = useSelector((state: any) => state?.adminSettingReducer);
	const maxLen = 12;
	const staticAssessMentFormData = {
		questionsType: 1,
	};
	const staticErrorObject = {
		error: '',
		helperText: '',
		type: '',
	};
	const staticEvaluationQuesData = [
		{
			listIndex: 1,
			questionsName: '',
			questionsType: 1,
		},
	];
	const staticFeedbackQuesData = [
		{
			listIndex: 1,
			questionsName: '',
			questionsType: 2,
		},
	];

	const [totalUser, setTotalUser] = useState(0);
	const [loader, setLoader] = useState<any>(false);
	const [pageIndex, setPageIndex] = useState<any>(0);
	const [performanceReviewList, setPerformanceReviewList] = useState<any>(null);
	const [pageSize, setPageSize] = useState<any>(Enums.TEN);
	const [sortOrder, setSortOrder] = useState<string>('asc');
	const [sortingColumn, setSortingColumn] = useState<string>('');
	const [searchTextArray, setSearchTextArray] = useState<string>('');
	const [ratingFormLoader, setRatingFormLoader] = useState<any>(false);
	const [assessmentFormData, setAssessmentFormData] = useState<any>(staticAssessMentFormData);
	const [assessmentFormNameError, setAssessmentFormNameError] = useState<any>(staticErrorObject);
	const [assessmentEvaluationQuesError, setAssessmentEvaluationQuesError] = useState<any>(staticErrorObject);
	const [assessmentFeedbackQuesError, setAssessmentFeedbackQuesError] = useState<any>(staticErrorObject);
	const [evaluationQuestion, setEvaluationQuestion] = useState<any>(staticEvaluationQuesData);
	const [feedbackQuestion, setFeedbackQuestion] = useState<any>(staticFeedbackQuesData);
	const [selectedRatingForm, setSelectedRatingForm] = useState<any>(null);
	const [assessmentPreview, setAssessmentPreview] = useState<any>({ open: false, details: null });
	const [selectedTemplateDetails, setSelectedTemplateDetails] = useState<any>([]);
	const [selectedCoreValueTemplateDetails, setSelectedCoreValueTemplateDetails] = useState<any>([]);
	const [modalProps, setModalProps] = useState<any>({ open: false, message: '', details: '' });
	const [editableDetails, setEditableDetails] = useState<any>(null);
	const [searchValue, setSearchValue] = useState<string>('');

	useEffect(() => {
		// console.log(performanceReviewFormType);
		if (!settingDropdownSelected) {
			setSelectedTemplateDetails([]);
			setSelectedCoreValueTemplateDetails([]);
		}
	}, [settingDropdownSelected]);
	useEffect(() => {
		if (assessmentTabSelected?.activeTab === 1) {
			const { editDetails, cloneDetails } = assessmentTabSelected;
			setAssessmentFormNameError(staticErrorObject);
			setAssessmentEvaluationQuesError(staticErrorObject);
			setAssessmentFeedbackQuesError(staticErrorObject);
			if (editDetails || cloneDetails) {
				const { name, formQuestionListRequest } = editDetails || cloneDetails || {};
				const evaluationList: any = [];
				const feedbackList: any = [];
				setAssessmentFormData({ ...assessmentFormData, formName: name || '', questionsType: 1 });
				formQuestionListRequest &&
					formQuestionListRequest.length > 0 &&
					formQuestionListRequest.forEach((record: any, index: number) => {
						if (record?.questionsType === 1) {
							evaluationList.push({ ...record, listIndex: index + 1 });
						}
						if (record?.questionsType === 2) {
							feedbackList.push({ ...record, listIndex: index + 1 });
						}
					});
				evaluationList && evaluationList.length > 0
					? setEvaluationQuestion([...evaluationList])
					: setEvaluationQuestion(staticEvaluationQuesData);
				feedbackList && feedbackList.length > 0
					? setFeedbackQuestion([...feedbackList])
					: setFeedbackQuestion(staticFeedbackQuesData);
			} else {
				setAssessmentFormData({ ...assessmentFormData, formName: '', questionsType: 1 });
				setEvaluationQuestion(staticEvaluationQuesData);
				setFeedbackQuestion(staticFeedbackQuesData);
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [assessmentTabSelected]);

	useEffect(() => {
		if (checkSupportPermissionType(supportModulePerform)) {
			setLoader(true);
			setPageIndex(1);
			getPerformanceReviewList({
				pageIndex: 1,
				sortingText: sortingColumn,
				order: sortOrder,
				finder: searchTextArray,
				pageSize: pageSize,
			});
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const handleClickPerformReview = () => {
		setLoader(true);
		setPageIndex(1);
		getPerformanceReviewList({
			pageIndex: 1,
			sortingText: sortingColumn,
			order: sortOrder,
			finder: searchTextArray,
			pageSize: pageSize,
		});
	};

	const getPerformanceReviewList = async (requestPayload: any) => {
		try {
			const response: any = await dispatch(getPerformanceCycleList(requestPayload));
			if (response) {
				!performanceReviewList && setPerformanceReviewList({ records: [], paggingInfo: {} });
				if (response && response.data && response.data.status === 200) {
					const { entity } = response.data;
					if (entity) {
						const { records } = entity || {};
						if (records && records.length) {
							const updatedData = { records: records };
							setPerformanceReviewList(updatedData);
							setTotalUser(entity && entity.totalRecords);
						} else {
							setPerformanceReviewList({ records: [] });
						}
					} else {
						setPerformanceReviewList({ records: [] });
					}
					setLoader(false);
					// if (totalPages > 1 && totalPages > pageIndex) {
					// 	setShowLoadMore(true);
					// } else {
					// 	setShowLoadMore(false);
					// }
				} else {
					setLoader(false);
					setPerformanceReviewList({ records: [] });
				}
			}
		} catch (e) {
			setLoader(false);
			console.error(e);
		}
	};

	const sortUserList = (e: any, column: any) => {
		let newSortOrder = 'desc';
		if (column === sortingColumn) {
			setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
			newSortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
		} else {
			setSortOrder('desc');
		}
		setLoader(true);
		getPerformanceReviewList({
			pageIndex: 1,
			sortingText: column,
			order: newSortOrder,
			finder: searchTextArray,
			pageSize: pageSize,
		});
		setSortingColumn(column);
	};
	const handleChange = (e: any) => {
		setSearchValue(e.target.value);
	};
	const searchClicked = (e: any) => {
		if (e.key === 'Enter') {
			if (e.target.value && e.target.value.trim() !== '') {
				handleSearch(e.target.value);
			}
			setSearchValue('');
		}
	};
	const handleSearch = (value: any) => {
		setPageIndex(1);
		setSearchTextArray(value);
		setLoader(true);
		getPerformanceReviewList({
			pageIndex: 1,
			sortingText: '',
			order: '',
			finder: value,
			pageSize: pageSize,
		});
	};
	const clearSearch = () => {
		setPageIndex(1);
		setSearchTextArray('');
		setLoader(true);
		getPerformanceReviewList({
			pageIndex: 1,
			sortingText: '',
			order: '',
			finder: '',
			pageSize: pageSize,
		});
	};

	const handleChangePage = (event: any, newPage: number) => {
		newPage = newPage + 1;
		setPageIndex(newPage);
		setLoader(true);
		getPerformanceReviewList({
			pageIndex: newPage,
			sortingText: sortingColumn,
			order: sortOrder,
			finder: searchTextArray,
			pageSize: pageSize,
		});
	};

	const handleChangeRowsPerPage = async (event: any) => {
		const pSize = event.target.value;
		setPageSize(pSize);
		setPageIndex(1);
		setLoader(true);
		getPerformanceReviewList({
			pageIndex: 1,
			sortingText: sortingColumn,
			order: sortOrder,
			finder: searchTextArray,
			pageSize: pSize,
		});
	};
	const handleManageReviewForm = (event: any) => {
		setAssessmentTabSelected({ activeTab: 0 });
		setOpenAssessmentForm({ open: true, ratingFormType: 'manage' });
	};
	const handleDrawerClose = (event: any, type: string) => {
		if (assessmentTabSelected?.activeTab === 1) {
			if (type === 'save' || type === 'draft') {
				handleSubmit(type);
			} else {
				setOpenAssessmentForm({ open: false });
			}
		} else if (openAssessmentForm?.ratingFormType === 'direct') {
			if (type === 'save') {
				const { performanceCompetencyRecord, record } = selectedRatingForm || {};
				if (performanceCompetencyRecord && performanceCompetencyRecord?.isRole) {
					const updatedSelectedTemplateDetails =
						selectedTemplateDetails && selectedTemplateDetails.length > 0
							? selectedTemplateDetails.map((item: any) => {
									if (item.performanceRoleId === performanceCompetencyRecord?.performanceRoleId) {
										item.ratingFormDetails = record;
									}
									return item;
							  })
							: selectedTemplateDetails;
					setSelectedTemplateDetails([...updatedSelectedTemplateDetails]);
				} else if (performanceCompetencyRecord && performanceCompetencyRecord?.isCore) {
					const updatedSelectedCoreValueTemplateDetails =
						selectedCoreValueTemplateDetails && selectedCoreValueTemplateDetails.length > 0
							? selectedCoreValueTemplateDetails.map((item: any) => {
									if (item.performanceRoleId === performanceCompetencyRecord?.performanceRoleId) {
										item.ratingFormDetails = record;
									}
									return item;
							  })
							: selectedCoreValueTemplateDetails;
					setSelectedCoreValueTemplateDetails([...updatedSelectedCoreValueTemplateDetails]);
				}
			}
			setOpenAssessmentForm({ open: false });
		} else {
			setOpenAssessmentForm({ open: false });
		}
	};
	const handlePerformanceReviewRoleTemplate = (e: any, record: any) => {
		const updatedSelectedTemplateDetails =
			selectedTemplateDetails && selectedTemplateDetails.length > 0
				? [...selectedTemplateDetails].filter((item: any) => item.performanceRoleId !== record.performanceRoleId)
				: [];
		let updatedSelectedTemplateDetailsN =
			selectedTemplateDetails && selectedTemplateDetails.length > 0
				? [...selectedTemplateDetails].filter((item: any) => item.performanceRoleId === record.performanceRoleId)
				: [record];
		updatedSelectedTemplateDetailsN =
			updatedSelectedTemplateDetailsN && updatedSelectedTemplateDetailsN.length > 0
				? updatedSelectedTemplateDetailsN
				: [record];
		const finalData =
			updatedSelectedTemplateDetails && updatedSelectedTemplateDetails.length > 0
				? [...updatedSelectedTemplateDetails, ...updatedSelectedTemplateDetailsN]
				: [...updatedSelectedTemplateDetails, record];
		setSelectedTemplateDetails([...finalData]);
		setOpenAssessmentForm({ open: true, ratingFormType: 'direct', record: { ...record, isRole: true } });
	};
	const handlePerformanceCoreValueTemplate = (e: any, record: any) => {
		const updatedSelectedCoreValueTemplateDetails =
			selectedCoreValueTemplateDetails && selectedCoreValueTemplateDetails.length > 0
				? selectedCoreValueTemplateDetails.filter((item: any) => item.performanceRoleId !== record.performanceRoleId)
				: [];
		let updatedSelectedCoreValueTemplateDetailsN =
			selectedCoreValueTemplateDetails && selectedCoreValueTemplateDetails.length > 0
				? selectedCoreValueTemplateDetails.filter((item: any) => item.performanceRoleId === record.performanceRoleId)
				: [record];
		updatedSelectedCoreValueTemplateDetailsN =
			updatedSelectedCoreValueTemplateDetailsN && updatedSelectedCoreValueTemplateDetailsN.length > 0
				? updatedSelectedCoreValueTemplateDetailsN
				: [record];
		const finalData =
			updatedSelectedCoreValueTemplateDetailsN && updatedSelectedCoreValueTemplateDetailsN.length > 0
				? [...updatedSelectedCoreValueTemplateDetails, ...updatedSelectedCoreValueTemplateDetailsN]
				: [...updatedSelectedCoreValueTemplateDetails, record];
		setSelectedCoreValueTemplateDetails([...finalData]);
		setOpenAssessmentForm({ open: true, ratingFormType: 'direct', record: { ...record, isCore: true } });
	};
	/** Start Assessment Form Related details */
	const handleSelectQuestionType = (type: number) => {
		setAssessmentFormData({ ...assessmentFormData, questionsType: type });
	};
	const handleAssessmentFormChange = (event: any) => {
		const { value, name } = event?.target;
		setAssessmentFormData({ ...assessmentFormData, [name]: value });
	};
	const validateEvaluationQuestion = () => {
		let count = 0;
		const updatedEvaluationQuestion =
			evaluationQuestion && evaluationQuestion.length > 0
				? evaluationQuestion.map((item: any) => {
						if (!item?.questionsName && !item?.questionsName.trim()) {
							count = count + 1;
							item.error = true;
							item.helperText = 'Question field cannot be left blank';
						} else {
							item.error = false;
							item.helperText = '';
						}
						return item;
				  })
				: evaluationQuestion;

		setEvaluationQuestion([...updatedEvaluationQuestion]);
		if (evaluationQuestion && evaluationQuestion.length === count) {
			setAssessmentEvaluationQuesError({
				error: 'Assessment Template should have atleast one rating Question',
				helperText: 'Assessment Template should have atleast one rating Question',
				type: 'evaluationQuestions',
			});
			return false;
		} else if (count !== 0) {
			return false;
		} else {
			return true;
		}
	};
	const validateFeedbackQuestion = () => {
		setAssessmentFeedbackQuesError({
			error: '',
			helperText: '',
			type: '',
		});

		return true;
	};
	const validateAssessmentForm = () => {
		if (!assessmentFormData?.formName) {
			setAssessmentFormNameError({
				error: 'Please enter Form Name',
				helperText: 'Please enter Form Name',
				type: 'formName',
			});
			return false;
		} else {
			return true;
		}
	};
	const handleSubmit = async (buttonType: string) => {
		if (validateAssessmentForm()) {
			setAssessmentFormNameError(staticErrorObject);
			if (validateEvaluationQuestion()) {
				setAssessmentEvaluationQuesError(staticErrorObject);
				if (validateFeedbackQuestion()) {
					setAssessmentFeedbackQuesError(staticErrorObject);
					setLoader(true);

					const { editDetails } = assessmentTabSelected;
					const finalQuestionsList = [...evaluationQuestion, ...feedbackQuestion];
					const updatedFinalQuestionsList = finalQuestionsList.map((rec: any) => {
						delete rec.listIndex;
						delete rec.error;
						delete rec.helperText;
						if (!editDetails && rec?.ratingFormDetailsId) {
							delete rec.ratingFormDetailsId;
						}
						rec.questionsName = rec.questionsName ? rec.questionsName.trim() : rec.questionsName;
						return rec;
					});
					const requestPayload = {
						formName: assessmentFormData?.formName,
						isPublish: buttonType === 'save' ? true : false,
						formQuestionCreateRequest: updatedFinalQuestionsList.filter((item) => item?.questionsName),
					};
					if (editDetails && editDetails?.ratingFormId) {
						const response: any = await dispatch(
							ratingFormUpdate({ ...requestPayload, ratingFormId: editDetails.ratingFormId })
						);
						createUpdateAPIResponse(response);
					} else {
						const response: any = await dispatch(ratingFormCreate(requestPayload));
						createUpdateAPIResponse(response);
					}
				}
			}
		}
	};
	const createUpdateAPIResponse = (response: any) => {
		if (response) {
			setLoader(false);
			if (response?.data && response?.data?.status === 200) {
				const { messageList } = response.data;
				const keys = Object.keys(messageList);
				const messages = keys.map((item) => messageList[item]);
				enqueueSnackbar(messages || 'Rating form created successfully', {
					variant: 'success',
					autoHideDuration: 3000,
				});

				setAssessmentTabSelected({ activeTab: 0 });
			} else {
				const { messageList } = response.data;
				const keys = Object.keys(messageList);
				const messages = keys.map((item) => messageList[item]);
				enqueueSnackbar(messages || 'Error occurred while adding assessment form', {
					variant: 'error',
					autoHideDuration: 3000,
				});
			}
		} else {
			setLoader(false);
		}
	};
	const handleSelectedManageRatingItem = (record: any, performanceCompetencyRecord: any) => {
		setSelectedRatingForm({ record: record || '', performanceCompetencyRecord: performanceCompetencyRecord || '' });
	};
	/** End Assessment Form Related details */
	const handlePreviewRatingFormClick = (e: any, details: any) => {
		e.preventDefault();
		e.stopPropagation();
		setAssessmentPreview({ open: true, details: details?.ratingFormDetails || null });
	};
	const handlePerformNoTemplateClick = (e: any, details: any) => {
		e.preventDefault();
		e.stopPropagation();
		console.log('handlePerformNoTemplateClick ===> ', details);
	};
	const handleCloseDialog = () => {
		setAssessmentPreview({ open: false, details: null });
	};
	const handlePerformanceReviewForm = async (requestPayload: any, type: string) => {
		setLoader(true);
		const updatedRequestPayload = { ...requestPayload };
		let performanceRoleLinkedFormRequest: any = [];
		if (selectedTemplateDetails && selectedTemplateDetails.length > 0 && competencyRatingSettingTabValue === 0) {
			selectedTemplateDetails.forEach((item: any) => {
				performanceRoleLinkedFormRequest.push({
					performanceRoleLinkedFormId: item?.performanceRoleLinkedFormId || 0,
					performanceRoleId: item?.performanceRoleId || 0,
					ratingFormId: item?.ratingFormDetails?.ratingFormId || 0,
					ratingFormName: item?.ratingFormDetails?.name || '',
				});
			});
		}
		if (
			selectedCoreValueTemplateDetails &&
			selectedCoreValueTemplateDetails.length > 0 &&
			competencyRatingSettingTabValue === 1
		) {
			selectedCoreValueTemplateDetails.forEach((item: any) => {
				performanceRoleLinkedFormRequest.push({
					performanceRoleLinkedFormId: item?.performanceRoleLinkedFormId || 0,
					performanceRoleId: item?.performanceRoleId || 0,
					ratingFormId: item?.ratingFormDetails?.ratingFormId || 0,
					ratingFormName: item?.ratingFormDetails?.name || '',
				});
			});
		}
		updatedRequestPayload.performanceRoleLinkedFormRequest = performanceRoleLinkedFormRequest;
		updatedRequestPayload.ratingFormType = competencyRatingSettingTabValue === 0 ? 1 : 2;
		let response: any = null;
		if (type === 'Edit') {
			if (updatedRequestPayload.status === 1) {
				response = await dispatch(updatePerformanceCycle(updatedRequestPayload));
			} else if (updatedRequestPayload.status === 2) {
				// const queryParams = `performanceCycleId=${updatedRequestPayload?.performanceCycleId || 0}`;
				// response = await dispatch(publishPerformanceCycle(updatedRequestPayload, queryParams));
				response = await dispatch(updatePerformanceCycle(updatedRequestPayload));
			}
		} else {
			response = await dispatch(addPerformanceCycle(updatedRequestPayload));
		}

		setLoader(false);
		if (response) {
			if (response?.data && response?.data?.status === 200) {
				const { messageList, isSuccess } = response.data;
				if (isSuccess) {
					const keys = Object.keys(messageList);
					const messages = keys.map((item) => messageList[item]);
					enqueueSnackbar(
						messages && messages.length > 0
							? messages
							: `Performance Review ${
									type === 'Edit' && updatedRequestPayload.status === 2
										? 'published'
										: type === 'Edit'
										? 'updated'
										: 'created'
							  } successfully`,
						{
							variant: 'success',
							autoHideDuration: 3000,
						}
					);

					/**
					 * Hide Create Performance Form and load updated list
					 */
					handleAddPerformanceReviewBtnClick({}, false);
					setLoader(true);
					setPageIndex(1);
					setPerformanceReviewFormType('Add');
					getPerformanceReviewList({
						pageIndex: 1,
						sortingText: sortingColumn,
						order: sortOrder,
						finder: searchTextArray,
						pageSize: pageSize,
					});
				} else {
					const keys = Object.keys(messageList);
					const messages = keys.map((item) => messageList[item]);
					enqueueSnackbar(messages || 'Error occurred while adding performance review', {
						variant: 'error',
						autoHideDuration: 3000,
					});
				}
			} else {
				// const { messageList } = response.data;
				// const keys = Object.keys(messageList);
				const messages = ''; //keys.map((item) => messageList[item]);
				enqueueSnackbar(messages || 'Error occurred while adding performance review', {
					variant: 'error',
					autoHideDuration: 3000,
				});
			}
		}
	};
	const handleBackButtonClick = () => {
		setPerformanceReviewFormType('Add');
		setEditableDetails(null);
		setSelectedTemplateDetails([]);
		setSelectedCoreValueTemplateDetails([]);
		handleAddPerformanceReviewBtnClick({}, false);
		handleClickPerformReview();
	};
	const handleDeletePerformanceReviewForm = (
		performanceFormDataValue: any,
		editableDetailsValue: any,
		typeValue: any
	) => {
		if ((typeValue === 'Edit' || typeValue === 'View') && editableDetailsValue) {
			setModalProps({
				open: true,
				message: t('deleteConfirmationForAlignment', {
					type: 'performance review cycle',
				}),
				details: editableDetailsValue,
			});
		}
	};
	const handlePerformanceReviewRecordAction = (e: any, record: any, type: string) => {
		e.preventDefault();
		e.stopPropagation();
		// type === View || Edit || Clone || Delete
		if (type === 'Delete') {
			setModalProps({
				open: true,
				message: t('deleteConfirmationForAlignment', {
					type: 'performance review cycle',
				}),
				details: record,
			});
		} else if (type === 'Clone') {
			const updatedRecord = { ...record, name: '', endDate: null, startDate: null, reviewDate: null };
			performanceCycleExcludeEmployeeListDetails(updatedRecord, type);
		} else if (type === 'Edit') {
			performanceCycleExcludeEmployeeListDetails(record, type);
		} else if (type === 'View') {
			performanceCycleExcludeEmployeeListDetails(record, type);
		}
	};
	const handleCloseModal = async (e: any, type: any) => {
		// e.preventDefault();
		if (type === 1) {
			callDeleteRatingFormAPI();
		} else {
			setModalProps({ open: false, message: '', details: '' });
		}
	};
	const callDeleteRatingFormAPI = async () => {
		if (modalProps.details && modalProps.details.performanceCycleId) {
			setLoader(true);
			const queryParams = `performanceCycleId=${modalProps.details.performanceCycleId}`;
			setModalProps({ open: false, message: '', details: '' });
			const response: any = await dispatch(deletePerformanceCycle(queryParams));
			if (response) {
				if (response && response?.data && response.data.status === 200) {
					const { messageList } = response.data;
					const keys = Object.keys(messageList);
					const messages = keys.map((item) => messageList[item]);
					enqueueSnackbar(messages || 'Performance review form deleted successfully', {
						variant: 'success',
						autoHideDuration: 3000,
					});

					if ((performanceReviewFormType === 'Edit' || performanceReviewFormType === 'View') && editableDetails) {
						handleAddPerformanceReviewBtnClick({}, false);
					}
					handleClickPerformReview();
				} else {
					const { messageList } = response.data;
					const keys = Object.keys(messageList);
					const messages = keys.map((item) => messageList[item]);
					enqueueSnackbar(messages || 'Error occurred while deleting performance review record', {
						variant: 'error',
						autoHideDuration: 3000,
					});
				}
				setLoader(false);
			} else {
				setLoader(false);
			}
		}
	};

	const performanceCycleExcludeEmployeeListDetails = async (cycleDetails: any, type: string) => {
		try {
			setLoader(true);
			const requestPayload = {
				performanceCycleId: cycleDetails?.performanceCycleId || 0,
				isExcludedFromCycle: true,
				pageIndex: 1,
				pageSize: 9999999,
				sortingText: '',
				order: sortOrder || 'asc',
				finder: '',
			};
			const response: any = await dispatch(performanceCycleExcludeEmployeeList(requestPayload));
			if (response) {
				if (response?.data && response?.data?.status === 200) {
					const { records } = response?.data?.entity || {}; // pageIndex, pageSize, totalPages, totalRecords

					getAllLinkedFormDetails(cycleDetails, type, records);
				} else {
					// const { messageList } = response.data;
					// const keys = Object.keys(messageList);
					// const messages = keys.map((item) => messageList[item]);
					// enqueueSnackbar(messages || 'Error occurred while fetching detail', {
					// 	variant: 'error',
					// 	autoHideDuration: 3000,
					// });
					getAllLinkedFormDetails(cycleDetails, type, []);
				}
			}
		} catch (error) {
			console.error(error);
			setLoader(false);
		}
	};

	const getAllLinkedFormDetails = async (cycleDetails: any, type: string, records: any) => {
		try {
			if (cycleDetails?.performanceRoleLinkedFormList && cycleDetails?.performanceRoleLinkedFormList?.length > 0) {
				const formIds = cycleDetails?.performanceRoleLinkedFormList.map(
					(item: any) => item.performanceRoleLinkedFormId
				);
				const requestPayload = {
					cycleStatus: 0,
					performanceRoleLinkedFormIds: formIds || [],
				};
				const response: any = await dispatch(performanceCycleLinkedForm(requestPayload));
				if (response) {
					if (response?.data && response?.data?.status === 200) {
						const { entityList } = response?.data || {};
						const linkedFormDetails: any = [];
						entityList &&
							entityList.length > 0 &&
							entityList.forEach((item: any) => {
								if (item?.performanceRoleLinkedFormId) {
									const rec =
										cycleDetails?.performanceRoleLinkedFormList &&
										cycleDetails?.performanceRoleLinkedFormList?.length > 0
											? cycleDetails?.performanceRoleLinkedFormList.find(
													(record: any) => record?.performanceRoleLinkedFormId === item?.performanceRoleLinkedFormId
											  )
											: null;
									const updatedData = {
										performanceRoleId: rec?.performanceRoleId || 0,
										performanceRoleName: rec?.performanceRoleName || '',
										employeeCount: item?.assesseesCount || 0,
										performanceRoleLinkedFormId: rec?.performanceRoleLinkedFormId || 0,
										ratingFormDetails: {
											selectedItem: true,
											isPublish: true,
											ratingFormId: rec?.ratingFormId,
											name: rec?.ratingFormName,
											formQuestionListRequest:
												item?.linkedFormDetailsResponse && item?.linkedFormDetailsResponse.length > 0
													? item?.linkedFormDetailsResponse.map((node: any) => {
															node.ratingFormDetailsId = node?.performanceRoleLinkedFormDetailsId || 0;
															delete node.performanceRoleLinkedFormDetailsId;
															return node;
													  })
													: [],
										},
									};
									linkedFormDetails.push(updatedData);
								}
							});
						updateOtherEditableDetails(cycleDetails, type, records, linkedFormDetails);
					} else {
						updateOtherEditableDetails(cycleDetails, type, records, []);
					}
				} else {
					updateOtherEditableDetails(cycleDetails, type, records, []);
				}
			} else {
				updateOtherEditableDetails(cycleDetails, type, records, []);
			}
		} catch (error) {
			console.error(error);
			setLoader(false);
		}
	};
	const updateOtherEditableDetails = (cycleDetails: any, type: string, records: any, ratingFormDetails: any) => {
		try {
			if (cycleDetails && cycleDetails?.performanceCycleId) {
				const tabDefaultValue = cycleDetails?.ratingFormType === 1 ? 0 : 1;
				// const tabDefaultValue =
				// 	cycleDetails?.performanceRoleLinkedFormList && cycleDetails?.performanceRoleLinkedFormList?.length > 0
				// 		? cycleDetails.performanceRoleLinkedFormList.find((item: any) => item.performanceRoleId === 0)
				// 		: null;
				cycleDetails.excludedUsersList = records || [];
				cycleDetails.excludedEmployeeId =
					records && records.length > 0 ? records.map((item: any) => item.employeeId) : [];

				if (ratingFormDetails && ratingFormDetails.length > 0) {
					if (tabDefaultValue) {
						// Core Values
						setSelectedCoreValueTemplateDetails([...ratingFormDetails]);
					} else {
						// Performance Review Roles
						setSelectedTemplateDetails([...ratingFormDetails]);
					}
				}
				dispatch(updateCompetencyRatingSettingTabValue(tabDefaultValue ? 1 : 0));
				setEditableDetails(cycleDetails);
				setPerformanceReviewFormType(type);
				handleAddPerformanceReviewBtnClick({}, true);
				setLoader(false);
			} else {
				setLoader(false);
			}
		} catch (error) {
			console.error(error);
			setLoader(false);
		}
	};

	return checkSupportPermissionType(supportModulePerform) ? (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}
			{!settingDropdownSelected ? (
				<Box className='admin-tabpanel-inner'>
					<Box className='admin-tabpanel-head'>
						<Box className='admin-tabpanel-head-left'>
							<Box className='setting-header-actions'>
								{/* <OKRButton disabled={true} className='settings-grey-btn' text={t('organizationOkrsLevel')} /> */}
								{checkSupportPermissionType(supportModulePerform) ? (
									<>
										{/* <OKRButton
												handleClick={handleClickPerformReview}
												className='settings-grey-btn active'
												text={t('performReviewLevel')}
											/> */}
										<OKRButton
											handleClick={handleManageReviewForm}
											className='btn-link'
											text={t('mngRatingForm')}
											icon={<FormIcon />}
										/>
									</>
								) : (
									<></>
								)}
							</Box>
						</Box>
						<Box className='admin-tabpanel-head-right'>
							<Box>
								{totalUser ? (
									<TablePagination
										component='div'
										className='user-list-pagination'
										count={totalUser}
										page={pageIndex > 1 ? pageIndex - 1 : 0}
										onChangePage={handleChangePage}
										onPageChange={handleChangePage}
										rowsPerPage={pageSize}
										onRowsPerPageChange={handleChangeRowsPerPage}
										SelectProps={{
											MenuProps: {
												PopoverClasses: { paper: 'okr-default-dropdown user-number-dropdown' },
											},
										}}
									/>
								) : (
									<></>
								)}
							</Box>
							<Box className='user-search'>
								<TextField
									className='search-text-field'
									id='user-src-field'
									placeholder={t('searchPeople')}
									fullWidth
									value={searchValue}
									onChange={(e) => handleChange(e)}
									onKeyDown={(e) => searchClicked(e)}
									InputProps={{
										startAdornment: (
											<InputAdornment position='start'>
												<SearchIcon />
											</InputAdornment>
										),
									}}
								/>
								{searchTextArray && (
									<Box className='user-search-chip'>
										<List>
											<ListItem>
												{searchTextArray.length > 20 ? (
													<Tooltip title={searchTextArray} arrow>
														<Chip
															label={searchTextArray.substring(0, 20) + '...'}
															onDelete={clearSearch}
															deleteIcon={
																<span>
																	<CrossIcon />
																</span>
															}
														/>
													</Tooltip>
												) : (
													<Chip
														label={searchTextArray}
														onDelete={clearSearch}
														deleteIcon={
															<span>
																<CrossIcon />
															</span>
														}
													/>
												)}
											</ListItem>
										</List>
									</Box>
								)}
							</Box>
						</Box>
						{performanceReviewList && performanceReviewList.records && performanceReviewList.records.length > 0 ? (
							<Box className='okr-list-panel-head'>
								<List component='ul'>
									<ListItem className='perform-col1'>
										<Typography
											onClick={(e) => sortUserList(e, 'name')}
											variant='body2'
											className={sortingColumn === 'name' ? `sort-title ${sortOrder}` : 'sort-title asc'}
											id={'performance-review-name'}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('performanceReviewName')}</span> <SortingIcon />
											</span>
										</Typography>
									</ListItem>
									<ListItem className='perform-col2'>
										<Typography
											onClick={(e) => sortUserList(e, 'status')}
											variant='body2'
											className={sortingColumn === 'status' ? `sort-title ${sortOrder}` : 'sort-title asc'}
											id={'status'}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('statusLabel')}</span> <SortingIcon />
											</span>
										</Typography>
									</ListItem>
									<ListItem className='perform-col3'>
										<Typography
											onClick={(e) => sortUserList(e, 'startDate')}
											variant='body2'
											className={sortingColumn === 'startDate' ? `sort-title ${sortOrder}` : 'sort-title asc'}
											id={'duration'}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('durationLevel')}</span> <SortingIcon />
											</span>
										</Typography>
									</ListItem>
									<ListItem className='perform-col4'>
										<Typography
											onClick={(e) => sortUserList(e, 'assessesCount')}
											variant='body2'
											className={sortingColumn === 'assessesCount' ? `sort-title ${sortOrder}` : 'sort-title asc'}
											id={'assesses'}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('assessesLevel')}</span> <SortingIcon />
											</span>
										</Typography>
									</ListItem>
									<ListItem className='perform-col5'>
										<Typography variant='body2' className='sort-title' id={'published-on'}>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('publishedLevel')}</span>
												{/* <BottomArrowIcon /> */}
											</span>
										</Typography>
									</ListItem>
									<ListItem className='perform-col6'>
										<Typography variant='body2' className='sort-title' id={'created-on'}>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('createdLevel')}</span>
												{/* <BottomArrowIcon /> */}
											</span>
										</Typography>
									</ListItem>
									<ListItem className='perform-col6'>
										<Typography variant='body2' className='sort-title' id={'created-on'}>
											<span className='sortable-label'>
												<span className='txt-wrap'>{'Last Updated'}</span>
												{/* <BottomArrowIcon /> */}
											</span>
										</Typography>
									</ListItem>
								</List>
							</Box>
						) : (
							<></>
						)}
						{performanceReviewList && performanceReviewList.records && performanceReviewList.records.length > 0 ? (
							<Box className='performance-listing-area'>
								{performanceReviewList.records.map((record: any, index: number) => {
									const creatureName = getFullName(record?.launchedByDetails);
									const userFullName = getFullName(record?.updatedByDetails);
									const userFullNameCreate = getFullName(record?.createdByDetails);

									return (
										<Box className='performance-listing-content' key={`performance_cycle_${index + 1}`}>
											<List component='ul'>
												<ListItem className='perform-col1'>
													<Box className='perform-review-name'>
														{record?.name && record?.name.length > 35 ? (
															<Tooltip arrow title={record?.name || ''}>
																<Typography>{record?.name.substring(0, 35)}...</Typography>
															</Tooltip>
														) : (
															<Typography>{record?.name || ''}</Typography>
														)}
													</Box>
													<Box className='perform-review-actions'>
														<OKRButton
															handleClick={(event: any) => handlePerformanceReviewRecordAction(event, record, 'Clone')}
															icon={<CloneIcon />}
															title={t('clone')}
														/>
														{record?.status === Enums.THREE ? (
															<OKRButton
																handleClick={(event: any) => handlePerformanceReviewRecordAction(event, record, 'View')}
																icon={<Visibility />}
																title={'View'}
															/>
														) : (
															<OKRButton
																handleClick={(event: any) => handlePerformanceReviewRecordAction(event, record, 'Edit')}
																icon={<EditIcon />}
																title={t('editLabel')}
															/>
														)}
														<OKRButton
															handleClick={(event: any) => handlePerformanceReviewRecordAction(event, record, 'Delete')}
															icon={<DeleteIcon />}
															title={t('delete')}
														/>
													</Box>
												</ListItem>
												<ListItem className='perform-col2'>
													{record?.status === Enums.TWO ? (
														<Box className='performance-review-status'>
															<Tooltip arrow title={'Active'} aria-label='Status'>
																<span className='status'></span>
															</Tooltip>
															<Chip label={'Active'} />
														</Box>
													) : record?.status === Enums.THREE ? (
														<Box className='performance-review-status'>
															<Tooltip arrow title={t('completedLevel')} aria-label='Status'>
																<span className='status published'></span>
															</Tooltip>
															<Chip label={t('completedLevel')} />
														</Box>
													) : (
														<Box className='performance-review-status'>
															<Tooltip arrow title={'Draft'} aria-label='Status'>
																<span className='status no-status'></span>
															</Tooltip>
															<Chip className='draft-chip' label={t('draftLevel')} />
														</Box>
													)}
												</ListItem>
												<ListItem className='perform-col3'>
													<Typography>{`${getMonthDateYear(record?.startDate)} - ${getMonthDateYear(
														record?.endDate
													)}`}</Typography>
												</ListItem>
												<ListItem className='perform-col4'>
													<Typography>{record?.assessesCount || ''}</Typography>
												</ListItem>
												<ListItem className='perform-col5'>
													{record?.status === Enums.TWO || record?.status === Enums.THREE ? (
														<Box className='published'>
															<Typography variant='h4'>{getMonthDateYear(record?.launchedOn)}</Typography>
															{/* <Typography variant='body2'>{getFullName(record?.launchedByDetails)}</Typography> */}
															{creatureName && creatureName.length > maxLen ? (
																<Tooltip arrow title={creatureName} aria-label='Email'>
																	<Typography variant='body2'>{creatureName.substring(0, maxLen)}...</Typography>
																</Tooltip>
															) : (
																<Typography variant='body2'>{creatureName}</Typography>
															)}
														</Box>
													) : (
														<></>
													)}
												</ListItem>
												<ListItem className='perform-col6'>
													<Box className='created'>
														<Typography variant='h4'>{getMonthDateYear(record?.createdOn)}</Typography>
														{/* <Typography variant='body2'>{getFullName(record?.updatedByDetails)}</Typography> */}
														{userFullNameCreate && userFullNameCreate.length > maxLen ? (
															<Tooltip arrow title={userFullNameCreate} aria-label='Email'>
																<Typography variant='body2'>{userFullNameCreate.substring(0, maxLen)}...</Typography>
															</Tooltip>
														) : (
															<Typography variant='body2'>{userFullNameCreate}</Typography>
														)}
													</Box>
												</ListItem>
												<ListItem className='perform-col6'>
													<Box className='created'>
														<Typography variant='h4'>{getMonthDateYear(record?.updatedOn)}</Typography>
														{/* <Typography variant='body2'>{getFullName(record?.updatedByDetails)}</Typography> */}
														{userFullName && userFullName.length > maxLen ? (
															<Tooltip arrow title={userFullName} aria-label='Email'>
																<Typography variant='body2'>{userFullName.substring(0, maxLen)}...</Typography>
															</Tooltip>
														) : (
															<Typography variant='body2'>{userFullName}</Typography>
														)}
													</Box>
												</ListItem>
											</List>
										</Box>
									);
								})}
							</Box>
						) : performanceReviewList ? (
							<NoRecord noRecordMessage={t('noPerformanceFound')} subHead={' '} {...props} />
						) : (
							<></>
						)}
						{/* <RecognizeSetting /> */}
					</Box>
					{performanceReviewList && performanceReviewList.records && performanceReviewList.records.length > 0 ? (
						<Box className='okr-list-panel-head'>
							<List component='ul'>
								<ListItem className='perform-col1'>
									<Typography
										onClick={(e) => sortUserList(e, 'name')}
										variant='body2'
										className={sortingColumn === 'name' ? `sort-title ${sortOrder}` : 'sort-title asc'}
										id={'performance-review-name'}
									>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('performanceReviewName')}</span> <SortingIcon />
										</span>
									</Typography>
								</ListItem>
								<ListItem className='perform-col2'>
									<Typography
										onClick={(e) => sortUserList(e, 'status')}
										variant='body2'
										className={sortingColumn === 'status' ? `sort-title ${sortOrder}` : 'sort-title asc'}
										id={'status'}
									>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('statusLabel')}</span> <SortingIcon />
										</span>
									</Typography>
								</ListItem>
								<ListItem className='perform-col3'>
									<Typography
										onClick={(e) => sortUserList(e, 'startDate')}
										variant='body2'
										className={sortingColumn === 'startDate' ? `sort-title ${sortOrder}` : 'sort-title asc'}
										id={'duration'}
									>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('durationLevel')}</span> <SortingIcon />
										</span>
									</Typography>
								</ListItem>
								<ListItem className='perform-col4'>
									<Typography
										onClick={(e) => sortUserList(e, 'assessesCount')}
										variant='body2'
										className={sortingColumn === 'assessesCount' ? `sort-title ${sortOrder}` : 'sort-title asc'}
										id={'assesses'}
									>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('assessesLevel')}</span> <SortingIcon />
										</span>
									</Typography>
								</ListItem>
								<ListItem className='perform-col5'>
									<Typography variant='body2' className='sort-title' id={'published-on'}>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('publishedLevel')}</span>
											{/* <BottomArrowIcon /> */}
										</span>
									</Typography>
								</ListItem>
								<ListItem className='perform-col6'>
									<Typography variant='body2' className='sort-title' id={'created-on'}>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('createdLevel')}</span>
											{/* <BottomArrowIcon /> */}
										</span>
									</Typography>
								</ListItem>
							</List>
						</Box>
					) : (
						<></>
					)}
					{performanceReviewList && performanceReviewList.records && performanceReviewList.records.length > 0 ? (
						<Box className='performance-listing-area'>
							{performanceReviewList.records.map((record: any, index: number) => {
								const creatureName = getFullName(record?.launchedByDetails);
								const userFullName = getFullName(record?.updatedByDetails);

								return (
									<Box className='performance-listing-content' key={`performance_cycle_${index + 1}`}>
										<List component='ul'>
											<ListItem className='perform-col1'>
												<Box className='perform-review-name'>
													{record?.name && record?.name.length > 35 ? (
														<Tooltip arrow title={record?.name || ''}>
															<Typography>{record?.name.substring(0, 35)}...</Typography>
														</Tooltip>
													) : (
														<Typography>{record?.name || ''}</Typography>
													)}
												</Box>
												<Box className='perform-review-actions'>
													<OKRButton
														handleClick={(event: any) => handlePerformanceReviewRecordAction(event, record, 'Clone')}
														icon={<CloneIcon />}
														title={t('clone')}
													/>
													{record?.status === Enums.THREE ? (
														<OKRButton
															handleClick={(event: any) => handlePerformanceReviewRecordAction(event, record, 'View')}
															icon={<Visibility />}
															title={'View'}
														/>
													) : (
														<OKRButton
															handleClick={(event: any) => handlePerformanceReviewRecordAction(event, record, 'Edit')}
															icon={<EditIcon />}
															title={t('editLabel')}
														/>
													)}
													<OKRButton
														handleClick={(event: any) => handlePerformanceReviewRecordAction(event, record, 'Delete')}
														icon={<DeleteIcon />}
														title={t('delete')}
													/>
												</Box>
											</ListItem>
											<ListItem className='perform-col2'>
												{record?.status === Enums.TWO ? (
													<Box className='performance-review-status'>
														<Tooltip arrow title={'Active'} aria-label='Status'>
															<span className='status'></span>
														</Tooltip>
														<Chip label={'Active'} />
													</Box>
												) : record?.status === Enums.THREE ? (
													<Box className='performance-review-status'>
														<Tooltip arrow title={t('completedLevel')} aria-label='Status'>
															<span className='status published'></span>
														</Tooltip>
														<Chip label={t('completedLevel')} />
													</Box>
												) : (
													<Box className='performance-review-status'>
														<Tooltip arrow title={'Draft'} aria-label='Status'>
															<span className='status no-status'></span>
														</Tooltip>
														<Chip className='draft-chip' label={t('draftLevel')} />
													</Box>
												)}
											</ListItem>
											<ListItem className='perform-col3'>
												<Typography>{`${getMonthDateYear(record?.startDate)} - ${getMonthDateYear(
													record?.endDate
												)}`}</Typography>
											</ListItem>
											<ListItem className='perform-col4'>
												<Typography>{record?.assessesCount || ''}</Typography>
											</ListItem>
											<ListItem className='perform-col5'>
												{record?.status === Enums.TWO || record?.status === Enums.THREE ? (
													<Box className='published'>
														<Typography variant='h4'>{getMonthDateYear(record?.launchedOn)}</Typography>
														{/* <Typography variant='body2'>{getFullName(record?.launchedByDetails)}</Typography> */}
														{creatureName && creatureName.length > maxLen ? (
															<Tooltip arrow title={creatureName} aria-label='Email'>
																<Typography variant='body2'>{creatureName.substring(0, maxLen)}...</Typography>
															</Tooltip>
														) : (
															<Typography variant='body2'>{creatureName}</Typography>
														)}
													</Box>
												) : (
													<></>
												)}
											</ListItem>
											<ListItem className='perform-col6'>
												<Box className='created'>
													<Typography variant='h4'>{getMonthDateYear(record?.updatedOn)}</Typography>
													{/* <Typography variant='body2'>{getFullName(record?.updatedByDetails)}</Typography> */}
													{userFullName && userFullName.length > maxLen ? (
														<Tooltip arrow title={userFullName} aria-label='Email'>
															<Typography variant='body2'>{userFullName.substring(0, maxLen)}...</Typography>
														</Tooltip>
													) : (
														<Typography variant='body2'>{userFullName}</Typography>
													)}
												</Box>
											</ListItem>
										</List>
									</Box>
								);
							})}
						</Box>
					) : performanceReviewList ? (
						<NoRecord noRecordMessage={t('noPerformanceFound')} subHead={' '} {...props} />
					) : (
						<></>
					)}
				</Box>
			) : (
				<AddPerformanceReview
					{...props}
					loader={loader}
					setLoader={setLoader}
					type={performanceReviewFormType || 'Add'}
					selectedTemplateDetails={selectedTemplateDetails}
					selectedCoreValueTemplateDetails={selectedCoreValueTemplateDetails}
					setSelectedTemplateDetails={setSelectedTemplateDetails}
					setSelectedCoreValueTemplateDetails={setSelectedCoreValueTemplateDetails}
					handlePerformanceReviewRoleTemplate={handlePerformanceReviewRoleTemplate}
					handlePerformanceCoreValueTemplate={handlePerformanceCoreValueTemplate}
					handleManageReviewForm={handleManageReviewForm}
					handlePreviewRatingFormClick={handlePreviewRatingFormClick}
					handlePerformNoTemplateClick={handlePerformNoTemplateClick}
					handlePerformanceReviewForm={handlePerformanceReviewForm}
					handleBackButtonClick={handleBackButtonClick}
					editableDetails={editableDetails}
					handleDeletePerformanceReviewForm={handleDeletePerformanceReviewForm}
					performanceReviewList={performanceReviewList.records}
				/>
			)}
			{openAssessmentForm && openAssessmentForm?.open && (
				<MainDrawer
					open={openAssessmentForm?.open}
					transitionDuration={{ enter: 500, exit: 1000 }}
					headerTitle={
						openAssessmentForm?.ratingFormType === 'direct'
							? t('selectAssessmentTemplateLevel')
							: t('assessmentFormsLevel')
					}
					loader={ratingFormLoader}
					children={
						<Box className='drawer-inner-content'>
							<AssessmentFormsDrawer
								{...props}
								setLoader={setRatingFormLoader}
								setAssessmentTabSelected={setAssessmentTabSelected}
								assessmentTabSelected={assessmentTabSelected}
								openAssessmentForm={openAssessmentForm}
								assessmentFormData={assessmentFormData}
								setAssessmentFormData={setAssessmentFormData}
								handleAssessmentFormChange={handleAssessmentFormChange}
								assessmentFormNameError={assessmentFormNameError}
								assessmentEvaluationQuesError={assessmentEvaluationQuesError}
								setAssessmentEvaluationQuesError={setAssessmentEvaluationQuesError}
								assessmentFeedbackQuesError={assessmentFeedbackQuesError}
								handleSelectQuestionType={handleSelectQuestionType}
								evaluationQuestion={evaluationQuestion}
								setEvaluationQuestion={setEvaluationQuestion}
								feedbackQuestion={feedbackQuestion}
								setFeedbackQuestion={setFeedbackQuestion}
								handleSelectedManageRatingItem={handleSelectedManageRatingItem}
								editDetails={assessmentTabSelected?.editDetails || null}
								cloneDetails={assessmentTabSelected?.cloneDetails || null}
								assessmentPreview={assessmentPreview}
								setAssessmentPreview={setAssessmentPreview}
							/>
						</Box>
					}
					saveButtonText={
						openAssessmentForm?.ratingFormType !== 'direct'
							? assessmentTabSelected?.editDetails && assessmentTabSelected?.editDetails?.isPublish
								? t('saveBtn')
								: t('publishLabel')
							: 'Done'
					}
					rightCloseBtn={false}
					isSaveDraft={
						assessmentTabSelected?.activeTab === 1
							? assessmentTabSelected?.editDetails && assessmentTabSelected?.editDetails?.isPublish
								? false
								: true
							: false
					}
					isSaveButtonVisible={
						assessmentTabSelected?.activeTab === 0 && openAssessmentForm?.ratingFormType !== 'direct' ? false : true
					}
					// isFooterVisible={
					// 	assessmentTabSelected?.activeTab === 0 && openAssessmentForm?.ratingFormType !== 'direct' ? false : true
					// }
					// drawerClassName={
					// 	assessmentTabSelected?.activeTab === 0 && openAssessmentForm?.ratingFormType !== 'direct'
					// 		? 'main-drawer-panel main-drawer-no-footer'
					// 		: 'main-drawer-panel'
					// }
					isSaveButtonDisabled={loader}
					isDraftButtonDisabled={loader}
					handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
					handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
					handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
					handleDraftButtonClick={(event: any) => handleDrawerClose(event, 'draft')}
				/>
			)}

			{assessmentPreview && assessmentPreview?.open ? (
				<AssessmentPreviewDialog assessmentPreview={assessmentPreview} handleCloseDialog={handleCloseDialog} />
			) : (
				<></>
			)}

			{/* {modalProps && modalProps.open && (
				<AlertDialog
					module='PerformanceReviewList'
					isCancel={false}
					message={modalProps?.message || ''}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)} */}
			{/* Delete user dialog */}

			{modalProps && modalProps.open && (
				<DialogComponent
					module='confirmation'
					modalOpen={modalProps.open}
					handleCloseModal={(e: any) => handleCloseModal(e, 2)}
					matchString={Enums.DELETE_TEXT}
					handleConfirmClick={(e: any) => handleCloseModal(e, 1)}
					headingText={t('deletePerformanceCycle')}
					subHeading={t('deletePerformanceCycleSubHead')}
				/>
			)}
		</>
	) : (
		<></>
	);
};
