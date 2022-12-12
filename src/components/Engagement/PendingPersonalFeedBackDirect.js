import React, { Fragment, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from 'notistack';
import { Box, InputBase, Typography } from '@material-ui/core';
// import AssignContributor from '../OkrAction/AssignContributor';
import { CancelIconSvg, SearchIcon } from '../../config/svg/CommonSvg';
import { formatFeedbackDate, getMonthDateYear } from '../../config/utils';
// import { CancelRequest, RequestFeedbackAgain, RequestOneOnOneIcon2 } from '../../config/svg/PersonalFeedbackSvg';
import AlertDialog from '../Common/Dialog';
import noRecordFound from '../../images/search-placeholder.svg';
import { AnimatedIcon } from '../Common/AnimatedIcon';
// import { ErrorIcon } from '../../config/svg/formElementIcons';
import { useDispatch } from 'react-redux';
import {
	cancelRequestPersonalFeedback,
	pendingPersonalFeedback,
	requestOneToOnePersonalFeedback,
} from '../../action/personalFeedback';
import { Enums } from '../../config/enums';
import { OKRButton } from '../Common/OKRButton';

export const PendingPersonalFeedBackDirect = (props) => {
	const {
		// changeTabValue,
		userDetail,
		setLoader,
		loader,
		// handleDrawerConfirmation,
		setFormDataUpdated,
		// askDetailsPersonalFeedback, //
		// askPersonalFeedback, //
		// requestOneToOnePersonalFeedback, //
		// requestAgainPersonalFeedback, //
		// cancelRequestPersonalFeedback, //
		loggedInUser,
		currentUser,
		// handlePersonalFeedbackClose,
		selectedDateRange,
		openDrawerToGiveFeedback,
		isNewFeedbackCreated,
		setIsNewFeedbackCreated,
	} = props;

	const dispatch = useDispatch();
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const staticData = {
		raisedTypeId: 1,
		raisedForId: loggedInUser ? [] : [Boolean(currentUser) && currentUser.employeeId],
		feedbackById: userDetail ? userDetail.employeeId : '',
		feedbackOnTypeId: 3,
		requestRemark: t('askingForMsgPF'),
		selectedUser: [],
		submit: false,
	};
	// eslint-disable-next-line no-unused-vars
	const [formData, setFormData] = useState(staticData);
	const [askPFList, setAskPFList] = useState(null);
	const [sortFeedback, setSortFeedback] = useState(true);
	const [searchFeedback, setSearchFeedback] = useState('');
	const [maxFeedbackRequestId, setMaxFeedbackRequestId] = useState(0);
	const [modalProps, setModalProps] = useState({
		open: false,
		message: '',
		module: '',
		employeeId: '',
		feedbackRequestId: '',
	});
	// const [expandRequestFeedback, setExpandRequestFeedback] = useState(null);
	const [pageIndex, setPageIndex] = useState(0);
	const [showLoadMore, setShowLoadMore] = useState(false);

	useEffect(() => {
		selectedDateRange && getAPICall();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selectedDateRange]);

	useEffect(() => {
		if (isNewFeedbackCreated) {
			getAPICall();
			setIsNewFeedbackCreated(false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isNewFeedbackCreated]);

	useEffect(() => {
		if (formData.requestRemark === t('askingForMsgPF') && formData.raisedForId && formData.raisedForId.length <= 0) {
			setFormDataUpdated(false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [formData]);

	const getAPICall = () => {
		setSearchFeedback('');
		fetchAskFeedback({
			sort: sortFeedback,
			search: '',
			pgIndex: 0,
		});
	};

	const sortAskFeedbackList = (e, sort) => {
		setLoader(true);
		e.preventDefault();
		e.stopPropagation();
		setSortFeedback(sort);
		fetchAskFeedback({
			sort: sort,
			search: searchFeedback,
			pgIndex: 0,
		});
	};

	const fetchAskFeedback = async ({ sort, search, pgIndex, reset }) => {
		if (loggedInUser) {
			try {
				setLoader(true);
				setPageIndex(pgIndex + 1);
				const startDate = selectedDateRange?.start?._d || new Date();
				const endDate = selectedDateRange?.end?._d || new Date();
				const requestPayload = {
					employeeId: userDetail.employeeId,
					sortOrder: sort,
					searchName: search,
					startDate: formatFeedbackDate(startDate),
					endDate: formatFeedbackDate(endDate),
					pageIndex: pgIndex + 1,
					pageSize: Enums.TEN,
				};
				// `employeeId=${userDetail.employeeId}&sortOrder=${sort}&searchName=${search}`
				dispatch(pendingPersonalFeedback(requestPayload))
					.then((response) => {
						!askPFList && setAskPFList([]);
						if (response && response.data && response.data.status === 200) {
							// setAskPFList(response.data.entityList);
							const { entity } = response.data;
							const { totalPages, pageIndex, results } = entity || {};
							setAskPFList([...askPFList, ...results]);
							reset ? setAskPFList([...askPFList, ...results]) : setAskPFList([...results]);
							setLoader(false);
							if (totalPages > 1 && totalPages > pageIndex) {
								setShowLoadMore(true);
							} else {
								setShowLoadMore(false);
							}
							setTimeout(() => {
								Boolean(maxFeedbackRequestId) && setMaxFeedbackRequestId(0);
							}, 5000);
						}
						// setLoader(false);
					})
					.catch((error) => {
						setLoader(false);
						console.error(error);
					});
			} catch (e) {
				setLoader(false);
				console.error(e);
			}
		}
	};

	const requestOneOnOnePF = (employeeId) => {
		try {
			setLoader(true);
			const requestData = {
				requestType: 4,
				requestedTo: [employeeId],
				requestedFrom: userDetail ? userDetail.employeeId : '',
				onetoOneRemark: t('appreciateTimeOnetoOne'),
			};
			dispatch(requestOneToOnePersonalFeedback(requestData))
				.then((response) => {
					if (response && response.data && response.data.status === 200) {
						enqueueSnackbar(`${t('requestOneOnOneForSuccess')}`, {
							variant: 'success',
							autoHideDuration: 5000,
						});
					} else {
						enqueueSnackbar(`${t('requestOneOnOneForFail')}`, {
							variant: 'error',
							autoHideDuration: 5000,
						});
					}
					setLoader(false);
				})
				.catch((error) => {
					setLoader(false);
					console.error(error);
				});
		} catch (e) {
			setLoader(false);
			console.error(e);
		}
	};

	const cancelRequestPF = async (feedbackRequestId) => {
		try {
			setLoader(true);

			dispatch(cancelRequestPersonalFeedback(`feedbackRequestId=${feedbackRequestId}`))
				.then((response) => {
					if (response && response.data && response.data.status === 200) {
						enqueueSnackbar(`${t('requestCancelForSuccess')}`, {
							variant: 'success',
							autoHideDuration: 5000,
						});
						setLoader(true);
						fetchAskFeedback({
							sort: sortFeedback,
							search: searchFeedback,
							pgIndex: 0,
						});
					} else {
						enqueueSnackbar(`${t('requestCancelForFail')}`, {
							variant: 'error',
							autoHideDuration: 5000,
						});
					}
					setLoader(false);
				})
				.catch((error) => {
					setLoader(false);
					console.error(error);
				});
		} catch (e) {
			setLoader(false);
			console.error(e);
		}
	};

	/*=========== Search User ==============*/
	const handleChange = (e) => {
		const { value } = e.target;
		e.preventDefault();
		e.stopPropagation();
		if (Boolean(value) && value.trim() !== '') {
			setSearchFeedback(value);
		} else {
			setSearchFeedback(value);
			fetchAskFeedback({
				sort: sortFeedback,
				search: value.trim(),
				pgIndex: 0,
			});
		}
		// setSearchFeedback(e.target.value);
	};
	const searchClicked = (e) => {
		if (e.key === 'Enter') {
			fetchAskFeedback({
				sort: sortFeedback,
				search: e.target.value.trim(),
				pgIndex: 0,
			});
		}
	};
	/*=========== Search User end ==============*/

	const handleCloseModal = (e, type) => {
		e.preventDefault();
		e.stopPropagation();

		if (type === 1) {
			if (modalProps.module === 'cancelRequest') {
				cancelRequestPF(modalProps.feedbackRequestId);
			} else if (modalProps.module === 'oneToOne') {
				requestOneOnOnePF(modalProps.employeeId);
			}
		}
		setModalProps({ open: false, message: '', module: '', employeeId: '', feedbackRequestId: '' });
	};

	// const expandRequestFeedbackDetails = (data) => {
	// 	Boolean(expandRequestFeedback) && expandRequestFeedback.date === data.date
	// 		? setExpandRequestFeedback(null)
	// 		: setExpandRequestFeedback(data);
	// };

	return (
		<Fragment>
			{Boolean(askPFList) ? (
				<Box className='feedback-listing-area'>
					<Box className='pf-filter-actions'>
						{(Boolean(askPFList) && askPFList.length > 0) || (Boolean(searchFeedback) && searchFeedback.trim()) ? (
							<Box className='search-btn'>
								<InputBase
									className={searchFeedback.trim() ? 'Mui-focused' : ''}
									placeholder={`${t('searchPeople')}…`}
									value={searchFeedback}
									inputProps={{ 'aria-label': t('searchPeople') }}
									onChange={(e) => handleChange(e)}
									onKeyDown={(e) => searchClicked(e)}
									id={'request-pf-src-field'}
								/>
								<Box className='search-icon' id='request-pf-src-icon'>
									{Boolean(searchFeedback) && searchFeedback.trim() ? (
										<Box
											style={{ transform: 'rotate(45deg)', cursor: 'pointer', zIndex: '1' }}
											onClick={(e) => {
												setSearchFeedback('');
												setSortFeedback(true);
												fetchAskFeedback({ sort: true, search: '', pgIndex: 0 });
											}}
										>
											<CancelIconSvg />
										</Box>
									) : (
										<SearchIcon />
									)}
								</Box>
							</Box>
						) : (
							<></>
						)}
						{Boolean(askPFList) && askPFList.length > 0 && (
							<Box className='sorting-action' display='flex'>
								<Link
									id='filter-newest-requestpf'
									className={sortFeedback ? 'active' : ''}
									onClick={(e) => sortAskFeedbackList(e, true)}
								>
									Newest
								</Link>
								<Link
									id='filter-oldest-requestpf'
									className={sortFeedback ? '' : 'active'}
									onClick={(e) => sortAskFeedbackList(e, false)}
								>
									Oldest
								</Link>
							</Box>
						)}
					</Box>
					{Boolean(askPFList) && askPFList.length > 0 ? (
						askPFList.map((data) => (
							<Box
								key={data.feedbackDetailId}
								id={`give-pf-list-${data.feedbackDetailId}`}
								className={
									Boolean(maxFeedbackRequestId) && data.feedbackDetailId > maxFeedbackRequestId
										? 'newly-highlighted feedback-comments-area pf-comments-area'
										: 'feedback-comments-area pf-comments-area'
								}
							>
								<Box className={'feedback-comments'}>
									<Box
										className='comments-zoom-out'
										style={{ cursor: 'pointer' }}
										onClick={() => openDrawerToGiveFeedback(data)}
									>
										<Box className='comments-top' display='flex' justifyContent='space-between'>
											<Typography variant='h6'>
												{t('giveForGivenTo')}: {data.firstName} {data.lastName}
											</Typography>
											<Typography variant='h6'>{getMonthDateYear(data.date)}</Typography>
										</Box>
										<Typography className='remark-link'>{data.requestRemark}</Typography>
									</Box>
								</Box>
							</Box>
						))
					) : loader ? (
						<Typography></Typography>
					) : (
						<Box className='search-no-record-global' display='flex' justifyContent='center'>
							<Box className='no-record-message'>
								{(Boolean(askPFList) && askPFList.length > 0) || (Boolean(searchFeedback) && searchFeedback.trim()) ? (
									<Fragment>
										<Typography variant='h2' component='h2'>
											{t('CommonOOPS')}
										</Typography>
										<Typography variant='h6' className='no-sentence-case'>
											{t('globalSearchNoRecord')}
										</Typography>
									</Fragment>
								) : (
									<Typography variant='h2' component='h2'>
										{t('NoRecord')}
									</Typography>
								)}
								<AnimatedIcon
									className='no-record-img'
									width='250'
									type='image/svg+xml'
									alt={t('globalSearchNoRecord')}
									imagePath={noRecordFound}
								/>
							</Box>
						</Box>
					)}

					{askPFList && askPFList.length && showLoadMore ? (
						<Box className='load-more-link'>
							<OKRButton
								handleClick={(e) => {
									fetchAskFeedback({
										sort: sortFeedback,
										search: searchFeedback,
										pgIndex: pageIndex || 0,
										reset: true,
									});
								}}
								className={`load-more-btn`}
								text={
									loader ? (
										<Box className='spinner'>
											<Box className='bounce1'></Box>
											<Box className='bounce2'></Box>
											<Box className='bounce3'></Box>
										</Box>
									) : (
										t('loadMore')
									)
								}
							/>
						</Box>
					) : (
						<></>
					)}
				</Box>
			) : (
				<></>
			)}

			{modalProps.open && (
				<AlertDialog
					module={modalProps.module}
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
};
