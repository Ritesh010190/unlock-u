import React, { Fragment } from 'react';
import { Page, Text, View, Image, Document, Font } from '@react-pdf/renderer';
import OKR_LOGO from '../../../images/Unlock-OKR-Logo.png';
import OKR_Profile_Pic from '../../../images/pdf-user.png';
import { getQuarterStartEnd, createUUID, getOkrProgressDetails, getMonthDate } from '../../../config/utils';
import OKR_FontReg from '../../../fonts/Roboto-Regular.ttf';
import OKR_FontLight from '../../../fonts/Roboto-Light.ttf';
import OKR_FontBold from '../../../fonts/Roboto-Bold.ttf';
import OKR_FontMedium from '../../../fonts/Roboto-Medium.ttf';
import { styles } from './OkrDetailPdfStyle';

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
	let { quarter, currentYear } = getQuarterStartEnd();

	return (
		<Fragment>
			<Document>
				<Page size='A4' style={styles.page} wrap>
					<View style={styles.page_wrap}>
						<View style={styles.header}>
							<View style={styles.header_bottom}>
								<View style={styles.profile_details}>
									<View style={styles.profile_info}>
										<Text style={styles.user_name}>Smrita Gupta</Text>
									</View>
								</View>
							</View>
						</View>
					</View>

					{/* <Text
						style={styles.pageNumber}
						render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
						fixed
					/> */}
				</Page>
			</Document>
		</Fragment>
	);
}
