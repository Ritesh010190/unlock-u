import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { Page, Text, View, Image, Document, Font } from '@react-pdf/renderer';
import OKR_LOGO from '../../images/Unlock-OKR-Logo.png';
import OKR_Profile_Pic from '../../images/pdf-user.png';
import { getQuarterStartEnd, createUUID, getOkrProgressDetails, getMonthDate } from '../../config/utils';
import OKR_FontReg from '../../fonts/Roboto-Regular.ttf';
import OKR_FontLight from '../../fonts/Roboto-Light.ttf';
import OKR_FontBold from '../../fonts/Roboto-Bold.ttf';
import OKR_FontMedium from '../../fonts/Roboto-Medium.ttf';
import { styles } from './OkrDetailPdfStyle';
Font.registerHyphenationCallback((word) => {
	return [word];
});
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

const getSource = (imagePath, type) =>
	type === 1
		? {
				uri: imagePath,
				method: 'GET',
		  }
		: imagePath;

export function OkrDetailPdf(props) {
	const userData = props.data;
	const { t } = useTranslation();
	let { quarter, currentYear } = getQuarterStartEnd();

	return (
		<Fragment>
			{userData && (
				<Document>
					<Page size='A4' style={styles.page} wrap>
						<View style={styles.page_wrap}>
							<View fixed style={styles.header_top}>
								<Image style={styles.okr_logo} source={getSource(OKR_LOGO, 0)} />
								<Text style={styles.okr_period}>
									{userData.myGoalsPeriod ? userData.myGoalsPeriod : 'Q' + quarter + ' - ' + currentYear}
								</Text>
							</View>
							<View style={styles.header}>
								<View style={styles.header_bottom}>
									<View style={styles.profile_details}>
										{Boolean(userData.imagePath) && userData.imagePath.trim() !== '' ? (
											<Image style={styles.user_image} source={getSource(userData.imagePath, 1)} />
										) : (
											<Image style={styles.user_image} source={getSource(OKR_Profile_Pic, 0)} />
										)}

										<View style={styles.profile_info}>
											<Text style={styles.user_name}>{userData.name}</Text>
											<View style={styles.users_info}>
												{Boolean(userData.designation) && <Text style={styles.text1}>{userData.designation}</Text>}
												{Boolean(userData.department) && <Text style={styles.text_middle}>{userData.department}</Text>}
												{Boolean(userData.team) && <Text style={styles.text_last}>{userData.team}</Text>}
											</View>
											<View style={styles.view_profiles_okrs}>
												<Text style={styles.textokr}>{`${userData.averageScore} ${t('percentScore')}`}</Text>
												<Text style={styles.textokr}>{`${userData.okrCount} ${t('goals')}`}</Text>
												<Text style={styles.textokr}>{`${userData.keyCount} ${t('KeyResults')}`}</Text>
											</View>
											<View style={styles.view_profile_progress}>
												<View style={styles.view_progress_list}>
													<Text style={styles.textNotStartedCount}>{userData.notStarted}</Text>
													<Text style={styles.textProgress}>{t('MyGoalPdfNotStarted')}</Text>
												</View>
												<View style={styles.view_progress_list}>
													<Text style={styles.textRiskCount}>{userData.atRisk}</Text>
													<Text style={styles.textProgress}>{t('InsightsCategoriesAtRisk')}</Text>
												</View>
												<View style={styles.view_progress_list}>
													<Text style={styles.textLaggingCount}>{userData.lagging}</Text>
													<Text style={styles.textProgress}>{t('InsightsCategoriesLagging')}</Text>
												</View>
												<View style={styles.view_progress_list}>
													<Text style={styles.textTrackCount}>{userData.onTrack}</Text>
													<Text style={styles.textProgress}>{t('InsightsCategoriesOnTrack')}</Text>
												</View>
											</View>
										</View>
									</View>
								</View>
							</View>
							<View style={styles.sub_header}>
								<Text style={styles.sub_header_text2}>{t('MyGoalsPdfGoalKR')}</Text>
							</View>

							<View style={styles.pdf_content}>
								<View style={styles.okr_details}>
									<OkrObjective data={userData.pdfOkrResponses} />
								</View>
								<View style={styles.sub_header}>
									<Text style={styles.sub_header_text2}>{t('contributors')}</Text>
								</View>
								<View style={styles.okr_contributors_summary}>
									<OkrContributor data={userData.pdfUniqueContributorsResponses} />
								</View>
							</View>
						</View>

						<Text
							style={styles.pageNumber}
							render={({ pageNumber, totalPages }) => `${t('MyGoalPage')} ${pageNumber} ${t('MyGoalOf')} ${totalPages}`}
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
				props.data.map((a) => {
					const { okrProgress } = getOkrProgressDetails({ value: a.score, dueDate: a.endDate });
					let okrColor = { backgroundColor: '#d7dfea', color: '#626262' };
					if (okrProgress === 'atRisk') {
						okrColor = { backgroundColor: '#ffdddd', color: '#FA0000' };
					} else if (okrProgress === 'lagging') {
						okrColor = { backgroundColor: '#ffe4cc', color: '#D95105' };
					} else if (okrProgress === 'onTrack') {
						okrColor = { backgroundColor: '#d4f4ee', color: '#23A57A' };
					}
					return (
						<View style={styles.okr_details_list} key={createUUID()}>
							<OkrKeyResult okrColor={okrColor} a={a} data={a.pdfGoalKeyResponses} />
						</View>
					);
				})}
		</View>
	);
}
export function OkrKeyResult(props) {
	const { t } = useTranslation();

	return (
		<View style={styles.list_bottom}>
			{props.data &&
				props.data.map((kr, index) => {
					const { okrProgress } = getOkrProgressDetails({ value: kr.score, dueDate: kr.dueDate });
					let okrColor = { backgroundColor: '#d7dfea', color: '#626262' };
					if (okrProgress === 'atRisk') {
						okrColor = { backgroundColor: '#ffdddd', color: '#FA0000' };
					} else if (okrProgress === 'lagging') {
						okrColor = { backgroundColor: '#ffe4cc', color: '#D95105' };
					} else if (okrProgress === 'onTrack') {
						okrColor = { backgroundColor: '#d4f4ee', color: '#23A57A' };
					}
					return (
						<View>
							<View style={styles.list_key_result} key={createUUID()}>
								<View wrap={index === 0 ? false : true}>
									{index === 0 && (
										<View wrap={false} style={styles.list_top}>
											<Text style={styles.obj_title}>{props.a.objectiveName}</Text>
											<Text style={[styles.obj_score, props.okrColor]}>{props.a.score}%</Text>
										</View>
									)}
									<View wrap={false} style={styles.krhead}>
										<Text wrap={false} style={styles.dots}></Text>
										<View wrap={false} style={styles.list_content} key={createUUID()}>
											<Text style={styles.key_title}>{kr.keyDescription}</Text>
											<Text style={styles.key_due_date}>{`${t('commonDueDate')}: ${getMonthDate(kr.dueDate)}`}</Text>
										</View>
										<View wrap={false} style={styles.key_result_right}>
											<Text style={[styles.key_score, okrColor]}>{kr.score}%</Text>
										</View>
									</View>
								</View>
								<View style={styles.key_result_left}>
									<View style={styles.con_list}>
										{kr.contributors &&
											kr.contributors.map((con) => {
												return (
													<View wrap={false} style={styles.list_tile} key={createUUID()}>
														{Boolean(con.imagePath) && con.imagePath.trim() !== '' ? (
															<Image style={styles.con_image} source={getSource(con.imagePath, 1)} />
														) : (
															<Image style={styles.con_image} source={getSource(OKR_Profile_Pic, 0)} />
														)}
														<Text style={styles.con_text}>
															{con.firstName} {con.lastName}
														</Text>
													</View>
												);
											})}
									</View>
								</View>
							</View>
						</View>
					);
				})}
		</View>
	);
}

export function OkrContributor(props) {
	return (
		<View style={styles.okr_contributors_summary_wrap}>
			{props.data &&
				props.data.map((a, idx) => {
					return (
						<View wrap={false} style={styles.contributors_summary_tile} key={createUUID()}>
							{Boolean(a.imagePath) && a.imagePath.trim() !== '' ? (
								<Image style={styles.contributors_summary_image} source={getSource(a.imagePath, 1)} />
							) : (
								<Image style={styles.contributors_summary_image} source={getSource(OKR_Profile_Pic, 0)} />
							)}

							<Text style={styles.contributors_summary_text}>
								{a.firstName} {a.lastName}
							</Text>
						</View>
					);
				})}
		</View>
	);
}
