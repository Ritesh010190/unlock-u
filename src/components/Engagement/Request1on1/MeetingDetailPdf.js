import React, { Fragment } from 'react';
import { Page, Text, View, Image, Document, Font } from '@react-pdf/renderer';
import OKR_LOGO from '../../../images/unlock-talent.png';
import OKR_Profile_Pic from '../../../images/pdf-user.png';
import { getQuarterStartEnd, createUUID, getOkrProgressDetails, getMonthDate } from '../../../config/utils';
import OKR_FontReg from '../../../fonts/Roboto-Regular.ttf';
import OKR_FontLight from '../../../fonts/Roboto-Light.ttf';
import OKR_FontBold from '../../../fonts/Roboto-Bold.ttf';
import OKR_FontMedium from '../../../fonts/Roboto-Medium.ttf';
import { styles } from './MeetingDetailPdfStyle';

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

export function MeetingDetailPdf(props) {
	const userData = props.data;
	let { quarter, currentYear } = getQuarterStartEnd();

	return (
		<Fragment>
			<Document>
				<Page size='A4' style={styles.page} wrap>
					<View style={styles.page_wrap}>
						<View fixed style={styles.header_top}>
							<Image style={styles.okr_logo} source={getSource(OKR_LOGO, 0)} />
						</View>
						<View style={styles.header_middle}>
							{/* <View style={styles.profile_details}>
								<Image style={styles.user_image} source={getSource(OKR_Profile_Pic, 0)} />
								<View style={styles.profile_info}>
									<Text style={styles.user_name}>Smrita Gupta</Text>
									<View style={styles.users_info}>
										<Text style={styles.text1_small}>SW</Text>
									</View>
								</View>
							</View> */}
							<View style={styles.meeting_title}>
								<Text style={styles.meeting_title_text}>Title</Text>
								<Text style={styles.text1}>1-on-1 Meeting start 1</Text>
							</View>
							<View style={styles.meeting_agenda}>
								<Text style={styles.meeting_title_text}>Agenda</Text>
								<Text style={styles.text1}>1-on-1 Meeting start 1</Text>
							</View>
						</View>
						<View style={styles.meeting_section}>
							<View style={styles.meeting_content_head}>
								<View style={styles.meeting_col2}>
									<View style={styles.profile_details}>
										<Image style={styles.user_image} source={getSource(OKR_Profile_Pic, 0)} />
										<View style={styles.profile_info}>
											<Text style={styles.user_name}>Smrita Gupta</Text>
										</View>
									</View>
								</View>
								<View style={styles.meeting_col2}>
									<View style={styles.profile_details}>
										<Image style={styles.user_image} source={getSource(OKR_Profile_Pic, 0)} />
										<View style={styles.profile_info}>
											<Text style={styles.user_name}>Smrita Gupta</Text>
										</View>
									</View>
								</View>
							</View>
							<View style={styles.meeting_content}>
								<View style={styles.meeting_col2}>
									<View style={styles.meeting_notes}>
										<Text style={styles.text1}>Notes</Text>
										<View style={styles.meeting_notes_inner}>
											<Text style={styles.notes_text}>Notes content</Text>
										</View>
									</View>
									<View style={styles.meeting_notes}>
										<Text style={styles.text1}>Private Notes</Text>
										<View style={styles.meeting_notes_inner}>
											<Text style={styles.notes_text}>Private Notes</Text>
										</View>
									</View>
								</View>
								<View style={styles.meeting_col2}>
									<View style={styles.meeting_notes}>
										<Text style={styles.text1}>Notes</Text>
										<View style={styles.meeting_notes_inner}>
											<Text style={styles.notes_text}>Notes content</Text>
											<ul>
												<li>hghjhgj</li>
											</ul>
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
