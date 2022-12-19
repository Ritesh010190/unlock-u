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
	Typography,
} from '@material-ui/core';
import '../../../styles/pages/perform/performanceAssessment.scss';
import '../../../styles/pages/perform/my-teams-assessment.scss';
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
					<TableContainer className='assessment-ques-list'>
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
									<TableRow>
										<TableCell colSpan={2}>
											<TableRow className='assessment-ques-row'>
												<TableCell>
													<Box className='cell-wrap'>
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
										</TableCell>
									</TableRow>
								</Fragment>
							</TableBody>
						</Table>
					</TableContainer>
					<Box className='assessment-footer-action'>
						<Typography variant='h6' className='font-weight-normal'>
							Note: Your team members will be able to see final rating.
						</Typography>
						<OKRButton className='btn-primary' id={'btn-save'} text={'Submit'} />
					</Box>
				</Box>
			</Box>
		</>
	);
};
