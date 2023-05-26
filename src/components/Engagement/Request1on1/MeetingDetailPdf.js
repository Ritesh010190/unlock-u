import React, { Fragment, useState, useEffect } from 'react';
import { Page, Text, View, Image, Document, Font } from '@react-pdf/renderer';
import { useTranslation } from 'react-i18next';
import OKR_LOGO from '../../../images/unlock-talent.png';
import OKR_Profile_Pic from '../../../images/pdf-user.png';
import { getUserDetails, getUserName } from '../../../config/utils';
import OKR_FontReg from '../../../fonts/Roboto-Regular.ttf';
import OKR_FontLight from '../../../fonts/Roboto-Light.ttf';
import OKR_FontBold from '../../../fonts/Roboto-Bold.ttf';
import OKR_FontMedium from '../../../fonts/Roboto-Medium.ttf';
import OKR_FontItalic from '../../../fonts/Roboto-Italic.ttf';
import OKR_Arial from '../../../fonts/arial.ttf';
import OKR_ArialBold from '../../../fonts/arialbd.ttf';
import OKR_ArialItalic from '../../../fonts/ariali.ttf';
import OKR_ArialBoldItalic from '../../../fonts/arialbi.ttf';
import { styles } from './MeetingDetailPdfStyle';
import Html from 'react-pdf-html';

Font.register({
	family: 'arial',
	format: 'truetype',
	fonts: [
		{ src: OKR_Arial, fontWeight: 400 }, // font-style: normal, font-weight: normal
		{ src: OKR_ArialBold, fontWeight: 700 },
		{ src: OKR_ArialItalic, fontStyle: 'italic' },
		{ src: OKR_ArialBoldItalic, fontWeight: 700, fontStyle: 'italic' },
	],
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
