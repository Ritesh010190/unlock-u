import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
	Avatar,
	Box,
	Button,
	FormControl,
	InputBase,
	InputLabel,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Slider,
	Typography,
	withStyles,
} from '@material-ui/core';
import { Rating } from '@material-ui/lab';
import { SearchIcon } from '../../config/svg/CommonSvg';
import { PraiseFeedIcon } from '../../config/svg/PersonalFeedbackSvg';
import { getMonthDate, getUserName } from '../../config/utils';

const StyledRating = withStyles({
	iconFilled: {
		color: '#ff6d75',
	},
	iconHover: {
		color: '#ff3d47',
	},
})(Rating);
const ViewPersonalFeedback = (props) => {
	const { viewPersonalFeedback, setLoader, userDetail } = props;
	const { t } = useTranslation();
	const [viewPFList, setViewPFList] = useState([]);
	const [sortFeedack, setSortFeedack] = useState(true);
	const [searchFeedack, setSearchFeedack] = useState('');
	const [expandViewFeedback, setExpandViewFeedback] = useState(null);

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
	useEffect(() => {
		setLoader(true);
		fetchViewFeedback({
			sort: sortFeedack,
			search: searchFeedack,
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const sortViewFeedbackList = (e, sort) => {
		setLoader(true);
		e.preventDefault();
		e.stopPropagation();
		setSortFeedack(sort);
		fetchViewFeedback({
			sort: sort,
			search: searchFeedack,
		});
	};

	const fetchViewFeedback = async ({ sort, search }) => {
		const response = await viewPersonalFeedback(
			`employeeId=${userDetail.employeeId}&sortOrder=${sort}&searchName=${search}`
		);
		console.log('response', response);
		if (response.data.status === 200) {
			setViewPFList(response.data.entityList);
			setLoader(false);
		}
	};
	/*=========== Search User ==============*/
	const handleChange = (e) => {
		setSearchFeedack(e.target.value);
	};
	const searchClicked = (e) => {
		if (e.key === 'Enter') {
			fetchViewFeedback({
				sort: sortFeedack,
				search: e.target.value.trim(),
			});
		}
	};
	/*=========== Search User end ==============*/

	const expandViewFeedbackDetails = (data) => {
		Boolean(expandViewFeedback) && expandViewFeedback.date === data.date
			? setExpandViewFeedback(null)
			: setExpandViewFeedback(data);
	};

	const FeedbackPraiseRatingComponent = ({ name, label, criteriaMasterId, disable, defaultValue }) => {
		return (
			<Box className='praise-rating'>
				<Typography component='legend'>{label}</Typography>
				<StyledRating
					name={name}
					defaultValue={0}
					value={Boolean(defaultValue) ? defaultValue : 0}
					getLabelText={(value) => `${value} Heart${value !== 1 ? 's' : ''}`}
					precision={1}
					icon={<PraiseFeedIcon fontSize='inherit' />}
					disabled={disable}
				/>
			</Box>
		);
	};
	const FeedbackGrowthOpportunity = ({ name, label, criteriaMasterId, disable, defaultValue }) => {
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
						value={Boolean(defaultValue) ? defaultValue : 0}
						min={0}
						max={5}
						valueLabelDisplay='off'
						marks={marks}
						disabled={disable}
					/>
				</Box>
			</Box>
		);
	};

	return (
		<Fragment>
			<form className='okr-form-fields' noValidate autoComplete='off'>
				<Box className='pf-filter-actions' display='flex' justifyContent='space-between' alignItems='center'>
					<Box className='search-btn'>
						<Box className='search-icon'>
							<SearchIcon />
						</Box>
						<InputBase
							className={searchFeedack.trim() ? 'Mui-focused' : ''}
							placeholder='Search…'
							value={searchFeedack}
							inputProps={{ 'aria-label': 'search' }}
							onChange={(e) => handleChange(e)}
							onKeyDown={(e) => searchClicked(e)}
						/>
					</Box>
					<Box className='sorting-action' display='flex'>
						<Link className={sortFeedack ? 'active' : ''} onClick={(e) => sortViewFeedbackList(e, true)}>
							Newest
						</Link>
						<Link className={sortFeedack ? '' : 'active'} onClick={(e) => sortViewFeedbackList(e, false)}>
							Oldest
						</Link>
					</Box>
				</Box>
			</form>
			{viewPFList && viewPFList.length > 0 ? (
				viewPFList.map((data) => (
					<Box className='feedback-comments-area'>
						<Box
							className='feedback-comments'
							style={{ cursor: 'pointer' }}
							onClick={() => expandViewFeedbackDetails(data)}
						>
							{Boolean(expandViewFeedback) && expandViewFeedback.feedbackDetailId === data.feedbackDetailId ? (
								<Box className='comments-zoom-out'>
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
				<Typography>No data Found</Typography>
			)}
			<Box className='feedback-comments-area'>
				<Box className='feedback-comments active'>
					<Box className='comments-zoom-in animate animate-fadeIn'>
						<List className='comments-list'>
							<ListItem alignItems='flex-start'>
								<ListItemAvatar>
									<Avatar src='' />
								</ListItemAvatar>
								<ListItemText
									primary='Rahul Papnoi'
									secondary={
										<Fragment>
											<Typography component='small' variant='body2'>
												May 29,2020
											</Typography>
										</Fragment>
									}
								/>
							</ListItem>
							<List className='comments-sub-list'>
								<ListItem alignItems='flex-start'>
									<ListItemAvatar>
										<Avatar src='' />
									</ListItemAvatar>
									<ListItemText
										primary='Smrita Gupta'
										secondary={
											<Fragment>
												<Typography component='small' variant='body2'>
													Few mins ago
												</Typography>
												<Typography component='span'>Tincidunt cursus ultrices volutpat vel ips</Typography>
											</Fragment>
										}
									/>
								</ListItem>
							</List>
						</List>
					</Box>
				</Box>
			</Box>
		</Fragment>
	);
};

export default ViewPersonalFeedback;
