import React, { Fragment, useState, useEffect } from 'react';
import { Page, Text, View, Image, Document, Font } from '@react-pdf/renderer';
import { useTranslation } from 'react-i18next';
import OKR_LOGO from '../../../images/unlock-talent.png';
import OKR_Profile_Pic from '../../../images/pdf-user.png';
import { getUserName } from '../../../config/utils';
import OKR_FontReg from '../../../fonts/Roboto-Regular.ttf';
import OKR_FontLight from '../../../fonts/Roboto-Light.ttf';
import OKR_FontBold from '../../../fonts/Roboto-Bold.ttf';
import OKR_FontMedium from '../../../fonts/Roboto-Medium.ttf';
import OKR_FontItalic from '../../../fonts/Roboto-Italic.ttf';
import { styles } from './MeetingDetailPdfStyle';
import Html from 'react-pdf-html';

Font.register({
	family: 'Roboto',
	format: 'truetype',
	fonts: [
		{ src: OKR_FontReg, fontWeight: 400 }, // font-style: normal, font-weight: normal
		{ src: OKR_FontLight, fontWeight: 300 },
		{ src: OKR_FontBold, fontWeight: 700 },
		{ src: OKR_FontMedium, fontWeight: 500 },
		{ src: OKR_FontItalic, fontStyle: 'italic' },
	],
});

const getSource = (imagePath, type) =>
	type === 1
		? {
				uri: imagePath,
				method: 'GET',
		  }
		: imagePath;
const html = `
<p>vdsdsdsffsdf</p><p>&nbsp;</p><p><strong>sasas</strong></p><p><i>asasasa</i></p><p><a target="_blank" rel="noopener noreferrer" href="http://SDSADSD">http://SDSADSD</a></p><ul style="list-style-type:circle;"><li>FDF</li><li>JKJHK</li></ul><p>&nbsp;</p><ol style="list-style-type:lower-latin;"><li>DFSD</li><li>LK;</li><li>&nbsp;</li></ol>
		`;
export function MeetingDetailPdf(props) {
	const { data, loggedInDetail, otherDetail } = props;
	const { t } = useTranslation();

	const [noteDetail, setNoteDetail] = useState({});
	const [privateNoteDetail, setPrivateNoteDetail] = useState({});
	const [noteRequestToDetail, setNoteRequestToDetail] = useState({});

	const [html6, setHtml6] = useState(null);

	useEffect(() => {
		loggedInDetail?.myNotes && getMyNotesDetails();
		otherDetail?.otherNotes && getOtherNotesDetails();
	}, [loggedInDetail, otherDetail]);
	const getMyNotesDetails = () => {
		const notesEntityList = loggedInDetail?.myNotes || [];
		//debugger;
		const requestedFromNotes =
			notesEntityList && notesEntityList.length > 0
				? notesEntityList
						.filter((item) => item.isPrivate === false)
						.map((item) => {
							return item?.description;
						})
				: [];

		const requestedFromPrivateNotes =
			notesEntityList && notesEntityList.length > 0 ? notesEntityList.filter((item) => item.isPrivate === true) : [];
		console.log('requestedFromNotes', requestedFromNotes[0]);
		setNoteDetail(requestedFromNotes[0]);

		setPrivateNoteDetail(requestedFromPrivateNotes);
	};
	const getOtherNotesDetails = () => {
		const notesEntityList = otherDetail?.otherNotes || [];

		const requestedToNotes =
			notesEntityList && notesEntityList.length > 0 ? notesEntityList.filter((item) => item.isPrivate === false) : [];

		setNoteRequestToDetail(requestedToNotes);
	};
	// console.log('hh', loggedInDetail);
	// console.log('vcb', noteDetail && noteDetail.length > 0 && noteDetail);
	// console.log('html', html);

	//let html6;

	useEffect(() => {
		console.log('noteDetail', noteDetail);
		noteDetail && noteDetail.length > 0 ? setHtml6(noteDetail) : setHtml6('test');
	}, [noteDetail]);

	console.log('hh', loggedInDetail);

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
								<Text style={styles.text1}>{data?.oneToOneTitle}</Text>
							</View>
							<View style={styles.meeting_agenda}>
								<Text style={styles.meeting_title_text}>{t('agendaLabel')}</Text>
								{data?.oneToOneRemark ? (
									<Html stylesheet={styles}>{data?.oneToOneRemark}</Html>
								) : (
									<Text style={styles.not_agenda}>{t('noAgendaMentioned')}</Text>
								)}
							</View>
						</View>
						<View style={styles.meeting_section}>
							<View style={styles.meeting_content_head}>
								<View style={styles.meeting_col2}>
									<View style={styles.profile_details}>
										{Boolean(loggedInDetail?.myDetail.imagePath) && loggedInDetail?.myDetail.imagePath.trim() !== '' ? (
											<Image style={styles.user_image} source={getSource(loggedInDetail?.myDetail.imagePath, 1)} />
										) : (
											<View style={styles.user_initial}>
												<Text style={styles.user_initial_name}>
													{getUserName({
														fullName: loggedInDetail?.myDetail.employeeName,
														firstName: '',
														lastName: '',
													})}
												</Text>
											</View>
										)}
										<View style={styles.profile_info}>
											<Text style={styles.user_name}>{loggedInDetail?.myDetail.employeeName}</Text>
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
											<Html stylesheet={styles}>{html}</Html>
											<Html stylesheet={styles}>{html6}</Html>
										</View>
									</View>
									<View style={styles.private_notes}>
										<Text style={styles.meeting_title_text}>{t('privateNotes')}</Text>
										<View style={styles.meeting_notes_inner}>
											{privateNoteDetail && privateNoteDetail.length > 0 ? (
												privateNoteDetail.map((item, index) => <Html stylesheet={styles}>{item?.description}</Html>)
											) : (
												<Text style={styles.not_found}>There are no Private Notes yet.</Text>
											)}
										</View>
									</View>
								</View>
							</View>
						</View>
						<View style={styles.meeting_section}>
							<View style={styles.meeting_content_head}>
								<View style={styles.meeting_col2}>
									<View style={styles.profile_details}>
										{Boolean(otherDetail?.otherDetail.imagePath) && otherDetail?.otherDetail.imagePath.trim() !== '' ? (
											<Image style={styles.user_image} source={getSource(otherDetail?.otherDetail.imagePath, 1)} />
										) : (
											<View style={styles.user_initial}>
												<Text style={styles.user_initial_name}>
													{getUserName({
														fullName: otherDetail?.otherDetail.employeeName,
														firstName: '',
														lastName: '',
													})}
												</Text>
											</View>
										)}
										<View style={styles.profile_info}>
											<Text style={styles.user_name}>{otherDetail?.otherDetail.employeeName}</Text>
										</View>
									</View>
								</View>
							</View>
							<View style={styles.meeting_content}>
								<View style={styles.meeting_col2}>
									<View style={styles.other_meeting_notes}>
										<Text style={styles.meeting_title_text}>{t('notesLabel')}</Text>
										<View style={styles.meeting_notes_inner}>
											{noteRequestToDetail && noteRequestToDetail.length > 0 ? (
												noteRequestToDetail.map((item, index) => <Html stylesheet={styles}>{item?.description}</Html>)
											) : (
												<Text style={styles.not_found}>{t('noNotesMainHead')}</Text>
											)}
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
