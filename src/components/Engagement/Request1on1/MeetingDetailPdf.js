import React, { Fragment, useState, useEffect } from 'react';
import { Page, Text, View, Image, Document, Font } from '@react-pdf/renderer';
import { useTranslation } from 'react-i18next';
import OKR_LOGO from '../../../images/unlock-talent.png';
import OKR_Profile_Pic from '../../../images/pdf-user.png';
import Created_Date from '../../../images/created-date.png';

import {
	getMonthDateYearTime,
	getPriorityIcon,
	getPriorityName,
	getUserDetails,
	getUserName,
} from '../../../config/utils';

import { styles } from './MeetingDetailPdfStyle';
import Html from 'react-pdf-html';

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
export function MeetingDetailPdf(props) {
	const { data } = props;
	const { t } = useTranslation();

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
								<Text style={styles.meeting_title_text}>{t('titleLabel')}</Text>
								<View style={styles.meeting_title_wrap}>
									<Text style={styles.meeting_title_content}>{data?.oneToOneTitle}</Text>
								</View>
							</View>
							<View style={styles.meeting_agenda}>
								<Text style={styles.meeting_title_text}>{t('agendaLabel')}</Text>
								<View style={styles.meeting_agenda_wrap}>
									{data?.oneToOneRemark ? (
										<Html stylesheet={styles}>{data?.oneToOneRemark}</Html>
									) : (
										<Text style={styles.not_agenda}>{t('noAgendaMentioned')}</Text>
									)}
								</View>
							</View>
						</View>
						<View style={styles.meeting_section}>
							<View style={styles.meeting_content_head}>
								<View style={styles.meeting_col2}>
									<View style={styles.profile_details}>
										{Boolean(data?.loggedInEmployee?.imagePath) && data?.loggedInEmployee?.imagePath.trim() !== '' ? (
											<Image style={styles.user_image} source={getSource(data?.loggedInEmployee?.imagePath, 1)} />
										) : (
											<View style={styles.user_initial}>
												<Text style={styles.user_initial_name}>
													{getUserName({
														fullName: data?.loggedInEmployee?.employeeName,
														firstName: '',
														lastName: '',
													})}
												</Text>
											</View>
										)}
										<View style={styles.profile_info}>
											<Text style={styles.user_name}>{data?.loggedInEmployee?.employeeName}</Text>
										</View>
										<View style={styles.profile_owner}>
											<Text style={styles.profile_owner_name}>{t('mySelfTab')}</Text>
										</View>
									</View>
								</View>
							</View>
							<View style={styles.meeting_content}>
								<View style={styles.meeting_col2}>
									<View style={styles.meeting_notes}>
										<Text style={styles.meeting_title_text}>{t('tasksLabel')}</Text>
										<View style={styles.meeting_notes_inner}>
											<View style={styles.meeting_notes_inner_wrap}>
												{data?.loggedInEmployeeTasks.map((task) => (
													<View key={task.taskId} style={styles.task_row}>
														<Text>{task.taskName}</Text>
														<View style={styles.task_action}>
															{/* <View style={styles.task_action_col}>
																<Text>{task?.priority ? task?.priority : ''}</Text>
															</View>
															<View style={styles.task_action_col}>
																<Image style={styles.action_icon} source={getSource(Created_Date, 0)} />
																<Text>{task?.createdOn ? getMonthDateYearTime(task?.createdOn) : ''}</Text>
															</View>
															<View style={styles.task_action_col}>
																<Image style={styles.action_icon} source={getSource(Created_Date, 0)} />
																<Text>{task?.dueDate ? getMonthDateYearTime(task?.dueDate) : ''}</Text>
															</View>
															<View style={styles.task_action_col}>
																<Image style={styles.action_icon} source={getSource(Created_Date, 0)} />
																<Text>{task?.completeDate ? getMonthDateYearTime(task?.completeDate) : ''}</Text>
															</View> */}
															<View style={styles.task_action_top}>
																{task?.priority && (
																	<View style={styles.task_action_col}>
																		<Text style={styles.task_action_label}>Priority: </Text>
																		<Text style={styles.task_action_label_txt}>
																			{task?.priority ? task?.priority : ''},
																		</Text>
																	</View>
																)}
																{task?.createdOn && (
																	<View style={styles.task_action_col}>
																		<Text style={styles.task_action_label}>Created On: </Text>
																		<Text style={styles.task_action_label_txt}>
																			{task?.createdOn ? getMonthDateYearTime(task?.createdOn) : ''},
																		</Text>
																	</View>
																)}
																{task?.dueDate && (
																	<View style={styles.task_action_col}>
																		<Text style={styles.task_action_label}>Due On: </Text>
																		<Text style={styles.task_action_label_txt}>
																			{task?.dueDate ? getMonthDateYearTime(task?.dueDate) : ''},
																		</Text>
																	</View>
																)}
																{task?.completeDate && (
																	<View style={styles.task_action_col}>
																		<Text style={styles.task_action_label}>Complete Date: </Text>
																		<Text style={styles.task_action_label_txt}>
																			{task?.completeDate ? getMonthDateYearTime(task?.completeDate) : ''}
																		</Text>
																	</View>
																)}
															</View>
															<View style={styles.task_action_top}>
																<View style={styles.task_action_col}>
																	<Text style={styles.task_action_label}>Assigned By: </Text>
																	<Text style={styles.task_action_label_txt}>
																		{task?.assignedBy?.firstName
																			? task?.assignedBy?.firstName + task?.assignedBy?.lastName
																			: ''}
																	</Text>
																</View>
																<View style={styles.task_action_col}>
																	<Text style={styles.task_action_label}>Assigned To: </Text>
																	<Text style={styles.task_action_label_txt}>
																		{task?.assignedTo?.firstName
																			? task?.assignedTo?.firstName + task?.assignedTo?.lastName
																			: ''}
																	</Text>
																</View>
															</View>
														</View>
													</View>
												))}
											</View>
										</View>
									</View>
									<View style={styles.meeting_notes}>
										<Text style={styles.meeting_title_text}>{t('notesLabel')}</Text>
										<View style={styles.meeting_notes_inner}>
											<View style={styles.meeting_notes_inner_wrap}>
												{data?.loggedInEmployeeNotes ? (
													<Html stylesheet={styles}>{data?.loggedInEmployeeNotes?.description}</Html>
												) : (
													<Text style={styles.not_found}>{t('There are no Notes yet.')}</Text>
												)}
											</View>
										</View>
									</View>
									<View style={styles.private_notes}>
										<Text style={styles.meeting_title_text}>{t('privateNotes')}</Text>
										<View style={styles.meeting_notes_inner}>
											<View style={styles.meeting_notes_inner_wrap}>
												{data?.loggedInPrivateEmployeeNotes ? (
													<Html stylesheet={styles}>{data?.loggedInPrivateEmployeeNotes?.description}</Html>
												) : (
													<Text style={styles.not_found}>{t('There are no Private Notes yet.')}</Text>
												)}
											</View>
										</View>
									</View>
								</View>
							</View>
						</View>
						<View style={styles.meeting_section}>
							<View style={styles.meeting_content_head}>
								<View style={styles.meeting_col2}>
									<View style={styles.profile_details}>
										{Boolean(data?.otherEmployee?.imagePath) && data?.otherEmployee?.imagePath.trim() !== '' ? (
											<Image style={styles.user_image} source={getSource(data?.otherEmployee?.imagePath, 1)} />
										) : (
											<View style={styles.user_initial}>
												<Text style={styles.user_initial_name}>
													{getUserName({
														fullName: data?.otherEmployee?.employeeName,
														firstName: '',
														lastName: '',
													})}
												</Text>
											</View>
										)}
										<View style={styles.profile_info}>
											<Text style={styles.user_name}>{data?.otherEmployee?.employeeName}</Text>
										</View>
									</View>
								</View>
							</View>
							<View style={styles.meeting_content}>
								<View style={styles.meeting_col2}>
									<View style={styles.other_meeting_notes}>
										<Text style={styles.meeting_title_text}>{t('notesLabel')}</Text>
										<View style={styles.meeting_notes_inner}>
											<View style={styles.meeting_notes_inner_wrap}>
												{data?.otherEmployeeNotes ? (
													<Html stylesheet={styles}>{data?.otherEmployeeNotes?.description}</Html>
												) : (
													<Text style={styles.not_found}>{t('There are no Notes yet.')}</Text>
												)}
											</View>
										</View>
									</View>
								</View>
							</View>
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
