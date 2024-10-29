import React, { useEffect, useState } from 'react';
import { Avatar, Box, ClickAwayListener, FormLabel, List, ListItem, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import HighchartsReact from 'highcharts-react-official';
import Highcharts from 'highcharts';
import { AcceptIcon, BottomArrowIcon, FinalRatingIcon2, SalaryIcon } from '../../config/svg/CommonSvgIcon';
import { OKRButton } from '../Common/OKRButton';
import { RequestOneOnOneIcon2 } from '../../config/svg/PersonalFeedbackSvg';
import { Enums } from '../../config/enums';
import { NoUnitsIcon } from '../../config/svg/MyGoalSvg';
import { CommentIcon, DesignationIcon } from '../../config/svg/CommonSvg';
import CkEditor from '../Common/CkEditor/CkEditor';
import ReactDateRangePicker from '../Common/ReactDateRangePicker';

export const TeamReviewFinalRating: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [openFinalRating, setOpenFinalRating] = useState<Boolean>(false);

	const minDateValue = new Date();
	minDateValue.setMonth(minDateValue.getMonth() - 18);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);
	const [selectedTimeframeStartDateRange, setSelectedTimeframeStartDateRange] = useState<any>(null);
	const [selectedTimeframeEndDateRange, setSelectedTimeframeEndDateRange] = useState<any>(null);
	const [selectedDurationStartDateRange, setSelectedDurationStartDateRange] = useState<any>(null);
	const [selectedDurationEndDateRange, setSelectedDurationEndDateRange] = useState<any>(null);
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
				<Box className='final-ratings-head-right'></Box>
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
										text={'-- Select --'}
										icon={<BottomArrowIcon />}
										handleClick={() => handleRatingDropdown()}
									/>
									<Typography variant='body2'>Calculated based on score</Typography>
									{openFinalRating && (
										<ClickAwayListener onClickAway={handleRatingClickAway}>
											<Box className='ques-type-dropdown'>
												<List component='div' disablePadding>
													<ListItem component='div' className={'active'}>
														<Typography>Rating 1</Typography>
													</ListItem>
													<ListItem component='div'>
														<Typography>Rating 2</Typography>
													</ListItem>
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
									className={`setting-box active`}
									icon={<AcceptIcon />}
									text={t('yesLabel')}
									//disabled={handleSOProgressCheckDisabled()}
									//handleClick={(event) => handleChangeSoProgressForUser(event, 'calculationTechniqueTypeId', 1)}
								/>
								<OKRButton
									className={`setting-box`}
									icon={<NoUnitsIcon />}
									text={t('noLabel')}
									//disabled={handleSOProgressCheckDisabled()}
									//handleClick={(event) => handleChangeSoProgressForUser(event, 'calculationTechniqueTypeId', 2)}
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
								<ReactDateRangePicker
									type={'ContributorList'}
									name='timeframeStartDate'
									selectedCycleDetails={{}}
									startDateValue={null}
									minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
									maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
									handleDateSelection={(range: any, start: any, end: any) => {
										/* if (range) {
											setIsGoalCycleFormEdited(true);
											setSelectedTimeframeStartDateRange(range);
											setGoalCycleData({ ...goalCycleData, startDate: range });
											setGoalCycleTimeframeError({
												error: '',
												helperText: '',
												type: '',
											});
										} */
									}}
									isDateRangeTextFieldVisible={true}
									isOnlyDueDateVisible={false}
									allCycleDetails={[]}
									isCycleVisible={false}
									isEndOfMonthVisible={false}
									numberOfCalendars={Enums.TWO}
									selectionType={'range'}
									selectedDateRange={selectedTimeframeStartDateRange || null}
									setSelectedDateRange={(range: any) => {
										if (range) {
											setSelectedTimeframeStartDateRange(range);
										}
									}}
									calendarTitle={t('singleDateStartDateTitle')}
									placeholderText={t('selectStartDateLabel')}
									//isDatePickerDisable={goalCycleData?.status === EnumPerformanceGoalCycleStatus.Completed}
								/>
							</Box>
							<Typography variant='body2'>Review discussion date with employee</Typography>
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
									className={`setting-box active`}
									icon={<AcceptIcon />}
									text={t('yesLabel')}
									//disabled={handleSOProgressCheckDisabled()}
									//handleClick={(event) => handleChangeSoProgressForUser(event, 'calculationTechniqueTypeId', 1)}
								/>
								<OKRButton
									className={`setting-box`}
									icon={<NoUnitsIcon />}
									text={t('noLabel')}
									//disabled={handleSOProgressCheckDisabled()}
									//handleClick={(event) => handleChangeSoProgressForUser(event, 'calculationTechniqueTypeId', 2)}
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
								value={''}
								// handleEditorChange={(value: string) => {
								// 	if (value.trim() === '' || value.trim() === '<p></p>' || value.trim() === '<p><br></p>') {
								// 		setErrorData({ ...errorData, comment: true });
								// 	} else {
								// 		setFinalRatingComment(value);
								// 		setErrorData({ ...errorData, comment: false });
								// 	}
								// 	setFinalRatingComment(value);
								// 	//setIsFormEdited(true);
								// }}
							/>
						</>
					)}
				</Box>
			</Box>
		</Box>
	);
};
