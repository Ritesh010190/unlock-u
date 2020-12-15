import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from 'notistack';
import {
	Box,
	Button,
	FormControl,
	Grid,
	InputBase,
	InputLabel,
	TextField,
	Typography,
	Avatar,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import Switch from '@material-ui/core/Switch';
import Slider from '@material-ui/core/Slider';
import GlobalSearch from '../Common/GlobalSearch';
import { Rating } from '@material-ui/lab';
import { PraiseFeedIcon } from '../../config/svg/PersonalFeedbackSvg';
import { SearchIcon } from '../../config/svg/CommonSvg';
import { Link } from 'react-router-dom';
import { getMonthDate, getUserName } from '../../config/utils';

const AntSwitch = withStyles((theme) => ({
	root: {
		width: 28,
		height: 16,
		padding: 0,
		display: 'flex',
	},
	switchBase: {
		padding: 2,
		color: theme.palette.grey[500],
		'&$checked': {
			transform: 'translateX(12px)',
			color: theme.palette.common.white,
			'& + $track': {
				opacity: 1,
				backgroundColor: theme.palette.primary.main,
				borderColor: theme.palette.primary.main,
			},
		},
	},
	thumb: {
		width: 12,
		height: 12,
		boxShadow: 'none',
	},
	track: {
		border: `1px solid ${theme.palette.grey[500]}`,
		borderRadius: 16 / 2,
		opacity: 1,
		backgroundColor: theme.palette.common.white,
	},
	checked: {},
}))(Switch);
const StyledRating = withStyles({
	iconFilled: {
		color: '#ff6d75',
	},
	iconHover: {
		color: '#ff3d47',
	},
})(Rating);

const GivePersonalFeedback = (props) => {
	const {
		tabValue,
		setTabValue,
		userDetail,
		handleDrawerConfirmation,
		setFormDataUpdated,
		setLoader,
		giveDetailsPersonalFeedback,
		giveUpdatePersonalFeedback,
		getCriteriaMaster,
		loggedInUser,
		currentUser,
	} = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const marks = [
		{
			value: 0,
			label: '0',
		},
		{
			value: 1,
			label: '1',
		},
		{
			value: 2,
			label: '2',
		},
		{
			value: 3,
			label: '3',
		},
		{
			value: 4,
			label: '4',
		},
		{
			value: 5,
			label: '5',
		},
	];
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

	useEffect(() => {
		fetchGiveFeedback(sortFeedback, searchFeedback, 1);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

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
		setFormDataUpdated(true);
		event.preventDefault();
		event.stopPropagation();
		setFormData({ ...formData, sharedRemark: event.target.value, submit: true });
	};
	const deleteJsonKey = (data) => {
		delete data['selectedUser'];
		delete data['submit'];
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
	const submitRequest = async (event, type) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 2) {
			handleDrawerConfirmation(event);
		} else {
			const maxFeedbackRequestId = Math.max(...givePFList.map((o) => o.feedbackDetailId), 0);
			setMaxFeedbackRequestId(maxFeedbackRequestId);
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
				giveUpdatePersonalFeedback(formData)
					.then((response) => {
						if (Boolean(response) && response.data && response.data.status === 200) {
							setLoader(false);
							enqueueSnackbar('Given feedback submitted successfully', {
								variant: 'success',
								autoHideDuration: 5000,
							});
							loggedInUser && !Boolean(currentUser) ? setTabValue(1) : setFormData(staticData);
							fetchGiveFeedback(true, '', 0);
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
					})
					.catch(() => {
						setLoader(false);
						enqueueSnackbar('Given feedback Failed', {
							variant: 'error',
							autoHideDuration: 5000,
						});
					});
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
			}));
		} else {
			setFormData(() => ({
				...formData,
				selectedUser: [],
				raisedForId: 0,
				feedbackOnId: 0,
			}));
		}
	};
	const fetchGiveFeedback = async (sort, searchName, type) => {
		setLoader(true);
		if (type === 1) {
			Promise.allSettled([
				getCriteriaMaster(`typeId=${1}`),
				getCriteriaMaster(`typeId=${2}`),
				giveDetailsPersonalFeedback(`employeeId=${userDetail.employeeId}&sortOrder=${sort}&searchName=${searchName}`),
			]).then((response) => {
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
			});
		} else {
			giveDetailsPersonalFeedback(
				`employeeId=${userDetail.employeeId}&sortOrder=${sort}&searchName=${searchName}`
			).then((response) => {
				if (Boolean(response) && response.data && response.data.status === 200) {
					setGivePFList(response.data.entityList);
				} else {
					setGivePFList([]);
				}
				setTimeout(() => {
					setMaxFeedbackRequestId(0);
				}, 5000);
				setLoader(false);
			});
		}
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
					criteriaFeedbackMappingRequests: data,
				});
			}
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
					criteriaFeedbackMappingRequests: data,
				});
			}
		}
	};
	const FeedbackPraiseRatingComponent = ({ name, label, criteriaMasterId, disable, defaultValue }) => {
		const selectedValue =
			Boolean(formData.criteriaFeedbackMappingRequests) &&
			formData.criteriaFeedbackMappingRequests.length &&
			formData.criteriaFeedbackMappingRequests.find((item) => item.criteriaMasterId === criteriaMasterId);

		return (
			<Box className='praise-rating'>
				<Typography component='legend'>{label}</Typography>
				<StyledRating
					name={name}
					defaultValue={0}
					value={Boolean(defaultValue) ? defaultValue : Boolean(selectedValue) ? selectedValue.score : 0}
					getLabelText={(value) => `${value} Heart${value !== 1 ? 's' : ''}`}
					precision={1}
					icon={<PraiseFeedIcon fontSize='inherit' />}
					onChange={onChangePraiseRating}
					disabled={disable}
				/>
				{Boolean(formData) && formData.submit && !selectedValue ? (
					<Typography variant='caption' color='error'>
						{`${t('giveForPleaseSelect')} ${label}.`}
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

		return (
			<Box className='growth-ratings' display='flex' justifyContent='space-between'>
				<Box className='growth-ratings-label'>
					<Typography id={`${name}-slider-small-steps`} gutterBottom>
						{label}
					</Typography>
				</Box>
				<Box className='growth-ratings-slider'>
					<Slider
						defaultValue={0}
						name={`${name}`}
						aria-labelledby={`${name}-slider-small-steps`}
						step={1}
						value={Boolean(defaultValue) ? defaultValue : Boolean(selectedValue) ? selectedValue.score : 0}
						min={0}
						max={5}
						valueLabelDisplay='off'
						marks={marks}
						onChange={(event, value) => onChangeGrowthOpportunityRating(event, value, name)}
						disabled={disable}
					/>
					{Boolean(formData) && formData.submit && !selectedValue ? (
						<Typography variant='caption' color='error'>
							{`${t('giveForPleaseSelect')} ${label}.`}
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
		fetchGiveFeedback(sort, searchFeedback, 0);
	};
	const handleSearchUserChange = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setSearchFeedback(e.target.value);
	};
	const handleSearchUserClicked = (e) => {
		e.key === 'Enter' && fetchGiveFeedback(sortFeedback, e.target.value.trim(), 0);
	};
	const expandGivenFeedbackDetails = (data) => {
		Boolean(expandGivenFeedback) && expandGivenFeedback.date === data.date
			? setExpandGivenFeedback(null)
			: setExpandGivenFeedback(data);
	};

	return (
		<Fragment>
			{tabValue === 0 ? (
				<form className='okr-form-fields personal-feedback-form' noValidate autoComplete='off'>
					{loggedInUser && !Boolean(currentUser) ? (
						<Box className='assign-contributor'>
							<FormControl variant='outlined' style={{ width: '100%' }}>
								<InputLabel shrink htmlFor='ask-feedback-from' margin={10}>
									{t('givingForLabelPF')}
								</InputLabel>
								<GlobalSearch module={'feedback'} onSelectedUser={onSelectedUser} {...props} />
								{Boolean(formData) && formData.raisedForId && formData.raisedForId === 0 && formData.submit ? (
									<Typography variant='caption' color='error'>
										{t('selectEmployee')}
									</Typography>
								) : (
									''
								)}
							</FormControl>
						</Box>
					) : (
						''
					)}
					<Box className='feedback-scale'>
						<FormControl variant='outlined' style={{ width: '100%' }}>
							<InputLabel shrink htmlFor='ask-feedback-from' margin={10}>
								{t('givingForToggleLabelPF')}
							</InputLabel>
							<Typography component='div'>
								<Grid component='label' container alignItems='center' spacing={1}>
									<Grid item>{t('givingForPraise')}</Grid>
									<Grid item>
										<AntSwitch checked={switchCheck} onChange={handleChange} />
									</Grid>
									<Grid item>{t('givingForGrowthOpportunity')}</Grid>
								</Grid>
							</Typography>
						</FormControl>
					</Box>
					<Box className='feedback-ratings-area'>
						<FormControl variant='outlined' style={{ width: '100%' }}>
							<InputLabel shrink htmlFor='ask-feedback-from' margin={10}>
								{t('givingForFeedbackLabelPF')}
							</InputLabel>
							{switchCheck ? (
								<Box className='growth-opportuniy-area'>
									{Boolean(growthOpportunityCriteriaMaster) &&
									growthOpportunityCriteriaMaster.criteriaList &&
									growthOpportunityCriteriaMaster.criteriaList.length
										? growthOpportunityCriteriaMaster.criteriaList.map((growthOpportunity) => (
												<FeedbackGrowthOpportunity
													name={`feedbackGO-${growthOpportunity.criteriaName}`}
													label={`${growthOpportunity.criteriaName}`}
													criteriaMasterId={growthOpportunity.criteriaMasterId}
													disable={false}
													defaultValue={0}
												/>
										  ))
										: ''}
								</Box>
							) : (
								<Box className='praise-area'>
									{Boolean(praiseCriteriaMaster) &&
									praiseCriteriaMaster.criteriaList &&
									praiseCriteriaMaster.criteriaList.length
										? praiseCriteriaMaster.criteriaList.map((praise) => (
												<FeedbackPraiseRatingComponent
													name={`feedbackPraise-${praise.criteriaName}`}
													label={`${praise.criteriaName}`}
													criteriaMasterId={praise.criteriaMasterId}
													disable={false}
													defaultValue={0}
												/>
										  ))
										: ''}
								</Box>
							)}
						</FormControl>
					</Box>
					<Box className='feedback-message'>
						<TextField
							style={{ width: '100%' }}
							label={t('givingForMsgLabelPF')}
							multiline
							rows={4}
							placeholder={t('typeMessageHere')}
							value={formData.sharedRemark}
							onChange={setMessageValue}
							error={formData && formData.sharedRemark && formData.submit && formData.sharedRemark.trim() === ''}
							helperText={
								formData && formData.sharedRemark && formData.submit && formData.sharedRemark.trim() === ''
									? t('enterValidMessage')
									: ''
							}
						/>
					</Box>
					<div className='okr-form-action feedback-action'>
						<Button
							className='submitBtn btn1'
							disabled={
								(formData && formData.sharedRemark && formData.sharedRemark.trim() === '') || formData.raisedForId === 0
							}
							onClick={(event) => submitRequest(event, 1)}
							color='primary'
						>
							{t('send')}
						</Button>
						<Button className='cancel-btn btn2' onClick={(event) => submitRequest(event, 2)} color='primary'>
							{t('cancel')}
						</Button>
					</div>
				</form>
			) : (
				<Fragment>
					<Box className='pf-filter-actions' display='flex' justifyContent='space-between' alignItems='center'>
						<Box className='search-btn'>
							<Box className='search-icon'>
								<SearchIcon />
							</Box>
							<InputBase
								className={searchFeedback.trim() ? 'Mui-focused' : ''}
								placeholder={t('giveForSearch')}
								value={searchFeedback}
								inputProps={{ 'aria-label': 'search' }}
								onChange={(e) => handleSearchUserChange(e)}
								onKeyDown={(e) => handleSearchUserClicked(e)}
							/>
						</Box>
						<Box className='sorting-action' display='flex'>
							<Link className={sortFeedback ? 'active' : ''} onClick={(e) => sortAskFeedbackList(e, true)}>
								{t('giveForNewest')}
							</Link>
							<Link className={sortFeedback ? '' : 'active'} onClick={(e) => sortAskFeedbackList(e, false)}>
								{t('giveForOldest')}
							</Link>
						</Box>
					</Box>
					{givePFList && givePFList.length > 0 ? (
						givePFList.map((data) => (
							<Box
								className={
									Boolean(maxFeedbackRequestId) && data?.feedbackDetailId > maxFeedbackRequestId
										? 'newly-highlighted personal-feed-list'
										: 'feedback-comments-area'
								}
							>
								<Box
									className='feedback-comments active'
									style={{ cursor: 'pointer' }}
									onClick={() => expandGivenFeedbackDetails(data)}
								>
									{Boolean(expandGivenFeedback) && expandGivenFeedback.feedbackDetailId === data.feedbackDetailId ? (
										<Box className='comments-zoom-in animate animate-fadeIn'>
											<List className='comments-list'>
												<ListItem alignItems='flex-start'>
													<ListItemAvatar>
														{Boolean(data.imagePath) ? (
															<Avatar alt={`${data.firstName} ${data.lastName}`} src={data.imagePath} />
														) : (
															<Avatar>{getUserName(data)}</Avatar>
														)}
													</ListItemAvatar>
													<ListItemText
														primary={`${data.firstName} ${data.lastName}`}
														secondary={
															<Fragment>
																<Typography component='small' variant='body2'>
																	{getMonthDate(data.date)}
																</Typography>
															</Fragment>
														}
													/>
												</ListItem>
												<List className='comments-sub-list'>
													<ListItem>
														<Box className='feedback-ratings-area'>
															<FormControl variant='outlined' style={{ width: '100%' }}>
																<InputLabel shrink htmlFor='ask-feedback-from' margin={10}>
																	{`${t('giveForRatedOn')}:`}
																</InputLabel>
																{data.criteriaTypeId === 1 ? (
																	<Box className='praise-area'>
																		{Boolean(data.criteriaFeedbackMappingResponses) &&
																		data.criteriaFeedbackMappingResponses &&
																		data.criteriaFeedbackMappingResponses.length
																			? data.criteriaFeedbackMappingResponses.map((praise) => (
																					<FeedbackPraiseRatingComponent
																						name={`feedbackPraise-${praise.criteriaName}`}
																						label={`${praise.criteriaName}`}
																						criteriaMasterId={praise.criteriaMasterId}
																						disable={true}
																						defaultValue={praise.score}
																					/>
																			  ))
																			: ''}
																	</Box>
																) : (
																	<Box className='growth-opportuniy-area'>
																		{Boolean(data.criteriaFeedbackMappingResponses) &&
																		data.criteriaFeedbackMappingResponses &&
																		data.criteriaFeedbackMappingResponses.length
																			? data.criteriaFeedbackMappingResponses.map((growthOpportunity) => (
																					<FeedbackGrowthOpportunity
																						name={`feedbackGO-${growthOpportunity.criteriaName}`}
																						label={`${growthOpportunity.criteriaName}`}
																						criteriaMasterId={growthOpportunity.criteriaMasterId}
																						disable={true}
																						defaultValue={growthOpportunity.score}
																					/>
																			  ))
																			: ''}
																	</Box>
																)}
															</FormControl>
														</Box>
													</ListItem>
													<ListItem>
														<Box className='feedback-message'>
															<Typography>Comment</Typography>
															<Typography>{data.sharedRemark}</Typography>
														</Box>
													</ListItem>
													<ListItem>
														<Box className='okr-form-action'>
															<Button className='submitBtn btn1' type='submit' color='primary'>
																{t('reply')}
															</Button>
															<Button className='request-btn btn4' color='primary'>
																{t('viewrequestOnetoOne')}
															</Button>
														</Box>
													</ListItem>
													<form className='okr-form-fields' noValidate autoComplete='off'>
														<ListItem alignItems='flex-start'>
															<ListItemAvatar>
																{userDetail.imagePath ? (
																	<Avatar src={userDetail.imagePath} />
																) : (
																	<Avatar>{getUserName(userDetail)}</Avatar>
																)}
															</ListItemAvatar>
															<ListItemText
																primary={`${userDetail.firstName} ${userDetail.lastName}`}
																secondary={
																	<Fragment>
																		<FormControl
																			className='feedback-message'
																			variant='outlined'
																			style={{ width: '100%' }}
																		>
																			<TextField
																				placeholder={t('typeMessageHere')}
																				inputProps={{ 'aria-label': 'feedback comments' }}
																				onChange={setMessageValue}
																				error={formData.submit && formData.message.trim() === ''}
																				helperText={
																					formData.submit && formData.message.trim() === ''
																						? t('enterValidMessage')
																						: ''
																				}
																			/>
																		</FormControl>
																	</Fragment>
																}
															/>
														</ListItem>
														<div className='okr-form-action'>
															<Button className='submitBtn btn1' type='submit' color='primary'>
																{t('send')}
															</Button>
															<Button className='cancel-btn btn2' color='primary'>
																{t('cancel')}
															</Button>
														</div>
													</form>
												</List>
											</List>
										</Box>
									) : (
										<Box className='comments-zoom-out'>
											<Box className='comments-top' display='flex' justifyContent='space-between'>
												<Typography variant='body2'>
													{t('giveForGivenTo')}: {data.firstName} {data.lastName}
												</Typography>
												<Typography variant='body2'>{getMonthDate(data.date)}</Typography>
											</Box>
											<Typography>{data.sharedRemark}</Typography>
										</Box>
									)}
								</Box>
							</Box>
						))
					) : (
						<Typography>{`${t('noRecord')}!`}</Typography>
					)}
				</Fragment>
			)}
		</Fragment>
	);
};

export default GivePersonalFeedback;
