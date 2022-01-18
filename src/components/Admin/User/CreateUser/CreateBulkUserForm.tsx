import React, { Fragment } from 'react';
import { Box, Button, Link, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import UploadIcon from '../../images/upload-img-new.svg';
import { DeleteIcon } from '../../svg/CommonSvgIcon';
import '../../styles/bulkUserUpload.scss';

export const CreateBulkUserForm: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<Box className='bulk-user-content'>
			<Box className='upload-head'>
				<Typography variant='h5'>
					<Link>{t('downloadTemplate')}</Link> to <strong>include the users you would like to add</strong> then upload.
				</Typography>
				{/* <Typography className='info-content'>
					{t('UserBulkUploadFormat')} <span className='red'>*</span>
				</Typography>
				<Typography className='download-link'>
					<em>{t('UserBulkUploadNeedHelp')}</em> {t('UsersBulkUploadDownload')}
					<a target='_blank' rel='noopener noreferrer' href='#'>
						{t('UsersBulkUploadTemplate')}
					</a>
				</Typography> */}
			</Box>
			<Box className='upload-file'>
				<Box className='upload-file-inner'>
					<img src={UploadIcon} alt='Upload File' className='upload-img' />
					<Typography variant='h4'>
						Drag & Drop template to Upload, or <Link href='#'>{t('UsersBulkUploadBrowseFile')}</Link>
					</Typography>
				</Box>
			</Box>
			<Box className='error-log-link'>
				<Typography>
					{'Please find a complete '}
					{/* <JsonToExcel
						data={errorLogMessage}
						className='error-log-btn'
						filename='BulkUploadErrors'
						fields={{
							key: 'key',
							value: 'value',
						}}
						text={t('UsersBulkUploadErrorLog')}
					/> */}
				</Typography>
			</Box>

			<Box className='uploading-content'>
				<Box className='uploading-bar'>
					<Box className='bar'>
						<Box className='success'></Box>
						<Box className='inner-bar'>
							<Typography>{t('UsersBulkUploadFileName')}</Typography>
							<Button className='delete-icon'>
								<DeleteIcon />
							</Button>
						</Box>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
