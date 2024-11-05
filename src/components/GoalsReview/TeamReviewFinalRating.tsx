import React, { useEffect, useState } from 'react';
import { Avatar, Box, ClickAwayListener, FormLabel, List, ListItem, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import HighchartsReact from 'highcharts-react-official';
import Highcharts from 'highcharts';
import {
	AcceptIcon,
	BottomArrowIcon,
	FinalRatingIcon2,
	RecommendedIcon,
	SalaryIcon,
} from '../../config/svg/CommonSvgIcon';
import { OKRButton } from '../Common/OKRButton';
import { RequestOneOnOneIcon2 } from '../../config/svg/PersonalFeedbackSvg';
import { Enums } from '../../config/enums';
import { NoUnitsIcon } from '../../config/svg/MyGoalSvg';
import { CommentIcon, ConversationIcon, DesignationIcon, ResponseLogIcon } from '../../config/svg/CommonSvg';
import CkEditor from '../Common/CkEditor/CkEditor';
import ReactDateRangePicker from '../Common/ReactDateRangePicker';
import { useDispatch } from 'react-redux';
import { getRatingDropdownData } from '../../action/adminSettings';

export const TeamReviewFinalRating: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [openFinalRating, setOpenFinalRating] = useState<Boolean>(false);

	const minDateValue = new Date();
	minDateValue.setMonth(minDateValue.getMonth() - 18);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);
	const [selectedKrDateRange, setSelectedKrDateRange] = useState<any>(null);
	const [finalRatingData, setFinalRatingData] = useState<any>({
		salaryIncrement: false,
		promotion: false,
		finalComment: '',
		startDate: null,
		endDate: null,
		ratingId: 0,
	});

	const [ratingDropdownData, setRatingDropdownData] = useState<any[]>([]);
	const handleRatingDropdown = () => {
		setOpenFinalRating((prev: Boolean) => !prev);
	};
	const handleRatingClickAway = () => {
		setOpenFinalRating(false);
	};

	const { chartData } = props;
	const columnWithGroupedChartData = {
		credits: {
			enabled: false,
		},
		chart: {
			plotBackgroundColor: null,
			plotBorderWidth: 0,
			plotShadow: false,
			margin: [0, 0, 0, 0], // top, right, bottom, left
			height: '90',
		},
		title: {
			text: '10%',
			align: 'center',
			verticalAlign: 'middle',
			y: 35,
			style: {
				fontWeight: 'bold',
				fontSize: '28px',
				fontFamily: 'Lato',
				color: '#292929',
			},
		},
		tooltip: {
			pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>',
		},
		accessibility: {
			point: {
				valueSuffix: '%',
			},
		},
		plotOptions: {
			pie: {
				// dataLabels: {
				// 	enabled: true,
				// 	distance: -50,
				// 	style: {
				// 		fontWeight: 'bold',
				// 		color: 'white',
				// 	},
				// },
				startAngle: -102,
				endAngle: 102,
				center: ['50%', '100%'],
				size: '230%',
			},
		},
		series: [
			{
				type: 'pie',
				name: 'Check-in Coverage',
				innerSize: '80%',
				enableMouseTracking: false,
				data: [
					{
						name: '',
						y: chartData?.checkInCompletionCount,
						color: '#0CBC74',
						dataLabels: {
							enabled: false,
						},
					},
					{
						name: 'Other',
						y: chartData?.totalWeekCount - chartData?.checkInCompletionCount,
						color: '#D5DAE1',
						dataLabels: {
							enabled: false,
						},
					},
				],
			},
		],
	};
	const formDisabled = false;
	const htmlContent = '<b>Approved</b> with <i>minor feedback</i>';

	useEffect(() => {
		loadRatingDropdownData('');
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	const dispatch = useDispatch();
	const loadRatingDropdownData = async (requestPayload: any) => {
		try {
			const response: any = await dispatch(getRatingDropdownData(requestPayload));
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				setRatingDropdownData(response.data.entityList);
			} else {
			}
		} catch (error) {}
	};
	return (
		<Box className='final-ratings-card full-rectangular-card'>
			<Box className='final-ratings-head'>
				<Box className='final-ratings-head-left'>
					<Typography variant='h4' className='font-weight-normal'>
						{t('finalRatings')}
					</Typography>
					<Typography variant='subtitle2' className='subtitle3'>
						{t('comprehensiveRatingText')}
					</Typography>
				</Box>
				<Box className='final-ratings-head-right'>
					<List disablePadding>
						<ListItem>
							<OKRButton icon={<ConversationIcon />} text={t('reviewConversation')} />
						</ListItem>
						<ListItem>
							<OKRButton icon={<ResponseLogIcon />} text={t('finalRatingLogLabel')} />
						</ListItem>
					</List>
				</Box>
			</Box>
			<Box className='user-final-review-info-box'>
				<Box className='user-info v-center'>
					<Box className='user-img'>
						<Avatar className='avatar-default'>RS</Avatar>
					</Box>
					<Box className='user-info-details'>
						<Typography variant='h4'>Ritesh Shrivastava</Typography>
						<Typography variant='subtitle2'>Frontend Developer</Typography>
					</Box>
				</Box>
				<Box className='user-final-review-info-row'>
					<Box className='user-final-review-info-col'>
						<Box className='pie-chart'>
							<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
						</Box>
					</Box>
					<Box className='user-final-review-info-col'>
						<Box className='select-rating-box'>
							<Box className='final-rating-label'>
								<FinalRatingIcon2 />
								<Typography>
									{t('ratingLabel')}
									<i style={{ color: 'red' }}>*</i>
								</Typography>
							</Box>
							<Box className='final-rating-select-box helperText-bottom'>
								<Box className={`ques-type-selection custom-type-dropdown-top`}>
									<OKRButton
										//disabled={formDisabled}
										className={`dropdown-button button-placeholder`}
										text={`${
											finalRatingData.ratingId && finalRatingData.ratingId !== 0
												? finalRatingData.ratingName
												: '-- Select --'
										}`}
										icon={<BottomArrowIcon />}
										handleClick={() => handleRatingDropdown()}
									/>
									<Typography variant='body2'>{t('calculatedScoreText')}</Typography>
									{openFinalRating && (
										<ClickAwayListener onClickAway={handleRatingClickAway}>
											<Box className='ques-type-dropdown'>
												<List component='div' disablePadding>
													{ratingDropdownData.map((item: any) => (
														<ListItem
															component='div'
															className={'active'}
															onClick={(e) => {
																setFinalRatingData({
																	...finalRatingData,
																	ratingId: item.id,
																	ratingName: item.name,
																});
																handleRatingClickAway();
															}}
														>
															<Typography>{item.name}</Typography>
														</ListItem>
													))}
												</List>
											</Box>
										</ClickAwayListener>
									)}
								</Box>
							</Box>
						</Box>
						<Box className='final-rating-eligible-box'>
							<Box className='final-rating-label'>
								<SalaryIcon />
								<Typography>
									{t('eligibleForSalaryIncrement')}
									<i style={{ color: 'red' }}>*</i>
								</Typography>
							</Box>
							<Box className='setting-box-list'>
								<OKRButton
									className={`setting-box ${finalRatingData.salaryIncrement === true ? 'active' : ''}`}
									icon={<AcceptIcon />}
									text={t('yesLabel')}
									//disabled={handleSOProgressCheckDisabled()}
									handleClick={(event) => {
										setFinalRatingData({ ...finalRatingData, salaryIncrement: true });
									}}
								/>
								<OKRButton
									className={`setting-box ${finalRatingData.salaryIncrement === false ? 'active' : ''}`}
									icon={<NoUnitsIcon />}
									text={t('noLabel')}
									//disabled={handleSOProgressCheckDisabled()}
									handleClick={(event) => {
										setFinalRatingData({ ...finalRatingData, salaryIncrement: false });
									}}
								/>
							</Box>
							<Box className='setting-box-field'>
								<Box className='final-rating-label'>
									<RecommendedIcon />
									<Typography>
										{t('incrementRecommend')}
										<i style={{ color: 'red' }}>*</i>
									</Typography>
								</Box>
								<TextField
									value={''}
									name='Increment Recommend'
									placeholder={t('enterValue')}
									//error={errorMessage}
									// helperText={
									// 	errorMessage && (
									// 		<React.Fragment>
									// 			<ErrorIcon />
									// 			{errorMessage}
									// 		</React.Fragment>
									// 	)
									// }
									// onChange={(e) => {
									// 	setInputValue(e.target.value);
									// 	setErrorMessage('');
									// }}
									className='helperText-bottom'
								/>
							</Box>
						</Box>
					</Box>
					<Box className='user-final-review-info-col'>
						<Box className={'final-rating-one-on-one-field helperText-bottom'}>
							<FormLabel id='one-on-one-duration' component='legend' className='form-label-required'>
								<RequestOneOnOneIcon2 />
								{t('requestOnetoOne')} <i style={{ color: 'red' }}>*</i>
							</FormLabel>
							<Box className='calendar-start-end-fields'>
								{
									<ReactDateRangePicker
										type={'joiningDate'}
										startDateValue={null}
										minimumDate={minDateValue}
										maximumDate={maxDateValue}
										handleDateSelection={(range: any, start: any, end: any) => {
											setSelectedKrDateRange(range);
											setFinalRatingData({ ...finalRatingData, startDate: start, endDate: end });
										}}
										isDateRangeTextFieldVisible={true}
										isOnlyDueDateVisible={false}
										allCycleDetails={[]}
										isCycleVisible={false}
										isEndOfMonthVisible={false}
										numberOfCalendars={Enums.TWO}
										selectionType={'range'}
										placeholderText={t('selectDateLabel')}
										isDatePickerDisable={false}
										selectedDateRange={selectedKrDateRange}
										setSelectedDateRange={setSelectedKrDateRange}
									/>
								}
							</Box>
							<Typography variant='body2'>{t('reviewDiscussionText')}</Typography>
						</Box>
						<Box className='final-rating-eligible-box'>
							<Box className='final-rating-label'>
								<DesignationIcon />
								<Typography>
									{t('eligibleForPromotion')}
									<i style={{ color: 'red' }}>*</i>
								</Typography>
							</Box>
							<Box className='setting-box-list'>
								<OKRButton
									className={`setting-box ${finalRatingData.promotion === true ? 'active' : ''}`}
									icon={<AcceptIcon />}
									text={t('yesLabel')}
									//disabled={handleSOProgressCheckDisabled()}
									handleClick={(event) => {
										setFinalRatingData({ ...finalRatingData, promotion: true });
									}}
								/>
								<OKRButton
									className={`setting-box ${finalRatingData.promotion === false ? 'active' : ''}`}
									icon={<NoUnitsIcon />}
									text={t('noLabel')}
									//disabled={handleSOProgressCheckDisabled()}
									handleClick={(event) => {
										setFinalRatingData({ ...finalRatingData, promotion: false });
									}}
								/>
							</Box>
							<Box className='setting-box-field'>
								<Box className='final-rating-label'>
									<RecommendedIcon />
									<Typography>
										{t('recommendedPromotion')}
										<i style={{ color: 'red' }}>*</i>
									</Typography>
								</Box>
								<TextField
									value={''}
									name='Recommended Promotion Position?'
									placeholder={t('enterDesignation')}
									//error={errorMessage}
									// helperText={
									// 	errorMessage && (
									// 		<React.Fragment>
									// 			<ErrorIcon />
									// 			{errorMessage}
									// 		</React.Fragment>
									// 	)
									// }
									// onChange={(e) => {
									// 	setInputValue(e.target.value);
									// 	setErrorMessage('');
									// }}
									className='helperText-bottom'
								/>
							</Box>
						</Box>
					</Box>
					<Box className='user-final-review-info-col'></Box>
				</Box>
			</Box>
			<Box className='final-rating-comment-box'>
				<Box className='final-rating-label'>
					<CommentIcon />

					<Typography variant='h4' className='font-weight-normal'>
						{t('finalCommentsLabel')}
						<i style={{ color: 'red' }}>*</i>
					</Typography>
				</Box>
				<Box className={`final-rating-comment-field helperText-bottom editior-pane long-text preview-overlay`}>
					{formDisabled ? (
						<Box className='view-only-comment long-text'>
							<span dangerouslySetInnerHTML={{ __html: htmlContent || 'No comment' }}></span>
						</Box>
					) : (
						<>
							<CkEditor
								placeholder={t('Enter your final comments')}
								showEmoticons={true}
								value={finalRatingData.finalComment}
								handleEditorChange={(value: string) => {
									if (value.trim() === '' || value.trim() === '<p></p>' || value.trim() === '<p><br></p>') {
									} else {
									}
									setFinalRatingData({ ...finalRatingData, finalComment: value });
									//setIsFormEdited(true);
								}}
							/>
						</>
					)}
				</Box>
			</Box>
		</Box>
	);
};
