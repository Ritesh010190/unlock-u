import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from 'notistack';
import { Box, InputBase, Typography } from '@material-ui/core';
import Slider from '@material-ui/core/Slider';
import { Rating } from '@material-ui/lab';
import { CancelIconSvg, SearchIcon } from '../../config/svg/CommonSvg';
import { Link } from 'react-router-dom';
import { getMonthDateYear, getTime } from '../../config/utils';
import { ReplyPersonalFeedbackDirect } from './ReplyPersonalFeedbackDirect';
import noRecordFound from '../../images/search-placeholder.svg';
import { labels, marks } from '../../config/constant';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import { ErrorIcon } from '../../config/svg/formElementIcons';
import { useDispatch } from 'react-redux';
import {
	getCriteriaMaster,
	giveDetailsPersonalFeedback,
	giveUpdatePersonalFeedback,
} from '../../action/personalFeedback';
import { Enums } from '../../config/enums';

const GivePersonalFeedbackDirect = (props) => {
	const {
		// tabValue,
		changeTabValue,
		userDetail,
		handleDrawerConfirmation,
		setFormDataUpdated,
		setLoader,
		loader,
		// giveDetailsPersonalFeedback,
		// giveUpdatePersonalFeedback,
		// getCriteriaMaster,
		loggedInUser,
		currentUser,
		handlePersonalFeedbackClose,
		feedbackData,
		selectedDateRange,
	} = props;
	const dispatch = useDispatch();

	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const staticData = {
		raisedTypeId: 1,
		raisedForId: Boolean(currentUser) && currentUser.employeeId ? currentUser.employeeId : 0,
		feedbackRequestId: 0, // 0 for default and id will be provided when redirected from Notifications
		feedbackOnTypeId: 3,
		feedbackOnId: Boolean(currentUser) && currentUser.employeeId ? currentUser.employeeId : 0,
		sharedRemark: t('givingForMsgPF'),
		status: 3,
		criteriaTypeId: 1, // 1-Praise || 2-Growth
		criteriaFeedbackMappingRequests: [],
		selectedUser: [],
		submit: false,
		isError: true,
	};
	const [givePFList, setGivePFList] = useState([]);
	const [praiseCriteriaMaster, setPraiseCriteriaMaster] = useState();
	const [growthOpportunityCriteriaMaster, setGrowthOpportunityCriteriaMaster] = useState();
	const [switchCheck, setSwitchCheck] = React.useState(false);
	const [sortFeedback, setSortFeedback] = useState(true);
	const [searchFeedback, setSearchFeedback] = useState('');
	const [maxFeedbackRequestId, setMaxFeedbackRequestId] = useState(0);
	const [formData, setFormData] = useState(staticData);
	const [expandGivenFeedback, setExpandGivenFeedback] = useState(null);
	const [pageIndex, setPageIndex] = useState(0);
	const [showLoadMore, setShowLoadMore] = useState(false);

	useEffect(() => {
		// if (tabValue === 0) {
		// 	setFormData(staticData);
		// 	setSwitchCheck(false);
		// 	setSortFeedback(true);
		// 	setMaxFeedbackRequestId(0);
		// 	!Boolean(praiseCriteriaMaster) && !Boolean(growthOpportunityCriteriaMaster)
		// 		? fetchGiveFeedback(sortFeedback, searchFeedback, 1)
		// 		: getAPICall();
		// } else {
		// if (Boolean(searchFeedback) && searchFeedback.trim() !== '') {
		// 	getAPICall();
		// } else if (Boolean(feedbackData) && Boolean(feedbackData.feedbackDetailId)) {
		// 	getAPICall();
		// }
		getAPICall();
		// }
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selectedDateRange]);

	useEffect(() => {
		if (
			formData.sharedRemark === t('givingForMsgPF') &&
			formData.criteriaFeedbackMappingRequests &&
			formData.criteriaFeedbackMappingRequests.length <= 0 &&
			formData.raisedForId === 0 &&
			formData.feedbackOnId === 0
		) {
			setFormDataUpdated(false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [formData]);

	useEffect(() => {
		if (Boolean(feedbackData) && Boolean(feedbackData.feedbackById) && Boolean(feedbackData.feedbackRequestId)) {
			setFormData({
				...formData,
				raisedForId: Boolean(feedbackData.feedbackById) && feedbackData.feedbackById,
				feedbackOnId: Boolean(feedbackData.feedbackById) && feedbackData.feedbackById,
				feedbackRequestId: Boolean(feedbackData) && feedbackData.feedbackRequestId ? feedbackData.feedbackRequestId : 0,
			});
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [feedbackData]);

	const getAPICall = () => {
		setSearchFeedback('');
		fetchGiveFeedback(true, '', 0, 0);
	};
	const handleChange = (event) => {
		setSwitchCheck(event.target.checked);
		setFormData({
			...formData,
			submit: false,
			criteriaFeedbackMappingRequests: [],
			criteriaTypeId: event.target.checked ? 2 : 1,
		});
	};
	const setMessageValue = (event) => {
		const { value } = event.target;
		setFormDataUpdated(true);
		event.preventDefault();
		event.stopPropagation();
		setFormData({ ...formData, sharedRemark: value, isError: false });
	};
	const deleteJsonKey = (data) => {
		delete data['selectedUser'];
		delete data['submit'];
		delete data['isError'];
		return data;
	};
	const validatePraiseOrGO = () => {
		if (formData.criteriaTypeId === 1) {
			const praiseCriteriaMasterDataLength =
				Boolean(praiseCriteriaMaster) && praiseCriteriaMaster.criteriaList && praiseCriteriaMaster.criteriaList.length;
			if (formData.criteriaFeedbackMappingRequests.length !== praiseCriteriaMasterDataLength) {
				return false;
			}
		} else if (formData.criteriaTypeId === 2) {
			const growthOpportunityDataLength =
				Boolean(growthOpportunityCriteriaMaster) &&
				growthOpportunityCriteriaMaster.criteriaList &&
				growthOpportunityCriteriaMaster.criteriaList.length;
			if (formData.criteriaFeedbackMappingRequests.length !== growthOpportunityDataLength) {
				return false;
			}
		}
		return true;
	};
	const givenPersonalFeedbackAPICall = (formData) => {
		dispatch(giveUpdatePersonalFeedback(formData))
			.then((response) => {
				if (Boolean(response) && response.data && response.data.status === 200) {
					setLoader(false);
					enqueueSnackbar(t('givePFSuccess'), {
						variant: 'success',
						autoHideDuration: 5000,
					});
					if (loggedInUser && !Boolean(currentUser)) {
						changeTabValue(1);
						fetchGiveFeedback(true, '', 0, 0);
					} else {
						handlePersonalFeedbackClose();
					}
					setFormData(staticData);
				} else {
					setLoader(false);
					const responseAPI = Boolean(response) && response.data && response.data.messageList;
					const keys = Boolean(responseAPI) && Object.keys(responseAPI);
					const messages = Boolean(keys) && keys.length && keys.map((item) => responseAPI[item]);
					enqueueSnackbar(messages, {
						variant: 'error',
						autoHideDuration: 5000,
					});
				}
				setFormDataUpdated(false);
			})
			.catch(() => {
				setLoader(false);
				setFormDataUpdated(false);
				enqueueSnackbar(t('givePFReject'), {
					variant: 'error',
					autoHideDuration: 5000,
				});
			});
	};
	const submitRequest = async (event, type) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 2) {
			handleDrawerConfirmation(event);
		} else {
			const maxFeedbackRequestId = Math.max(...givePFList.map((o) => o.feedbackDetailId), 0);
			setMaxFeedbackRequestId(maxFeedbackRequestId || -10);
			setFormData({
				...formData,
				submit: true,
			});
			if (
				Boolean(formData) &&
				formData.sharedRemark &&
				formData.sharedRemark.trim() !== '' &&
				formData.raisedForId !== 0 &&
				validatePraiseOrGO()
			) {
				setLoader(true);
				deleteJsonKey(formData);
				givenPersonalFeedbackAPICall(formData);
			}
		}
	};
	const onSelectedUser = async (selected) => {
		const isExist =
			formData.selectedUser &&
			formData.selectedUser.find(
				(item) => item.employeeId === Boolean(selected) && selected.length && selected[0].employeeId
			);
		if (selected.length > 0 && !isExist) {
			const allUser = [...formData.selectedUser, { ...formData.selectedUser, ...selected[0] }];
			const allUserIds = Boolean(allUser) && allUser.length && allUser[0].employeeId ? allUser[0].employeeId : 0;
			setFormData(() => ({
				...formData,
				selectedUser: allUser,
				raisedForId: allUserIds,
				feedbackOnId: allUserIds,
				isError: false,
			}));
			setFormDataUpdated(true);
		} else {
			setFormData(() => ({
				...formData,
				selectedUser: [],
				raisedForId: 0,
				feedbackOnId: 0,
			}));
			if (formData.sharedRemark === t('givingForMsgPF')) {
				setFormDataUpdated(false);
			}
		}
	};

	const goToGiveFeedbackListing = (feedbackDetailId) => {
		changeTabValue(1);
		if (Boolean(feedbackDetailId)) {
			setTimeout(() => {
				setExpandGivenFeedback({ feedbackDetailId: feedbackDetailId });
				var element = document.getElementById('viewPF' + feedbackDetailId);
				if (element) {
					element.scrollIntoView({ behavior: 'smooth', block: 'end', inline: 'nearest' });
				}
			}, 500);
		}
	};

	const fetchGiveFeedback = async (sort, searchName, type, pgIndex) => {
		setLoader(true);
		setExpandGivenFeedback(null);
		setPageIndex(pgIndex + 1);
		const startDate = selectedDateRange && selectedDateRange.start ? new Date(selectedDateRange.start) : new Date();
		const endDate = selectedDateRange && selectedDateRange.end ? new Date(selectedDateRange.end) : new Date();
		const requestPayload = {
			employeeId: userDetail.employeeId,
			sortOrder: sort,
			searchName: searchName,
			startDate: startDate,
			endDate: endDate,
			pageIndex: pgIndex + 1,
			pageSize: Enums.TEN,
		};
		/*
        if (type === 1) {
			Promise.allSettled([
				dispatch(getCriteriaMaster(`typeId=${1}`)),
				dispatch(getCriteriaMaster(`typeId=${2}`)),
				dispatch(
					giveDetailsPersonalFeedback(`employeeId=${userDetail.employeeId}&sortOrder=${sort}&searchName=${searchName}`)
				),
			])
				.then((response) => {
					if (response) {
						let getCriteriaMastersRespPraise =
							Boolean(response) && response.length && response[0] && response[0].value ? response[0].value : '';
						let getCriteriaMastersRespGrowthOpportunity =
							Boolean(response) && response.length && response[1] && response[1].value ? response[1].value : '';
						let givingPFData =
							Boolean(response) && response.length && response[2] && response[2].value ? response[2].value : '';

						if (
							Boolean(getCriteriaMastersRespPraise) &&
							getCriteriaMastersRespPraise.data &&
							getCriteriaMastersRespPraise.data.status === 200
						) {
							setPraiseCriteriaMaster(getCriteriaMastersRespPraise.data.entity || []);
						}
						if (
							Boolean(getCriteriaMastersRespGrowthOpportunity) &&
							getCriteriaMastersRespGrowthOpportunity.data &&
							getCriteriaMastersRespGrowthOpportunity.data.status === 200
						) {
							setGrowthOpportunityCriteriaMaster(getCriteriaMastersRespGrowthOpportunity.data.entity || []);
						}
						if (Boolean(givingPFData) && givingPFData.data && givingPFData.data.status === 200) {
							setGivePFList(givingPFData.data.entityList);
							setTimeout(() => {
								setMaxFeedbackRequestId(0);
							}, 5000);
						} else {
							setGivePFList([]);
						}
						setTimeout(() => {
							setMaxFeedbackRequestId(0);
						}, 5000);
						setLoader(false);
					}
				})
				.catch((error) => {
					setLoader(false);
				});
		} else {
            */
		dispatch(giveDetailsPersonalFeedback(requestPayload))
			.then((response) => {
				if (Boolean(response) && response.data && response.data.status === 200) {
					// setGivePFList(response.data.entityList);
					const { entity } = response.data;
					const { totalPages, pageIndex, results } = entity || {};
					setGivePFList([...givePFList, ...results]);
					if (totalPages > 1 && totalPages > pageIndex) {
						setShowLoadMore(true);
					} else {
						setShowLoadMore(false);
					}
				} else {
					setGivePFList([]);
				}
				setTimeout(() => {
					setMaxFeedbackRequestId(0);
				}, 5000);
				if (Boolean(feedbackData.feedbackDetailId)) {
					setTimeout(() => {
						setExpandGivenFeedback({ feedbackDetailId: feedbackData.feedbackDetailId });
						var element = document.getElementById('viewPF' + feedbackData.feedbackDetailId);
						if (element) {
							element.scrollIntoView({ behavior: 'smooth', block: 'end', inline: 'nearest' });
						}
					}, 500);
				}
				setLoader(false);
			})
			.catch((error) => {
				setLoader(false);
			});
		// }
	};
	const updateUsersRating = (formData, praiseDetail, value) => {
		const checkVals = formData.criteriaFeedbackMappingRequests;
		if (Boolean(checkVals) && checkVals.length) {
			const findExisting =
				checkVals && checkVals.find((item) => item.criteriaMasterId === praiseDetail.criteriaMasterId);
			return Boolean(findExisting)
				? checkVals &&
						checkVals.map((item) => {
							if (item.criteriaMasterId === praiseDetail.criteriaMasterId) {
								item.score = value;
							}
							return item;
						})
				: [
						...formData.criteriaFeedbackMappingRequests,
						{
							criteriaMasterId: Boolean(praiseDetail) ? praiseDetail.criteriaMasterId : 0,
							score: value,
						},
				  ];
		} else {
			return [
				...formData.criteriaFeedbackMappingRequests,
				{
					criteriaMasterId: Boolean(praiseDetail) ? praiseDetail.criteriaMasterId : 0,
					score: value,
				},
			];
		}
	};
	const onChangePraiseRating = (event, value) => {
		let name = event.target.name;
		name = name.split('-');
		name = Boolean(name) && name.length ? name[1] : '';
		const praiseDetail =
			Boolean(praiseCriteriaMaster) && praiseCriteriaMaster.criteriaList && praiseCriteriaMaster.criteriaList.length
				? praiseCriteriaMaster.criteriaList.find((praise) => praise.criteriaName === name)
				: '';
		if (formData.criteriaTypeId === 1) {
			if (value) {
				setFormData({
					...formData,
					isError: false,
					criteriaFeedbackMappingRequests: updateUsersRating(formData, praiseDetail, value),
				});
			} else {
				const data =
					formData.criteriaFeedbackMappingRequests &&
					formData.criteriaFeedbackMappingRequests.length &&
					formData.criteriaFeedbackMappingRequests.filter(
						(item) => item.criteriaMasterId !== praiseDetail.criteriaMasterId
					);
				setFormData({
					...formData,
					isError: false,
					criteriaFeedbackMappingRequests: data,
				});
			}
			setFormDataUpdated(true);
		}
	};
	const onChangeGrowthOpportunityRating = (_event, value, name) => {
		name = name.split('-');
		name = Boolean(name) && name.length ? name[1] : '';
		const goDetail =
			Boolean(growthOpportunityCriteriaMaster) &&
			growthOpportunityCriteriaMaster.criteriaList &&
			growthOpportunityCriteriaMaster.criteriaList.length
				? growthOpportunityCriteriaMaster.criteriaList.find((praise) => praise.criteriaName === name)
				: '';
		if (formData.criteriaTypeId === 2) {
			if (value) {
				setFormData({
					...formData,
					isError: false,
					criteriaFeedbackMappingRequests: updateUsersRating(formData, goDetail, value),
				});
			} else {
				const data =
					formData.criteriaFeedbackMappingRequests &&
					formData.criteriaFeedbackMappingRequests.length &&
					formData.criteriaFeedbackMappingRequests.filter(
						(item) => item.criteriaMasterId !== goDetail.criteriaMasterId
					);
				setFormData({
					...formData,
					isError: false,
					criteriaFeedbackMappingRequests: data,
				});
			}
			setFormDataUpdated(true);
		}
	};
	const FeedbackPraiseRatingComponent = ({ name, label, criteriaMasterId, disable, defaultValue }) => {
		const selectedValue =
			Boolean(formData.criteriaFeedbackMappingRequests) &&
			formData.criteriaFeedbackMappingRequests.length &&
			formData.criteriaFeedbackMappingRequests.find((item) => item.criteriaMasterId === criteriaMasterId);
		const selectedRating = Boolean(defaultValue) ? defaultValue : Boolean(selectedValue) ? selectedValue.score : 0;
		const [hover, setHover] = React.useState(selectedValue ? selectedValue.score : -1);

		return (
			<Box className='praise-rating helperText-bottom'>
				<Typography component='legend'>{label}</Typography>
				<Rating
					name={name}
					defaultValue={0}
					value={selectedRating}
					getLabelText={(value) => `${value} Heart${value !== 1 ? 's' : ''}`}
					precision={1}
					onChange={onChangePraiseRating}
					disabled={disable}
					onChangeActive={(_event, newHover) => {
						setHover(newHover);
					}}
				/>
				{Boolean(selectedRating) || hover !== -1 ? (
					<Typography variant='body2'>{labels[hover !== -1 ? hover : parseInt(selectedRating)]}</Typography>
				) : (
					<></>
				)}
				{Boolean(formData) && formData.submit && !selectedValue ? (
					<Typography className='error-field' variant='caption' color='error'>
						<ErrorIcon />
						{t('giveForPleaseSelect')}
					</Typography>
				) : (
					''
				)}
			</Box>
		);
	};
	const FeedbackGrowthOpportunity = ({ name, label, criteriaMasterId, disable, defaultValue }) => {
		const selectedValue =
			Boolean(formData.criteriaFeedbackMappingRequests) &&
			formData.criteriaFeedbackMappingRequests.length &&
			formData.criteriaFeedbackMappingRequests.find((item) => item.criteriaMasterId === criteriaMasterId);
		const [sliderValue, setSliderValue] = React.useState(selectedValue ? selectedValue.score : 0);

		return (
			<Box className='growth-ratings' display='flex' justifyContent='space-between'>
				<Box className='growth-ratings-label'>
					<Typography id={`${name}-slider-small-steps`} gutterBottom>
						{label}
					</Typography>
				</Box>
				<Box className='growth-ratings-slider helperText-bottom'>
					<Slider
						defaultValue={0}
						name={`${name}`}
						aria-labelledby={`${name}-slider-small-steps`}
						step={1}
						value={Boolean(defaultValue) ? defaultValue : Boolean(sliderValue) ? sliderValue : 0}
						min={0}
						max={5}
						valueLabelDisplay='off'
						marks={marks}
						onChangeCommitted={(event, value) => onChangeGrowthOpportunityRating(event, value, name)}
						onChange={(e, value) => setSliderValue(value)}
						disabled={disable}
					/>
					{Boolean(formData) && formData.submit && !selectedValue ? (
						<Typography variant='caption' color='error' className='error-field'>
							{/* {`${t('giveForPleaseSelect')} ${label}.`} */}
							{t('giveForPleaseSelect')}
						</Typography>
					) : (
						''
					)}
				</Box>
			</Box>
		);
	};
	const sortAskFeedbackList = (e, sort) => {
		e.preventDefault();
		e.stopPropagation();
		setSortFeedback(sort);
		fetchGiveFeedback(sort, searchFeedback, 0, 0);
	};
	const handleSearchUserChange = (e) => {
		const { value } = e.target;
		e.preventDefault();
		e.stopPropagation();
		if (Boolean(value) && value.trim() !== '') {
			setSearchFeedback(value);
		} else {
			setSearchFeedback(value);
			fetchGiveFeedback(sortFeedback, e.target.value.trim(), 0, 0);
		}
	};
	const handleSearchUserClicked = (e) => {
		e.key === 'Enter' && fetchGiveFeedback(sortFeedback, e.target.value.trim(), 0, 0);
	};
	const expandGivenFeedbackDetails = (data) => {
		Boolean(expandGivenFeedback) && expandGivenFeedback.date === data.date
			? setExpandGivenFeedback(null)
			: setExpandGivenFeedback(data);
	};

	return (
		<Fragment>
			<Fragment>
				<Box className='pf-filter-actions'>
					{(Boolean(givePFList) && givePFList.length > 0) || (Boolean(searchFeedback) && searchFeedback.trim()) ? (
						<Box className='search-btn'>
							<InputBase
								className={searchFeedback.trim() ? 'Mui-focused' : ''}
								id='give-pf-search'
								placeholder={t('searchPeople')}
								value={searchFeedback}
								inputProps={{ 'aria-label': t('searchPeople') }}
								onChange={(e) => handleSearchUserChange(e)}
								onKeyDown={(e) => handleSearchUserClicked(e)}
							/>
							<Box className='search-icon'>
								{Boolean(searchFeedback) && searchFeedback.trim() ? (
									<Box
										style={{ transform: 'rotate(45deg)', cursor: 'pointer', zIndex: '1' }}
										onClick={(e) => {
											setSearchFeedback('');
											fetchGiveFeedback(sortFeedback, '', 0, 0);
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
					{Boolean(givePFList) && givePFList.length > 0 && (
						<Box className='sorting-action' display='flex'>
							<Link
								id='filter-newest-givepf'
								className={sortFeedback ? 'active' : ''}
								onClick={(e) => sortAskFeedbackList(e, true)}
							>
								{t('giveForNewest')}
							</Link>
							<Link
								id='filter-oldest-givepf'
								className={sortFeedback ? '' : 'active'}
								onClick={(e) => sortAskFeedbackList(e, false)}
							>
								{t('giveForOldest')}
							</Link>
						</Box>
					)}
				</Box>
				{Boolean(givePFList) && givePFList.length > 0 ? (
					givePFList.map((data) => (
						<Box
							key={data.feedbackDetailId}
							id={`give-pf-list-${data.feedbackDetailId}`}
							className={
								Boolean(maxFeedbackRequestId) && data.feedbackDetailId > maxFeedbackRequestId
									? 'newly-highlighted feedback-comments-area pf-comments-area'
									: 'feedback-comments-area pf-comments-area'
							}
						>
							<Box
								className={
									Boolean(expandGivenFeedback) && expandGivenFeedback.feedbackDetailId === data.feedbackDetailId
										? 'feedback-comments active'
										: 'feedback-comments'
								}
							>
								{Boolean(expandGivenFeedback) && expandGivenFeedback.feedbackDetailId === data.feedbackDetailId ? (
									<ReplyPersonalFeedbackDirect
										{...props}
										expandGivenFeedbackDetails={expandGivenFeedbackDetails}
										data={data}
										userDetail={userDetail}
										formData={formData}
										onChangePraiseRating={onChangePraiseRating}
										onChangeGrowthOpportunityRating={onChangeGrowthOpportunityRating}
										currentUser={currentUser}
										setFormDataUpdated={setFormDataUpdated}
										fetchGiveFeedback={() => fetchGiveFeedback(sortFeedback, searchFeedback, 0, 0)}
									/>
								) : (
									<Box
										className='comments-zoom-out'
										style={{ cursor: 'pointer' }}
										onClick={() => expandGivenFeedbackDetails(data)}
									>
										<Box className='comments-top' display='flex' justifyContent='space-between'>
											<Typography variant='h6'>
												{t('giveForGivenTo')}: {data.firstName} {data.lastName}
											</Typography>
											<Typography variant='h6'>{getTime(data.date)}</Typography>
										</Box>
										<Typography>{data.sharedRemark}</Typography>
									</Box>
								)}
							</Box>
						</Box>
					))
				) : loader ? (
					<Typography></Typography>
				) : (
					<Box className='search-no-record-global'>
						<Box className='no-record-message'>
							{(Boolean(givePFList) && givePFList.length > 0) || (Boolean(searchFeedback) && searchFeedback.trim()) ? (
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
				{givePFList && givePFList.length && showLoadMore ? (
					<Box className='load-more-link'>
						<Box
							onClick={(e) => {
								fetchGiveFeedback(sortFeedback, '', 0, 0);
							}}
						>
							{loader ? (
								<Box className='spinner'>
									<Box className='bounce1'></Box>
									<Box className='bounce2'></Box>
									<Box className='bounce3'></Box>
								</Box>
							) : (
								t('Load More')
							)}
						</Box>
					</Box>
				) : (
					<></>
				)}
			</Fragment>
		</Fragment>
	);
};

export default GivePersonalFeedbackDirect;
