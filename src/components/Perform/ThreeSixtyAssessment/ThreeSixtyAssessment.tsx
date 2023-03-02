import {
	Avatar,
	Box,
	Button,
	Link,
	Typography,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	TextareaAutosize,
	Tooltip,
} from '@material-ui/core';
import React, { useState, useEffect, Fragment, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Rating } from '@material-ui/lab';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import { StarBorderIcon, StarFilledIcon } from '../../../config/svg/RatingSvg';
import { OKRButton } from '../../Common/OKRButton';
import _ from 'lodash';
import { DraftIcon } from '../../../config/svg/CommonSvg';

export const ThreeSixtyAssessment = (props: any) => {
	const { t } = useTranslation();
	const ref = useRef<any>(null);

	return (
		<>
			<div ref={ref}>
				<Box className='page-sub-head'>
					<Box className='back-to-main'>
						<Typography variant='body2'>
							<Link id='back-btn'>
								<BackArrow /> {t('back')}
							</Link>
						</Typography>
					</Box>
					<Typography variant='h2' dangerouslySetInnerHTML={{ __html: t('assessment360degree') }}></Typography>
				</Box>
				{/* {employeeList && employeeList.length > 0 && ( */}
				<Box className='perform-assess-content-area'>
					<Box className='assessment-ques-list-area'>
						<TableContainer>
							<Table stickyHeader>
								<TableHead>
									<TableRow className='assessment-table-head'>
										<TableCell>
											<Box className='cell-wrap'>
												<Typography variant='subtitle1'></Typography>
											</Box>
										</TableCell>
										<TableCell>
											<Box className='cell-wrap'>
												<Typography variant='subtitle1'></Typography>
											</Box>
										</TableCell>
										{/* {employeeList &&
											employeeList.length > 0 &&
											employeeList.map((user: any, index: number) => ( */}
										<TableCell key={'index'}>
											<Box className='cell-wrap'>
												<Box className='user-info'>
													<Box className='user-info-details'>
														<Box className='user-img'>
															<Avatar>SG</Avatar>
														</Box>
														<Typography>{`Smrita Gupta`}</Typography>
														{/* {user?.firstName && user?.lastName && `${user?.firstName} ${user?.lastName}`.length > 22 ? (
															<Tooltip arrow title={`${user?.firstName} ${user?.lastName}`} aria-label='Email'>
																<Typography variant='h4'>
																	{`${user?.firstName} ${user?.lastName}`.substring(0, 22)}...
																</Typography>
															</Tooltip>
														) : (
															<Typography>{`${user?.firstName} ${user?.lastName}`}</Typography>
														)} */}
													</Box>
												</Box>
											</Box>
										</TableCell>
										{/* ))} */}
									</TableRow>
								</TableHead>
								<TableBody>
									<Fragment>
										<TableRow className='assessment-ques-header'>
											<TableCell colSpan={1 + 2}>
												{/* colSpan={employeeList.length + 2} */}
												<TableRow>
													<TableCell>
														<Box className='cell-wrap'>
															<Typography variant='subtitle1'>Performance Evaluation Questions</Typography>
														</Box>
													</TableCell>
												</TableRow>
											</TableCell>
										</TableRow>
										<TableRow className='assessment-ques-list'>
											<TableCell colSpan={1 + 2}>
												{/* colSpan={employeeList.length + 2} */}
												<Table style={{ width: '100%' }}>
													{/* {questionList?.ratingQuestions &&
														questionList?.ratingQuestions.length &&
														questionList.ratingQuestions.map((question: any, index: number) => ( */}
													<>
														<TableRow key={'index'} className='assessment-ques-row'>
															<TableCell>
																<Box className='cell-wrap'>
																	<Typography className='assessment-preview-index'>{'index' + 1}</Typography>
																</Box>
															</TableCell>
															<TableCell>
																<Box className='cell-wrap'>
																	<Typography>{'question'}</Typography>
																</Box>
															</TableCell>

															{/* {multipleAssessResponse.length > 0 &&
																multipleAssessResponse.map((values: any, questionIndex: number) => ( */}
															<TableCell>
																<Box className='cell-wrap'>
																	{/* {values.employeeAssessmentQuestionResponse.map(
																				(item: any, indexRating: number) =>
																					question.performanceRoleLinkedFormDetailsId ===
																						item.performanceRoleLinkedFormDetailsId && ( */}
																	<Box className='assessment-rating-box'>
																		<Rating
																			name={'rating'}
																			//value={item.ratingValue}
																			precision={1}
																			size='large'
																			icon={<StarFilledIcon />}
																			emptyIcon={<StarBorderIcon />}
																			// onChange={(e, value) => {
																			// 	handleUpdateRating(e, value, item, questionIndex, indexRating);
																			// 	setIsFormEdited(true);
																			// }}
																			//disabled={performanceCycle.status === 3}
																		/>
																		{/* {item.ratingValue !== null && ( */}
																		<Typography variant='h6'>
																			{/* {getRatingDetails(item.ratingValue)} */}
																			'Rating Value'
																		</Typography>
																		{/* )} */}
																	</Box>
																	{/* )
																			)} */}
																</Box>
															</TableCell>
															{/* ))} */}
														</TableRow>
														<TableRow>
															{/* colSpan={employeeList.length + 2} */}
															<TableCell colSpan={1 + 2} className='row-space'></TableCell>
														</TableRow>
													</>
													{/* ))} */}
												</Table>
											</TableCell>
										</TableRow>
										{/* {questionList?.feedbackQuestions && questionList?.feedbackQuestions.length > 0 && ( */}
										<>
											<TableRow className='assessment-ques-header'>
												{/* colSpan={employeeList.length + 2} */}
												<TableCell colSpan={1 + 2}>
													<TableRow>
														<TableCell>
															<Box className='cell-wrap'>
																<Typography variant='subtitle1'>Performance Feedback Questions</Typography>
															</Box>
														</TableCell>
													</TableRow>
												</TableCell>
											</TableRow>
											<TableRow className='assessment-ques-list'>
												<TableCell colSpan={1 + 2}>
													{/* colSpan={employeeList.length + 2} */}
													<Table style={{ width: '100%' }}>
														{/* {questionList?.feedbackQuestions &&
															questionList?.feedbackQuestions.length &&
															questionList?.feedbackQuestions.map((question: any, index: number) => ( */}
														<>
															<TableRow key={'index'} className='assessment-ques-row'>
																<TableCell>
																	<Box className='cell-wrap'>
																		<Typography className='assessment-preview-index'>{'index' + 1}</Typography>
																	</Box>
																</TableCell>
																<TableCell>
																	<Box className='cell-wrap'>
																		<Typography>{'question.'}</Typography>
																	</Box>
																</TableCell>
																{/* {multipleAssessResponse.length > 0 &&
																	multipleAssessResponse.map((values: any, questionIndex: number) => ( */}
																<TableCell>
																	<Box className='cell-wrap'>
																		{/* {values.employeeAssessmentQuestionResponse.map(
																					(item: any, indexRating: number) =>
																						question.performanceRoleLinkedFormDetailsId ===
																							item.performanceRoleLinkedFormDetailsId && ( */}
																		<TextareaAutosize
																			className='response-input-field'
																			aria-label='minimum height'
																			minRows={3}
																			placeholder='Write your response'
																			// onChange={(e) =>
																			// 	handleFeedbackUpdate(e, e.target.value, item, questionIndex, indexRating)
																			// }
																			// onBlur={(e) =>
																			// 	handleUpdateRating(
																			// 		e,
																			// 		e.target.value,
																			// 		item,
																			// 		questionIndex,
																			// 		indexRating,
																			// 		'feedback'
																			// 	)
																			// }
																			//name={'feedback' + indexRating}
																			//value={item.ratingValue}
																			//disabled={performanceCycle.status === 3}
																		/>
																		{/* )
																				)} */}
																	</Box>
																</TableCell>
																{/* ))} */}
															</TableRow>
															<TableRow>
																<TableCell colSpan={1 + 2} className='row-space'></TableCell>
																{/* colSpan={employeeList.length + 2} */}
															</TableRow>
														</>
														{/* ))} */}
													</Table>
												</TableCell>
											</TableRow>
										</>
										{/* )} */}
									</Fragment>
								</TableBody>
							</Table>
						</TableContainer>
						<Box className='assessment-table-footer'>
							<Box className='assessment-notes-txt'>
								<Typography variant='h6' className='font-weight-normal'>
									{t('Note: You can not modify your responses after submitting.')}
								</Typography>
								<Typography variant='h6' className='font-weight-normal'>
									{t('Your manager and HR will be able to see your assessment responses.')}
								</Typography>
							</Box>
							<Box className='assessment-footer-action'>
								<OKRButton
									// disabled={!isFormEdited}
									// handleClick={(e) => handleSubmitAssessment('save')}
									className='btn-link'
									icon={<DraftIcon />}
									id={'btn-save'}
									text={t('saveSubmitLater')}
								/>
								<OKRButton
									// disabled={!validData}
									// handleClick={(e) => handleSubmitAssessment('submit')}
									className='btn-primary'
									id={'btn-save'}
									text={'Submit'}
									// buttonType={'disableButtonTooltip'}
									//title={!validData && t('validateAssessment')}
								/>
							</Box>
						</Box>
					</Box>
				</Box>
				{/* )} */}
			</div>
		</>
	);
};
