import React, { Fragment } from 'react';
import { Page, Text, View, Image, Document, StyleSheet, Font } from '@react-pdf/renderer';
import OKR_LOGO from '../../images/Unlock-OKR-Logo.png';
import OKR_Profile_Pic from '../../images/dummy_profile_pic.jpg';
import { getQuarterStartEnd, createUUID } from '../../config/utils';
import OKR_FontReg from '../../fonts/Roboto-Regular.ttf';
import OKR_FontLight from '../../fonts/Roboto-Light.ttf';
import OKR_FontBold from '../../fonts/Roboto-Bold.ttf';
import OKR_FontMedium from '../../fonts/Roboto-Medium.ttf';
//Font.register({ family: 'Roboto', src: 'https://fonts.googleapis.com/css2?family=Roboto&display=swap' });

Font.register({
	family: 'Roboto',
	format: 'truetype',
	fonts: [
		{ src: OKR_FontReg }, // font-style: normal, font-weight: normal
		{ src: OKR_FontLight, fontWeight: 300 },
		{ src: OKR_FontBold, fontWeight: 700 },
		{ src: OKR_FontMedium, fontWeight: 500 },
	],
});
const styles = StyleSheet.create({
	page: {
		backgroundColor: '#eef5ff',
		paddingBottom: 35,
	},
	page_wrap: {
		paddingTop: 0,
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
		fontSize: 12,
		fontWeight: 300,
		color: '#626262',
		borderRightWidth: 1,
		borderRightColor: '#626262',
		borderRightStyle: 'solid',
		paddingRight: 5,
		marginRight: 5,
		fontFamily: 'Roboto',
	},
	text2: {
		fontWeight: 'semibold',
		fontSize: 14,
		fontFamily: 'Roboto',
	},
	text3: {
		fontWeight: 'semiBold',
		fontSize: 13,
		fontFamily: 'Roboto',
	},
	text_last: {
		fontSize: 10,
		fontWeight: 300,
		fontFamily: 'Roboto',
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
	},
	okr_period: {
		display: 'flex',
		justifyContent: 'flex-end',
		fontSize: 18,
		fontWeight: 700,
		fontFamily: 'Roboto',
		color: '#292929',
	},
	header_bottom: {
		paddingBottom: 20,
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
		fontWeight: 400,
		fontSize: 18,
		fontFamily: 'Roboto',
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
		fontFamily: 'Roboto',
	},
	sub_header: {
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
		fontFamily: 'Roboto',
	},
	okr_details: {
		paddingBottom: 0,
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

		fontSize: 16,
		fontFamily: 'Roboto',
		color: '#626262',
		paddingTop: 20,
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
		fontFamily: 'Roboto',
	},
	list_bottom: {},
	list_key_result: {
		paddingLeft: 20,
		paddingRight: 0,
		borderLeftWidth: 1,
		borderLeftColor: '#E1F1FE',
		borderLeftStyle: 'solid',
		paddingBottom: 0,
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'flex-start',
		paddingTop: 0,
	},
	key_result_left: {
		width: '85%',
		alignItems: 'flex-start',
	},
	key_result_right: {
		width: 30,
		textAlign: 'right',
	},
	key_due_date: {
		fontSize: 12,
		fontFamily: 'Roboto',
		color: '#626262',
		textAlign: 'left',
		paddingTop: 2,
		opacity: 0.6,
	},
	list_content: {
		paddingTop: 0,
		paddingBottom: 0,
	},
	obj_title: {
		maxWidth: '80%',
		fontWeight: 700,
		fontSize: 14,
		fontFamily: 'Roboto',
		color: '#292929',
	},
	key_title: {
		maxWidth: '80%',
		fontSize: 14,
		fontFamily: 'Roboto',
		color: '#292929',
		marginTop: -2,
	},
	obj_score: {
		width: 30,
		height: 30,
		borderRadius: 30,
		backgroundColor: '#ffe4cc',
		fontSize: 10,
		fontFamily: 'Roboto',
		fontWeight: 500,

		textAlign: 'center',
		paddingTop: 10,
		paddingBottom: 5,
		paddingLeft: 0,
		paddingRight: 0,
		color: '#D95105',
	},
	key_score: {
		width: 30,
		height: 30,
		borderRadius: 30,
		backgroundColor: '#ffe4cc',
		fontSize: 10,
		fontFamily: 'Roboto',
		fontWeight: 500,
		display: 'flex',
		justifyContent: 'center',
		textAlign: 'center',
		alignItems: 'center',
		alignSelf: 'center',
		paddingTop: 10,
		paddingBottom: 5,
		paddingLeft: 2,
		paddingRight: 2,
		color: '#D95105',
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
		backgroundColor: '#f8fbff',
		paddingLeft: 10,
		paddingRight: 10,
		paddingTop: 7,
		paddingBottom: 7,
		borderRadius: 50,
		fontSize: 14,
		fontFamily: 'Roboto',
		fontWeight: 400,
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
		marginRight: 17,
	},
	textRiskCount: {
		width: 25,
		height: 25,
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'flex-start',
		borderRadius: 50,
		fontWeight: 400,
		marginRight: 10,
		fontSize: 10,
		fontFamily: 'Roboto',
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
		fontWeight: 400,
		marginRight: 10,
		fontSize: 10,
		fontFamily: 'Roboto',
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
		fontWeight: 400,
		marginRight: 10,
		fontSize: 10,
		fontFamily: 'Roboto',
		color: '#626262',
		backgroundColor: '#d7dfea',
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
		fontWeight: 400,
		marginRight: 10,
		fontSize: 10,
		fontFamily: 'Roboto',
		color: '#01A871',
		backgroundColor: '#a9e9dd',
		textAlign: 'center',
		paddingTop: 7,
	},
	textProgress: {
		fontSize: 10,
		fontFamily: 'Roboto',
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
		marginBottom: 12,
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
		fontFamily: 'Roboto',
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
		fontFamily: 'Roboto',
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
	okr_contributors_summary: {
		backgroundColor: '#FFFFFF',

		borderRadius: 5,
		paddingTop: 30,
		paddingBottom: 10,
		paddingRight: 20,
		paddingLeft: 20,
	},
	okr_contributors_summary_wrap: {
		display: 'flex',
		justifyContent: 'space-between',
		flexDirection: 'row',
		alignItems: 'flex-start',
		flexWrap: 'wrap',
	},
	contributors_summary_tile: {
		display: 'flex',
		alignItems: 'center',
		flexDirection: 'row',
		justifyContent: 'flex-start',
		//marginRight: 5,
		marginBottom: 20,
		width: 150,
		flexBasis: 150,
	},
	contributors_summary_image: { width: 50, height: 50, borderRadius: 50 },
	contributors_summary_text: {
		paddingTop: 0,
		paddingBottom: 0,
		paddingLeft: 10,
		paddingRight: 0,
		fontSize: 14,
		fontFamily: 'Roboto',
		fontWeight: 400,
		color: '#626262',
		display: 'flex',
		alignItems: 'flex-start',
		flexDirection: 'row',
		justifyContent: 'flex-start',
		flexBasis: 100,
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
								<View style={styles.sub_header}>
									<Text style={styles.sub_header_text2}>Contributors</Text>
								</View>
								<View style={styles.okr_contributors_summary}>
									<View style={styles.okr_contributors_summary_wrap}>
										<View wrap={false} style={styles.contributors_summary_tile}>
											<Image style={styles.contributors_summary_image} source={OKR_Profile_Pic} />
											<Text style={styles.contributors_summary_text}>Sundeep Singh Pardal Sundeep</Text>
										</View>
										<View wrap={false} style={styles.contributors_summary_tile}>
											<Image style={styles.contributors_summary_image} source={OKR_Profile_Pic} />
											<Text style={styles.contributors_summary_text}>Natalie Thomas</Text>
										</View>
										<View wrap={false} style={styles.contributors_summary_tile}>
											<Image style={styles.contributors_summary_image} source={OKR_Profile_Pic} />
											<Text style={styles.contributors_summary_text}>Sundeep Singh Pardal</Text>
										</View>
										<View wrap={false} style={styles.contributors_summary_tile}>
											<Image style={styles.contributors_summary_image} source={OKR_Profile_Pic} />
											<Text style={styles.contributors_summary_text}>Sundeep Singh Pardal</Text>
										</View>
										<View wrap={false} style={styles.contributors_summary_tile}>
											<Image style={styles.contributors_summary_image} source={OKR_Profile_Pic} />
											<Text style={styles.contributors_summary_text}>Sundeep Singh Pardal</Text>
										</View>
										<View wrap={false} style={styles.contributors_summary_tile}>
											<Image style={styles.contributors_summary_image} source={OKR_Profile_Pic} />
											<Text style={styles.contributors_summary_text}>Sundeep Singh Pardal</Text>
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
							<View wrap={false} style={styles.list_top}>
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
							<Text wrap={false} style={styles.dots}></Text>
							<View style={styles.key_result_left}>
								<View style={styles.list_content} key={createUUID()}>
									<Text style={styles.key_title}>{a.keyDesc}</Text>
									<Text style={styles.key_due_date}>Due Date: Jul 20</Text>
								</View>
								<View style={styles.con_list}>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Sundeep Singh Pardal Sundeep Singh Pardal</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Natalie Thomas</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Sundeep Singh Pardal</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Sundeep Singh Pardal Sundeep Singh Pardal</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Natalie Thomas</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Sundeep Singh Pardal</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Sundeep Singh Pardal Sundeep Singh Pardal</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Natalie Thomas</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Sundeep Singh Pardal</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Sundeep Singh Pardal Sundeep Singh Pardal</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Natalie Thomas</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Sundeep Singh Pardal</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Sundeep Singh Pardal Sundeep Singh Pardal</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Natalie Thomas</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Sundeep Singh Pardal</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Sundeep Singh Pardal Sundeep Singh Pardal</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Natalie Thomas</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Sundeep Singh Pardal</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Sundeep Singh Pardal Sundeep Singh Pardal</Text>
									</View>
									<View style={styles.list_tile}>
										<Image style={styles.con_image} source={OKR_Profile_Pic} />
										<Text style={styles.con_text}>Natalie Thomas</Text>
									</View>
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
							<View wrap={false} style={styles.key_result_right} key={createUUID()}>
								<Text style={styles.key_score}>{a.score}%</Text>
							</View>
						</View>
					);
				})}
		</View>
	);
}
