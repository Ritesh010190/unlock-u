import React, { useState, useEffect, Fragment } from 'react';
import {
	Avatar,
	Box,
	Button,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	TextareaAutosize,
	Typography,
} from '@material-ui/core';
import '../../../styles/pages/perform/performanceAssessment.scss';
import { AlertInfoIcon } from '../../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { BottomArrowIcon } from '../../../config/svg/CommonSvgIcon';
import { Rating } from '@material-ui/lab';
import { StarBorderIcon, StarFilledIcon } from '../../../config/svg/RatingSvg';

export const AssessmentQuestion = (props: any) => {
	const { t } = useTranslation();
	return (
		<>
			<Box className='perform-assess-head'>
				<Box className='perform-assess-head-left'>
					<Typography variant='h2'>Self Assessment</Typography>
					<Typography className='alert-text' variant='h6'>
						<AlertInfoIcon /> {t('daysRemaining', { totalDays: `7` })}
					</Typography>
				</Box>
				<Box className='perform-assess-head-right'></Box>
			</Box>
			<Box className='perform-assess-content-area'>
				{/* <TableContainer className='assessment-ques-list'>
					<Table stickyHeader aria-label='Assessment table'>
						<TableHead>
							<TableRow>
								<TableCell align='center'>
									<Box className='cell-wrap'></Box>
								</TableCell>
								<TableCell align='center'>
									<Box className='cell-wrap'></Box>
								</TableCell>
							</TableRow>
						</TableHead> 
						<TableBody>
							<TableRow>
								<TableCell>
									<Box className='assessment-ques-table-outer'>
										<Table className='team-assessment-listing assessment-listing-grey-bg'>
											<TableBody>
												<Fragment>
													<TableRow hover>
														<TableCell>
															<Box className='cell-wrap'>
																<Typography variant='body1'>Performance Evaluation Questions</Typography>
															</Box>
														</TableCell>
														<TableCell>
															<Box className='cell-wrap'></Box>
														</TableCell>
														<TableCell>
															<Box className='cell-wrap'></Box>
														</TableCell>
														<TableCell>
															<Box className='cell-wrap'></Box>
														</TableCell>
														<TableCell>
															<Box className='cell-wrap'></Box>
														</TableCell>
														<TableCell>
															<Box className='cell-wrap'></Box>
														</TableCell>
														<TableCell>
															<Box className='cell-wrap'></Box>
														</TableCell>
														<TableCell>
															<Box className='cell-wrap'></Box>
														</TableCell>
														<TableCell>
															<Box className='cell-wrap'></Box>
														</TableCell>
													</TableRow>
													<TableRow>
														<TableCell colSpan={9}>
															<TableRow>
																<TableCell>
																	<Box className='cell-wrap'>
																		<Box className='assessment-ques'>
																			<Typography className='assessment-preview-index'>1</Typography>
																			<Typography variant='body1'>
																				I possess and apply the expertise, experience, and background to achieve solid
																				results.{' '}
																			</Typography>
																		</Box>
																	</Box>
																</TableCell>
																<TableCell align='center'>
																	<Box className='cell-wrap'>Rating * * * * *</Box>
																</TableCell>
																<TableCell>
																	<Box className='cell-wrap'></Box>
																</TableCell>
																<TableCell>
																	<Box className='cell-wrap'></Box>
																</TableCell>
																<TableCell>
																	<Box className='cell-wrap'></Box>
																</TableCell>
																<TableCell>
																	<Box className='cell-wrap'></Box>
																</TableCell>
																<TableCell>
																	<Box className='cell-wrap'></Box>
																</TableCell>
																<TableCell>
																	<Box className='cell-wrap'></Box>
																</TableCell>
																<TableCell>
																	<Box className='cell-wrap'></Box>
																</TableCell>
															</TableRow>
														</TableCell>
													</TableRow>
													<TableRow>
														<TableCell colSpan={9}>
															<TableRow>
																<TableCell>
																	<Box className='cell-wrap'>
																		<Box className='assessment-ques'>
																			<Typography className='assessment-preview-index'>2</Typography>
																			<Typography variant='body1'>
																				I possess and apply the expertise, experience, and background to achieve solid
																				results.{' '}
																			</Typography>
																		</Box>
																	</Box>
																</TableCell>
																<TableCell align='center'>
																	<Box className='cell-wrap'>Rating * * * * *</Box>
																</TableCell>
																<TableCell>
																	<Box className='cell-wrap'></Box>
																</TableCell>
																<TableCell>
																	<Box className='cell-wrap'></Box>
																</TableCell>
																<TableCell>
																	<Box className='cell-wrap'></Box>
																</TableCell>
																<TableCell>
																	<Box className='cell-wrap'></Box>
																</TableCell>
																<TableCell>
																	<Box className='cell-wrap'></Box>
																</TableCell>
																<TableCell>
																	<Box className='cell-wrap'></Box>
																</TableCell>
																<TableCell>
																	<Box className='cell-wrap'></Box>
																</TableCell>
															</TableRow>
														</TableCell>
													</TableRow>
												</Fragment>
											</TableBody>
										</Table>
									</Box>
								</TableCell>
							</TableRow>
						</TableBody>
					</Table>
				</TableContainer> */}
				<Box className='assessment-ques-list-area'>
					<TableContainer>
						<Table>
							<TableBody>
								<Fragment>
									<TableRow className='assessment-ques-header'>
										<TableCell>
											<Box className='cell-wrap'>
												<Typography variant='subtitle1'>Performance Evaluation Questions</Typography>
											</Box>
										</TableCell>
										<TableCell>
											<Box className='cell-wrap'></Box>
										</TableCell>
									</TableRow>
									<TableRow className='assessment-ques-list'>
										<TableCell colSpan={2}>
											<TableRow className='assessment-ques-row'>
												<TableCell>
													<Box className='cell-wrap'>
														<Typography className='assessment-preview-index'>1</Typography>
														<Typography>
															I possess and apply the expertise, experience, and background to achieve solid results.{' '}
														</Typography>
													</Box>
												</TableCell>
												<TableCell>
													<Box className='cell-wrap'>
														<Box className='assessment-rating-box'>
															<Rating
																name='assessment-rating'
																size='large'
																icon={<StarFilledIcon />}
																emptyIcon={<StarBorderIcon />}
															/>
														</Box>
													</Box>
												</TableCell>
											</TableRow>
											<TableRow>
												<TableCell colSpan={2} className='row-space'></TableCell>
											</TableRow>
											<TableRow className='assessment-ques-row'>
												<TableCell>
													<Box className='cell-wrap'>
														<Typography className='assessment-preview-index'>2</Typography>
														<Typography>I work effectively and efficiently.</Typography>
													</Box>
												</TableCell>
												<TableCell>
													<Box className='cell-wrap'>
														<Box className='assessment-rating-box'>
															<Rating
																name='assessment-rating'
																size='large'
																icon={<StarFilledIcon />}
																emptyIcon={<StarBorderIcon />}
															/>
														</Box>
													</Box>
												</TableCell>
											</TableRow>
											<TableRow>
												<TableCell colSpan={2} className='row-space'></TableCell>
											</TableRow>
											<TableRow className='assessment-ques-row'>
												<TableCell>
													<Box className='cell-wrap'>
														<Typography className='assessment-preview-index'>3</Typography>
														<Typography>
															I demonstrate the aptitude and competence to carry out my job responsibilities.
														</Typography>
													</Box>
												</TableCell>
												<TableCell>
													<Box className='cell-wrap'>
														<Box className='assessment-rating-box'>
															<Rating
																name='assessment-rating'
																size='large'
																icon={<StarFilledIcon />}
																emptyIcon={<StarBorderIcon />}
															/>
														</Box>
													</Box>
												</TableCell>
											</TableRow>
											<TableRow>
												<TableCell colSpan={2} className='row-space'></TableCell>
											</TableRow>
											<TableRow className='assessment-ques-row'>
												<TableCell>
													<Box className='cell-wrap'>
														<Typography className='assessment-preview-index'>4</Typography>
														<Typography>I am flexible and receptive regarding new ideas and approaches.</Typography>
													</Box>
												</TableCell>
												<TableCell>
													<Box className='cell-wrap'>
														<Box className='assessment-rating-box'>
															<Rating
																name='assessment-rating'
																size='large'
																icon={<StarFilledIcon />}
																emptyIcon={<StarBorderIcon />}
															/>
														</Box>
													</Box>
												</TableCell>
											</TableRow>
											<TableRow>
												<TableCell colSpan={2} className='row-space'></TableCell>
											</TableRow>
										</TableCell>
									</TableRow>
									<TableRow className='assessment-ques-header'>
										<TableCell>
											<Box className='cell-wrap'>
												<Typography variant='subtitle1'>Performance Feedback Questions</Typography>
											</Box>
										</TableCell>
										<TableCell>
											<Box className='cell-wrap'></Box>
										</TableCell>
									</TableRow>
									<TableRow className='assessment-ques-list'>
										<TableCell colSpan={2}>
											<TableRow className='assessment-ques-row'>
												<TableCell>
													<Box className='cell-wrap'>
														<Typography className='assessment-preview-index'>1</Typography>
														<Typography>
															What do I do that is most/least helpful for you when it comes to completing your work?
														</Typography>
													</Box>
												</TableCell>
												<TableCell>
													<Box className='cell-wrap'>
														<TextareaAutosize
															className='response-input-field'
															aria-label='minimum height'
															minRows={3}
															readOnly={true}
															disabled={true}
															placeholder='Write your response'
														/>
													</Box>
												</TableCell>
											</TableRow>
											<TableRow>
												<TableCell colSpan={2} className='row-space'></TableCell>
											</TableRow>
											<TableRow className='assessment-ques-row'>
												<TableCell>
													<Box className='cell-wrap'>
														<Typography className='assessment-preview-index'>2</Typography>
														<Typography>What can we do to improve our relationship?</Typography>
													</Box>
												</TableCell>
												<TableCell>
													<Box className='cell-wrap'>
														<TextareaAutosize
															className='response-input-field'
															aria-label='minimum height'
															minRows={3}
															readOnly={true}
															disabled={true}
															placeholder='Write your response'
														/>
													</Box>
												</TableCell>
											</TableRow>
											<TableRow>
												<TableCell colSpan={2} className='row-space'></TableCell>
											</TableRow>
											<TableRow className='assessment-ques-row'>
												<TableCell>
													<Box className='cell-wrap'>
														<Typography className='assessment-preview-index'>3</Typography>
														<Typography>
															Do you cultivate positive relationships? How willing are you to learn from others? Do you
															recognize how personal behaviors and emotions impact others?
														</Typography>
													</Box>
												</TableCell>
												<TableCell>
													<Box className='cell-wrap'>
														<TextareaAutosize
															className='response-input-field'
															aria-label='minimum height'
															minRows={3}
															readOnly={true}
															disabled={true}
															placeholder='Write your response'
														/>
													</Box>
												</TableCell>
											</TableRow>
											<TableRow>
												<TableCell colSpan={2} className='row-space'></TableCell>
											</TableRow>
											<TableRow className='assessment-ques-row'>
												<TableCell>
													<Box className='cell-wrap'>
														<Typography className='assessment-preview-index'>4</Typography>
														<Typography>
															Do you convey your thoughts clearly and respectfully? Do you demonstrate effective
															listening skills?
														</Typography>
													</Box>
												</TableCell>
												<TableCell>
													<Box className='cell-wrap'>
														<TextareaAutosize
															className='response-input-field'
															aria-label='minimum height'
															minRows={3}
															readOnly={true}
															disabled={true}
															placeholder='Write your response'
														/>
													</Box>
												</TableCell>
											</TableRow>
											<TableRow>
												<TableCell colSpan={2} className='row-space'></TableCell>
											</TableRow>
										</TableCell>
									</TableRow>
								</Fragment>
							</TableBody>
						</Table>
					</TableContainer>
					<Box className='assessment-footer-action'>
						<Typography variant='h6' className='font-weight-normal'>
							Note: You can modify your responses multiple before submitting. Your manager and HR will be able to see
							your assessment responses..
						</Typography>
						<OKRButton className='btn-primary' id={'btn-save'} text={'Submit'} />
					</Box>
				</Box>
			</Box>
		</>
	);
};
