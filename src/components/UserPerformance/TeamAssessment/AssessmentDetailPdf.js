import React, { Fragment, useState, useEffect } from 'react';
import { Page, Text, View, Image, Document, Font } from '@react-pdf/renderer';
import { useTranslation } from 'react-i18next';
import OKR_LOGO from '../../../images/unlocku-new-logo.png';
import OKR_Profile_Pic from '../../../images/pdf-user.png';
import RobotoRegular from '../../../fonts/Roboto-Regular.ttf';
import {
	getMonthDateYearTime,
	getPriorityIcon,
	getPriorityName,
	getUserDetails,
	getUserName,
	formatNumberWithCommas,
} from '../../../config/utils';

import { styles } from './AssessmentDetailPdfStyle';
import Html from 'react-pdf-html';
import { Enums } from '../../../config/enums';

// Register font
Font.register({
	family: 'Roboto',
	src: RobotoRegular,
});

const getSource = (imagePath, type) =>
	type === 1
		? {
				uri: imagePath,
				method: 'GET',
		  }
		: imagePath;
// const html = `
// <p>vdsdsdsffsdf</p><p>&nbsp;</p><p><strong>sasas</strong></p><p><i>asasasa</i></p><p><a target="_blank" rel="noopener noreferrer" href="http://SDSADSD">http://SDSADSD</a></p><ul style="list-style-type:circle;"><li>FDF</li><li>JKJHK</li></ul><p>&nbsp;</p><ol style="list-style-type:lower-latin;"><li>DFSD</li><li>LK;</li><li>&nbsp;</li></ol>
// 		`;
export function AssessmentDetailPdf(props) {
	const { data } = props;
	const { t } = useTranslation();
	const rowCount = data?.selfAssessment?.length;
	const rowOtherCount = data?.managerAssessment?.length;
	const rowOkrCount = data?.performanceOkr?.length;

	return (
		<Fragment>
			<Document>
				<Page size='A4' style={styles.page} wrap>
					<View style={styles.page_wrap}>
						<View fixed style={styles.header_top}>
							<Image style={styles.okr_logo} source={getSource(OKR_LOGO, 0)} />
						</View>
						<View style={styles.header_middle}>
							<View style={styles.meeting_title}>
								<Text style={styles.meeting_title_text}>{'Employee Name'}</Text>
								<View style={styles.meeting_title_wrap}>
									<Text style={styles.meeting_title_content}>
										{`${data.selfAssessment?.employeeDetailsResponse?.firstName} ${data.selfAssessment?.employeeDetailsResponse?.lastName}`}
									</Text>
								</View>
							</View>
							<View style={styles.nature_of_meeting}>
								<Text style={styles.meeting_title_text}>{'Email ID'}</Text>
								<View style={styles.meeting_title_wrap}>
									<Text style={styles.meeting_title_content}>
										{data.selfAssessment?.employeeDetailsResponse?.emailId
											? data.selfAssessment?.employeeDetailsResponse?.emailId
											: '--'}{' '}
									</Text>
								</View>
							</View>
							<View style={styles.meeting_link}>
								<Text style={styles.meeting_title_text}>{'Employee ID'}</Text>
								<View style={styles.meeting_title_wrap}>
									<Text style={styles.meeting_title_content}>
										{data.selfAssessment?.employeeDetailsResponse?.employeeCode
											? data.selfAssessment?.employeeDetailsResponse?.employeeCode
											: '--'}
									</Text>
								</View>
							</View>
							<View style={styles.meeting_link}>
								<Text style={styles.meeting_title_text}>{'Joining Date'}</Text>
								<View style={styles.meeting_title_wrap}>
									<Text style={styles.meeting_title_content}>
										{data.selfAssessment?.employeeDetailsResponse?.joiningDate
											? getMonthDateYearTime(data.selfAssessment?.employeeDetailsResponse?.joiningDate)
											: '--'}
									</Text>
								</View>
							</View>
							<View style={styles.meeting_link}>
								<Text style={styles.meeting_title_text}>{'Designation'}</Text>
								<View style={styles.meeting_title_wrap}>
									<Text style={styles.meeting_title_content}>
										{data.selfAssessment?.employeeDetailsResponse?.designation
											? data.selfAssessment?.employeeDetailsResponse?.designation
											: '--'}
									</Text>
								</View>
							</View>
							<View style={styles.meeting_link}>
								<Text style={styles.meeting_title_text}>{'Reporting Manager'}</Text>
								<View style={styles.meeting_title_wrap}>
									<Text style={styles.meeting_title_content}>
										{data.selfAssessment?.employeeDetailsResponse?.reportingManagerName
											? data.selfAssessment?.employeeDetailsResponse?.reportingManagerName
											: '--'}
									</Text>
								</View>
							</View>
							<View style={styles.meeting_link}>
								<Text style={styles.meeting_title_text}>{'Department'}</Text>
								<View style={styles.meeting_title_wrap}>
									<Text style={styles.meeting_title_content}>
										{data.selfAssessment?.employeeDetailsResponse?.department
											? data.selfAssessment?.employeeDetailsResponse?.department
											: '--'}
									</Text>
								</View>
							</View>
							<View style={styles.meeting_link}>
								<Text style={styles.meeting_title_text}>{'Grade'}</Text>
								<View style={styles.meeting_title_wrap}>
									<Text style={styles.meeting_title_content}>
										{data.selfAssessment?.employeeDetailsResponse?.performanceRoleName
											? data.selfAssessment?.employeeDetailsResponse?.performanceRoleName
											: '--'}
									</Text>
								</View>
							</View>
						</View>

						<View style={styles.meeting_section} break>
							<View style={styles.meeting_content_head}>
								<Text style={styles.meeting_title_text}>{'My Assessment'}</Text>
							</View>
							{data.selfAssessment?.performanceRoleLinkedFormSection?.length > 0 &&
							data.selfAssessment?.status !== 0 ? (
								<View style={styles.meeting_notes}>
									<View style={styles.meeting_notes_inner}>
										<View style={styles.meeting_tasks_inner_wrap}>
											{data.selfAssessment?.performanceRoleLinkedFormSection?.map((task, index) => (
												<View style={[styles.sectionBackground]}>
													<Text style={styles.meeting_title_text}>{task.name}</Text>
													<Text style={styles.meeting_title_content}>{task.description}</Text>
													{task?.performanceRoleLinkedFormDetails?.map((item, index) => (
														<View style={styles.section}>
															<Text style={styles.question}>{item.questionsName}</Text>

															{item.ratingValue ? (
																item.questionsType === 4 ? (
																	<View style={styles.shortDescAnswer}>
																		<Html stylesheet={[styles]}>{item.ratingValue.replace(/figure/g, 'div')}</Html>
																	</View>
																) : (
																	<Text style={styles.answer}>{item.ratingValue.replace(/<\/?[^>]+>/gi, '')}</Text>
																)
															) : (
																<Text>--</Text>
															)}
															<Text style={styles.comments_title}>{'Comments'}</Text>
															{item.questionCommentBox ? (
																<Html stylesheet={styles}>{item.questionCommentBox.replace(/figure/g, 'div')}</Html>
															) : (
																// <Text style={styles.comments_text}>
																// 	{item.questionCommentBox.replace(/<\/?[^>]+>/gi, '')}
																// </Text>
																<Text>--</Text>
															)}
														</View>
													))}
												</View>
											))}
										</View>
									</View>
								</View>
							) : (
								<View style={styles.meeting_notes}>
									<View style={styles.meeting_notes_inner}>
										<View style={styles.meeting_tasks_inner_wrap}>
											<View style={styles.sectionBackground}>
												<Text style={styles.not_yet_submitted}>Not yet submitted</Text>
											</View>
										</View>
									</View>
								</View>
							)}
						</View>

						<View style={styles.meeting_section} break>
							<View style={styles.meeting_content_head}>
								<Text style={styles.meeting_title_text}>{'Manager Assessment'}</Text>
							</View>
							{data.managerAssessment?.performanceRoleLinkedFormSection?.length > 0 &&
							data.managerAssessment?.status !== 0 ? (
								<View style={styles.meeting_notes}>
									<View style={styles.meeting_notes_inner}>
										<View style={styles.meeting_tasks_inner_wrap}>
											{data.managerAssessment?.performanceRoleLinkedFormSection?.map((task, index) => (
												<View style={styles.meeting_tasks_inner_wrap}>
													<Text style={styles.meeting_title_text}>{task.name}</Text>
													<Text style={styles.meeting_title_content}>{task.description}</Text>
													{task?.performanceRoleLinkedFormDetails?.map((item, index) => (
														<View style={styles.section}>
															<Text style={styles.question}>{item.questionsName}</Text>

															{item.ratingValue ? (
																item.questionsType === 4 ? (
																	<View style={styles.shortDescAnswer}>
																		<Html stylesheet={styles}>{item.ratingValue.replace(/figure/g, 'div')}</Html>
																	</View>
																) : (
																	<Text style={styles.answer}>{item.ratingValue.replace(/<\/?[^>]+>/gi, '')}</Text>
																)
															) : (
																<Text>--</Text>
															)}
															<Text style={styles.comments_title}>{'Comments'}</Text>
															{item.questionCommentBox ? (
																<Html stylesheet={styles}>{item.questionCommentBox.replace(/figure/g, 'div')}</Html>
															) : (
																// <Text style={styles.comments_text}>
																// 	{item.questionCommentBox.replace(/<\/?[^>]+>/gi, '')}
																// </Text>
																<Text>--</Text>
															)}
														</View>
													))}
												</View>
											))}
										</View>
									</View>
								</View>
							) : (
								<View style={styles.meeting_notes}>
									<View style={styles.meeting_notes_inner}>
										<View style={styles.meeting_tasks_inner_wrap}>
											<View style={styles.sectionBackground}>
												<Text style={styles.not_yet_submitted}>Not yet submitted</Text>
											</View>
										</View>
									</View>
								</View>
							)}
						</View>

						<View style={styles.meeting_section} break>
							<View style={styles.meeting_content_head}>
								<Text style={styles.meeting_title_text}>{'Final Assessment'}</Text>
							</View>
							{data.finalRatingScoreResponse && data.finalRatingScoreResponse?.isPerformanceCycleDone ? (
								<View style={styles.meeting_notes}>
									<View style={styles.meeting_notes_inner}>
										<View style={styles.meeting_tasks_inner_wrap}>
											<View style={[styles.sectionBackground]}>
												<View style={styles.section}>
													{data.finalRatingScoreResponse?.finalScoreName ? (
														<Text style={styles.final_rating_value}>{data.finalRatingScoreResponse.questionsName}</Text>
													) : (
														<></>
													)}
													<Text style={styles.final_comments_title}>{'Comments'}</Text>
													{data.finalRatingScoreResponse?.finalScoreComment ? (
														<Html stylesheet={styles}>
															{data.finalRatingScoreResponse?.finalScoreComment.replace(/figure/g, 'div')}
														</Html>
													) : (
														// <Text style={styles.final_comments_text}>
														// 	{data.finalRatingScoreResponse?.finalScoreComment.replace(/<\/?[^>]+>/gi, '')}
														// </Text>
														<Text>--</Text>
													)}
												</View>
											</View>
										</View>
									</View>
								</View>
							) : (
								<View style={styles.meeting_notes}>
									<View style={styles.meeting_notes_inner}>
										<View style={styles.meeting_tasks_inner_wrap}>
											<View style={styles.sectionBackground}>
												<Text style={styles.not_yet_submitted}>Not yet submitted</Text>
											</View>
										</View>
									</View>
								</View>
							)}
						</View>

						<View style={styles.meeting_section} break>
							<View style={styles.meeting_content_head}>
								<Text style={styles.meeting_title_text}>{'Objectives & Key Results'}</Text>
							</View>
							{data.cycleDetails?.length > 0 ? (
								data.cycleDetails?.map((cycleData, index) => (
									<View style={styles.table}>
										<View style={styles.tableRow}>
											<View style={styles.tableColHeader}>
												<Text style={[styles.tableHeader, styles.tableCycleHeader]}>{cycleData.cycle}</Text>
											</View>
										</View>

										{/* Content Rows */}
										{cycleData.performanceOkrs?.length > 0 ? (
											cycleData.performanceOkrs?.map((item, index) => (
												<React.Fragment key={index}>
													{/* Objective Row */}
													<View style={styles.tableRow} breakInside='avoid'>
														<View style={[styles.tableCol, styles.tableColfull]}>
															<Text style={[styles.tableHeader]}>{item?.objectiveName}</Text>
														</View>
														<View style={[styles.tableColTwo]}>
															<Text style={[styles.tableHeader, styles.tableHeaderCenter]}>{item?.score}%</Text>
														</View>
													</View>
													<View style={styles.tableRow} breakInside='avoid'>
														<View style={[styles.tableCol, styles.tableColfull]}></View>
														<View style={styles.tableCol}>
															<Text style={styles.tableHeader}>Target</Text>
														</View>
														<View style={styles.tableCol}>
															<Text style={styles.tableHeader}>Actual</Text>
														</View>
													</View>

													{/* Key Results Rows */}
													{item.performanceKrs?.map((kr, index) => (
														<View style={styles.tableRow} breakInside='avoid'>
															<View style={[styles.tableCol, styles.tableColfull]}>
																<Text style={styles.tableCell}>{kr.keyResult}</Text>
																<View style={styles.tableKrDetails}>
																	<Text style={[styles.tableInnerCell, styles.tableInnerCellBold]}>End Date:</Text>
																	<Text style={styles.tableInnerCell}>{getMonthDateYearTime(kr.endDate)}</Text>
																	<Text style={styles.tableInnerCellSeparator}>|</Text>
																	<Text style={[styles.tableInnerCell, styles.tableInnerCellBold]}>Assigned By:</Text>
																	<Text style={styles.tableInnerCell}>{kr.assignedBy ? kr.assignedBy : '--'}</Text>
																	<Text style={styles.tableInnerCellSeparator}>|</Text>
																	<Text style={[styles.tableInnerCell, styles.tableInnerCellBold]}>Status:</Text>
																	<Text style={styles.tableInnerCell}>{kr.progress}</Text>
																</View>
															</View>
															<View style={styles.tableCol}>
																<Text style={[styles.tableCell, styles.tableCellCurrencyText]}>
																	{formatNumberWithCommas(kr.target)}
																</Text>
															</View>
															<View style={styles.tableCol}>
																<Text style={[styles.tableCell, styles.tableCellCurrencyText]}>
																	{formatNumberWithCommas(kr.score)}
																</Text>
															</View>
														</View>

														// <View style={styles.tableRow} key={index}>
														// 	<View style={styles.tableCol}>
														// 		<Text style={styles.inner_text_kr}>{kr.keyResult}</Text>
														// 		<Text style={styles.inner_text}>
														// 			<Text style={styles.inner_text_bold}>End Date :</Text>{' '}
														// 			{getMonthDateYearTime(kr.endDate)}{' '}
														// 			<Text style={styles.inner_text_bold}>Assigned By :</Text> {kr.score}{' '}
														// 			<Text style={styles.inner_text_bold}>Status :</Text> {kr.progress}
														// 		</Text>
														// 	</View>
														// 	<View style={styles.tableCol1}>
														// 		<Text>{kr.target}</Text>
														// 	</View>
														// 	<View style={styles.tableCol2}>
														// 		<Text>{kr.score}</Text>
														// 	</View>
														// </View>
													))}
													<View style={styles.tableRow}>
														<View style={styles.tableColFullBlank}></View>
													</View>
												</React.Fragment>
											))
										) : (
											<></>
										)}
									</View>
								))
							) : (
								<>
									<View style={styles.meeting_notes}>
										<View style={styles.meeting_notes_inner}>
											<View style={styles.meeting_tasks_inner_wrap}>
												<View style={styles.sectionBackground}>
													<Text style={styles.not_yet_submitted}>No OKRs created for the Assessment Period</Text>
												</View>
											</View>
										</View>
									</View>
								</>
							)}
						</View>
					</View>

					<Text
						style={styles.pageNumber}
						render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
						fixed
					/>
				</Page>
			</Document>
		</Fragment>
	);
}
