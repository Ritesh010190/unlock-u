import React, { Fragment, useState, useEffect } from 'react';
import { Page, Text, View, Image, Document, Font } from '@react-pdf/renderer';
import OKR_LOGO from '../../../images/unlock-talent.png';
import OKR_Profile_Pic from '../../../images/pdf-user.png';
import { getQuarterStartEnd, createUUID, getOkrProgressDetails, getMonthDate } from '../../../config/utils';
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
		<p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries,</p>
		<p>
		  Paragraph with <strong>bold</strong>, <strong><i style="font-style: italic">italic</i></strong>
		</p>
		<ul>
		  <li>Unordered item</li>
		  <li>Unordered item</li>
		</ul>
		<ol>
		  <li>Ordered item</li>
		  <li>Ordered item</li>
		</ol>
		`;
export function MeetingDetailPdf(props) {
	const { data } = props;
	const [noteDetail, setNoteDetail] = useState({});
	const [privateNoteDetail, setPrivateNoteDetail] = useState({});
	useEffect(() => {
		getNoteskDetails();
	}, []);
	const getNoteskDetails = () => {
		const notesEntityList = data?.requestedFromNotes || [];
		const requestedFromNotes =
			notesEntityList && notesEntityList.length > 0 ? notesEntityList.filter((item) => item.isPrivate === false) : [];
		const requestedFromPrivateNotes =
			notesEntityList && notesEntityList.length > 0 ? notesEntityList.filter((item) => item.isPrivate === true) : [];
		setNoteDetail(requestedFromNotes);
		setPrivateNoteDetail(requestedFromPrivateNotes);
	};
	console.log('hh', noteDetail);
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
								<Text style={styles.meeting_title_text}>Title</Text>
								<Text style={styles.text1}>{data?.oneToOneTitle}</Text>
							</View>
							<View style={styles.meeting_agenda}>
								<Text style={styles.meeting_title_text}>Agenda</Text>
								<Html stylesheet={styles}>{data?.oneToOneRemark}</Html>
							</View>
						</View>
						<View style={styles.meeting_section}>
							<View style={styles.meeting_content_head}>
								<View style={styles.meeting_col2}>
									<View style={styles.profile_details}>
										<Image style={styles.user_image} source={getSource(OKR_Profile_Pic, 0)} />
										<View style={styles.profile_info}>
											<Text style={styles.user_name}>{data?.requestedFromEmployee.employeeName}</Text>
										</View>
									</View>
								</View>
							</View>
							<View style={styles.meeting_content}>
								<View style={styles.meeting_col2}>
									<View style={styles.meeting_notes}>
										<Text style={styles.meeting_title_text}>Notes</Text>
										<View style={styles.meeting_notes_inner}>
											{noteDetail && noteDetail.length > 0 ? (
												noteDetail.map((item, index) => <Html stylesheet={styles}>{item.description}</Html>)
											) : (
												<Text style={styles.not_found}>No tasks have been created yet</Text>
											)}
										</View>
									</View>
									<View style={styles.private_notes}>
										<Text style={styles.meeting_title_text}>Private Notes</Text>
										<View style={styles.meeting_notes_inner}>
											{privateNoteDetail && privateNoteDetail.length > 0 ? (
												privateNoteDetail.map((item, index) => <Html stylesheet={styles}>{item.description}</Html>)
											) : (
												<Html stylesheet={styles}>{'No tasks have been created yet'}</Html>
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
										<Image style={styles.user_image} source={getSource(OKR_Profile_Pic, 0)} />
										<View style={styles.profile_info}>
											<Text style={styles.user_name}>{data?.requestedToEmployee.employeeName}</Text>
										</View>
									</View>
								</View>
							</View>
							<View style={styles.meeting_content}>
								<View style={styles.meeting_col2}>
									<View style={styles.other_meeting_notes}>
										<Text style={styles.meeting_title_text}>Notes</Text>
										<View style={styles.meeting_notes_inner}>
											<Html stylesheet={styles}>{html}</Html>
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
