import React, { useState, useEffect, Fragment } from 'react';
import {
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
import { AlertInfoIcon } from '../../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';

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
				{/* <TableContainer>
					<Table>
						<TableHead>
							<TableRow>
								<TableCell>
									<Box className='cell-wrap'>Title 1</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 2</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 3</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 4</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 5</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 6</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 7</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 8</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 9</Box>
								</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							<TableRow>
								<TableCell>First Title</TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
							</TableRow>
							<TableRow>
								<TableCell>
									<Box className='cell-wrap'>Title 1</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 2</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 3</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 4</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 5</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 6</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 7</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 8</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 9</Box>
								</TableCell>
							</TableRow>
							<TableRow>
								<TableCell>Second Title</TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
							</TableRow>
							<TableRow>
								<TableCell>
									<Box className='cell-wrap'>Title 1</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 2</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 3</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 4</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 5</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 6</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 7</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 8</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 9</Box>
								</TableCell>
							</TableRow>
							<TableRow>
								<TableCell>Third Title</TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
							</TableRow>
							<TableRow>
								<TableCell>
									<Box className='cell-wrap'>Title 1</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 2</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 3</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 4</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 5</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 6</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 7</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 8</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 9</Box>
								</TableCell>
							</TableRow>
							<TableRow>
								<TableCell>Fourth Title</TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
								<TableCell></TableCell>
							</TableRow>
							<TableRow>
								<TableCell>
									<Box className='cell-wrap'>Title 1</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 2</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 3</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 4</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 5</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 6</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 7</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 8</Box>
								</TableCell>
								<TableCell>
									<Box className='cell-wrap'>Title 9</Box>
								</TableCell>
							</TableRow>
						</TableBody>
					</Table>
				</TableContainer> */}
				<TableContainer className='assessment-ques-list roles-listing'>
					<Table stickyHeader aria-label='Assessment table'>
						{/* <TableHead>
							<TableRow>
								<TableCell align='center'>
									<Box className='cell-wrap'></Box>
								</TableCell>
								<TableCell align='center'>
									<Box className='cell-wrap'></Box>
								</TableCell>
							</TableRow>
						</TableHead> */}
						<TableBody>
							<TableRow>
								<TableCell>
									<Box className='assessment-table-tbody'>
										<Table>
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
				</TableContainer>
			</Box>
		</>
	);
};
