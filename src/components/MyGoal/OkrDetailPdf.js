import React, { Fragment } from 'react';
import { Page, Text, View, Image, Document, StyleSheet, Font } from '@react-pdf/renderer';
import OKR_LOGO from '../../images/Unlock-OKR-Logo.png';
import OKR_Profile_Pic from '../../images/dummy_profile_pic.jpg';
import { getQuarterStartEnd, createUUID } from '../../config/utils';

//Font.register({ family: 'Roboto', src: 'https://fonts.googleapis.com/css2?family=Roboto&display=swap' });

//Font.register({
//	family: 'Roboto',
//	src: 'https://github.com/google/fonts/raw/master/apache/roboto/static/Roboto-Regular.ttf',
//});
const styles = StyleSheet.create({
	page: {
		backgroundColor: '#eef5ff',
		paddingBottom: 35,
	},
	page_wrap: {
		paddingTop: 0,
		//	paddingBottom: 60,
		paddingHorizontal: 0,
		paddingLeft: 30,
		paddingRight: 30,
		borderTopWidth: 6,
		borderTopColor: '#39A3FA',
		borderTopStyle: 'solid',
	},
	users_info: {
		display: 'flex',
		justifyContent: 'flex-start',
		flexDirection: 'row',
		alignItems: 'center',
	},
	text1: {
		fontSize: 10,
		fontWeight: 300,
		color: '#626262',
		borderRightWidth: 1,
		borderRightColor: '#626262',
		borderRightStyle: 'solid',
		paddingRight: 5,
		marginRight: 5,
		//fontFamily: 'Roboto',
	},
	text2: {
		fontWeight: 'semibold',
		fontSize: 14,
	},
	text3: {
		fontWeight: 'semiBold',
		fontSize: 13,
	},
	text_last: {
		fontSize: 10,
		fontWeight: 300,
		color: '#626262',
		borderRightWidth: 0,
	},
	flex_content: {
		display: 'flex',
		justifyContent: 'space-between',
		flexDirection: 'row',
		alignItems: 'center',
	},
	header: {
		//backgroundColor: '#F4F4F4',
		paddingTop: 0,
		paddingBottom: 10,
		paddingLeft: 0,
		paddingRight: 0,
	},
	header_top: {
		display: 'flex',
		justifyContent: 'space-between',
		flexDirection: 'row',
		alignItems: 'center',
		paddingBottom: 30,
		paddingTop: 30,
	},
	okr_logo: {
		width: 122,
		//height: 28,
	},
	okr_period: {
		display: 'flex',
		justifyContent: 'flex-end',
		fontSize: 18,
		fontWeight: 'bold',
		color: '#292929',
	},
	header_bottom: {
		paddingBottom: 20,
		//display: 'flex',
		//flexDirection: 'row',
		//justifyContent: 'space-between',
		//alignItems: 'center',
	},
	profile_details: {
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'flex-start',
		alignItems: 'center',
	},
	user_image: {
		width: 140,
		height: 140,
		borderRadius: 140,
		marginRight: 25,
	},
	user_name: {
		fontWeight: 'normal',
		fontSize: 18,
		color: '#626262',
		paddingBottom: 3,
	},
	okr_avg_score: {
		width: 90,
		height: 90,
		backgroundColor: '#ffffff',
		borderRadius: 5,
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
	},
	avg_score: {
		fontWeight: 'bold',
		fontSize: 28,
		color: '#6A00FF',
	},
	sub_header: {
		//padding: 16,
		//backgroundColor: '#FFFFFF',
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		paddingBottom: 10,
	},
	sub_header_text2: {
		fontSize: 24,
		color: '#292929',
		fontWeight: 300,
	},
	pdf_content: {
		//padding: 16,
	},
	okr_details: {
		paddingBottom: 10,
	},
	okr_details_head: {
		paddingBottom: 10,
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	okr_details_list: {
		backgroundColor: '#FFFFFF',
		//borderWidth: 1,
		//borderStyle: 'solid',
		//borderColor: '#DADADA',
		borderRadius: 5,
		marginBottom: 20,
		paddingTop: 0,
		paddingBottom: 20,
		paddingRight: 20,
		paddingLeft: 20,
	},
	list_top: {
		paddingBottom: 20,
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'flex-start',
		//	borderBottom: 1,
		//borderStyle: 'solid',
		//borderColor: '#DADADA',
		//backgroundColor: '#e2e2f5',
		fontSize: 16,
		color: '#626262',
		paddingTop: 20,
		//paddingLeft: 20,
		//paddingRight: 20,
	},
	button: {
		backgroundColor: '#6a00ff',
		color: '#ffffff',
		paddingLeft: 12,
		paddingRight: 12,
		paddingBottom: 5,
		paddingTop: 5,
		borderRadius: 5,
		fontSize: 12,
	},
	list_bottom: {},
	list_key_result: {
		paddingLeft: 20,
		paddingRight: 0,
		borderLeftWidth: 1,
		borderLeftColor: '#E1F1FE',
		borderLeftStyle: 'solid',
		paddingBottom: 20,
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'flex-start',
	},
	key_result_left: {
		width: '85%',
	},
	key_result_right: {
		width: '15%',
	},
	key_due_date: {
		fontSize: 10,
		color: '#626262',
		textAlign: 'right',
		paddingTop: 10,
	},
	list_content: {
		paddingTop: 0,
		paddingBottom: 0,
	},
	obj_title: {
		maxWidth: '80%',
		fontWeight: 'semiBold',
		fontSize: 13,
	},
	key_title: {
		maxWidth: '80%',
		fontSize: 12,
		color: '#626262',
	},
	obj_score: {
		width: 60,
		fontSize: 12,
		fontWeight: 'semibold',
		display: 'flex',
		justifyContent: 'flex-end',
		textAlign: 'right',
	},
	key_score: {
		//width: 60,
		fontSize: 12,
		//display: 'flex',
		//justifyContent: 'flex-end',
		textAlign: 'right',
		color: '#626262',
	},
	view_profiles_okrs: {
		display: 'flex',
		justifyContent: 'flex-start',
		flexDirection: 'row',
		width: '100%',
		alignItems: 'center',
		paddingTop: 7,
	},
	textokr: {
		marginRight: 10,
		backgroundColor: '#ffffff',
		paddingLeft: 10,
		paddingRight: 10,
		paddingTop: 7,
		paddingBottom: 7,
		borderRadius: 50,
		fontSize: 13,
		fontWeight: 300,
		color: '#626262',
	},
	view_profile_progress: {
		display: 'flex',
		justifyContent: 'flex-start',
		flexDirection: 'row',
		width: '100%',
		alignItems: 'center',
		paddingTop: 10,
	},
	view_progress_list: {
		display: 'flex',
		justifyContent: 'flex-start',
		flexDirection: 'row',
		alignItems: 'center',
		marginRight: 20,
	},
	textRiskCount: {
		width: 25,
		height: 25,
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'flex-start',
		borderRadius: 50,
		fontWeight: 500,
		marginRight: 10,
		fontSize: 10,
		color: '#FA0000',
		backgroundColor: '#FFBBBB',
		textAlign: 'center',
		paddingTop: 7,
	},
	textTrackCount: {
		width: 25,
		height: 25,
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'flex-start',
		borderRadius: 50,
		fontWeight: 500,
		marginRight: 10,
		fontSize: 10,
		color: '#D95105',
		backgroundColor: '#FFCA99',
		textAlign: 'center',
		paddingTop: 7,
	},
	textNotStartedCount: {
		width: 25,
		height: 25,
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'flex-start',
		borderRadius: 50,
		fontWeight: 500,
		marginRight: 10,
		fontSize: 10,
		color: '#62626',
		backgroundColor: '#A1ABB9',
		textAlign: 'center',
		paddingTop: 7,
	},
	textCompletedCount: {
		width: 25,
		height: 25,
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'flex-start',
		borderRadius: 50,
		fontWeight: 500,
		marginRight: 10,
		fontSize: 10,
		color: '#01A871',
		backgroundColor: '#09CC8C',
		textAlign: 'center',
		paddingTop: 7,
	},
	textProgress: {
		fontSize: 10,
		fontWeight: 400,
		color: '#626262',
	},
	con_list: {
		display: 'flex',
		justifyContent: 'flex-start',
		flexDirection: 'row',
		alignItems: 'flex-start',
		paddingTop: 10,
		flexWrap: 'wrap',
	},
	list_tile: {
		display: 'flex',
		alignItems: 'center',
		flexDirection: 'row',
		justifyContent: 'flex-start',
		borderRadius: 50,
		backgroundColor: '#F1F2F4',
		marginRight: 13,
		marginBottom: 15,
		minHeight: 20,
	},
	con_image: {
		width: 30,
		height: 30,
		borderRadius: 50,
	},
	con_text: {
		paddingTop: 8,
		paddingBottom: 8,
		paddingRight: 10,
		paddingLeft: 10,
		fontSize: 14,
		fontWeight: 400,
		color: '#626262',
		display: 'block',
	},
	pageNumber: {
		position: 'absolute',
		bottom: 0,
		left: 0,
		right: 0,
		textAlign: 'center',
		color: '#848484',
		fontSize: 12,
		paddingTop: 10,
		paddingBottom: 10,
	},
	dots: {
		position: 'absolute',
		top: 0,
		left: -5,
		right: 0,
		width: 10,
		height: 10,
		borderRadius: 10,
		backgroundColor: '#E1F1FE',
	},
});

export function OkrDetailPdf(props) {
	const userData = props.data;
	let { quarter, currentYear } = getQuarterStartEnd();

	return (
		<Fragment>
			{userData && (
				<Document>
					<Page size='A4' style={styles.page} wrap>
						<View style={styles.page_wrap}>
							<View fixed style={styles.header_top}>
								<Image style={styles.okr_logo} source={OKR_LOGO} />
								<Text style={styles.okr_period}>
									OKR {userData.myGoalsPeriod ? userData.myGoalsPeriod : 'Q' + quarter + ' ' + currentYear}
								</Text>
							</View>
							<View style={styles.header}>
								<View style={styles.header_bottom}>
									<View style={styles.profile_details}>
										<View>
											<Image style={styles.user_image} source={OKR_Profile_Pic} />
										</View>

										{/* {userData.imagePath && userData.imagePath !== null && userData.imagePath.trim() !== '' ?
                                        <Image
                                            style={styles.user_image}
                                            source={`data:image/png;base64, ${userData.imagePath.trim()}`}
                                        />
                                        :
                                        <Image
                                            style={styles.user_image}
                                            source={USER_IMAGE}
                                        />
                                    } */}
										<View style={styles.profile_info}>
											<Text style={styles.user_name}>{userData.name}</Text>
											<View style={styles.users_info}>
												<Text style={styles.text1}>Designation</Text>
												<Text style={styles.text1}>Department</Text>
												<Text style={styles.text_last}>Team</Text>
											</View>
											<View style={styles.view_profiles_okrs}>
												<Text style={styles.textokr}>32% Score</Text>
												<Text style={styles.textokr}>5 Goals</Text>
												<Text style={styles.textokr}>5 Key Results</Text>
											</View>
											<View style={styles.view_profile_progress}>
												<View style={styles.view_progress_list}>
													<Text style={styles.textRiskCount}>3</Text>
													<Text style={styles.textProgress}>At Risk</Text>
												</View>
												<View style={styles.view_progress_list}>
													<Text style={styles.textTrackCount}>3</Text>
													<Text style={styles.textProgress}>On Track</Text>
												</View>
												<View style={styles.view_progress_list}>
													<Text style={styles.textNotStartedCount}>14</Text>
													<Text style={styles.textProgress}>Not Started</Text>
												</View>
												<View style={styles.view_progress_list}>
													<Text style={styles.textCompletedCount}>100</Text>
													<Text style={styles.textProgress}>Completed</Text>
												</View>
											</View>

											{/*<Text style={styles.text1}>Empl ID: {userData.employeeCode}</Text>
											   <Text style={styles.text1}>{userData.organizationName}</Text>
								               <Text style={styles.text1}>{userData.emailId}</Text>*/}
										</View>
									</View>
									{/* <View style={styles.okr_avg_score}>
										<Text style={styles.avg_score}>{userData.averageScore}%</Text>
										<Text style={styles.text1}>Out of 10</Text> 
									</View>*/}
								</View>
							</View>
							<View style={styles.sub_header}>
								<Text style={styles.sub_header_text2}>Objectives & Key Results</Text>
							</View>

							<View style={styles.pdf_content}>
								<View style={styles.okr_details}>
									{/*<View style={styles.okr_details_head}>
										<Text style={styles.text2}>
											Organizational OKRs{' '}
											{userData.myGoalsPeriod ? userData.myGoalsPeriod : 'Q' + quarter + ' ' + currentYear}
										</Text>
										<Text style={styles.button}>Score {userData.averageOrganisationalScore}%</Text>
								</View>*/}

									<OkrObjective data={userData.organisationalMyGoals} />
								</View>
								<View style={styles.okr_details}>
									{/*	<View style={styles.okr_details_head}>
										<Text style={styles.text2}>
											Private OKRs {userData.myGoalsPeriod ? userData.myGoalsPeriod : 'Q' + quarter + ' ' + currentYear}
										</Text>
										<Text style={styles.button}>Score {userData.averagePrivateScore}%</Text>
								</View>*/}

									<OkrObjective data={userData.privateMyGoals} />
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
			)}
		</Fragment>
	);
}

export function OkrObjective(props) {
	return (
		<View>
			{props.data &&
				props.data.map((a, idx) => {
					return (
						<View style={styles.okr_details_list} key={createUUID()}>
							<View style={styles.list_top}>
								<Text style={styles.obj_title}>{a.okrObjective}</Text>
								<Text style={styles.obj_score}>{a.objAvgScore}%</Text>
							</View>
							<OkrKeyResult data={a.scoreKeys} />
						</View>
					);
				})}
		</View>
	);
}
export function OkrKeyResult(props) {
	return (
		<View style={styles.list_bottom}>
			{props.data &&
				props.data.map((a) => {
					return (
						<View style={styles.list_key_result}>
							<Text style={styles.dots}></Text>
							<View style={styles.key_result_left}>
								<View style={styles.list_content} key={createUUID()}>
									<Text style={styles.key_title}>{a.keyDesc}</Text>
								</View>
								<View style={styles.con_list}>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Sundeep Singh Pardal</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Natalie Thomas</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Sundeep Singh Pardal</Text>
									</View>
								</View>
							</View>
							<View style={styles.key_result_right} key={createUUID()}>
								<Text style={styles.key_score}>{a.score}%</Text>
								<Text style={styles.key_due_date}>Due Date: Jul 20</Text>
							</View>
						</View>
					);
				})}
		</View>
	);
}
