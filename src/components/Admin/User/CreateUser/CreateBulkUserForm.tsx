import React, { Fragment, useRef } from 'react';
import { Box, Button, Link, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import UploadIcon from '../../images/upload-img-new.svg';
import { DeleteIcon, DownloadIcon } from '../../svg/CommonSvgIcon';
import '../../styles/bulkUserUpload.scss';
import { ErrorIcon } from '../../svg/formElementIcons';

export const CreateBulkUserForm: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const inputFileRef = useRef(null);
	return (
		<>
			<input ref={inputFileRef} type='file' style={{ display: 'none' }} />
			<Box className='bulk-user-content'>
				<Box className='upload-head'>
					<Typography variant='h5'>
						<Link>{t('downloadTemplate')}</Link>{' '}
						<span dangerouslySetInnerHTML={{ __html: t('bulkUploadHeading') }}></span>
					</Typography>
				</Box>
				<Box className='upload-file'>
					<Box className='upload-file-inner'>
						<img src={UploadIcon} alt='Upload File' className='upload-img' />
						<Typography variant='h4'>
							{t('bulkUploadDragText')} <Link href='#'>{t('UsersBulkUploadBrowseFile')}</Link>
						</Typography>
					</Box>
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
				<Box className='upload-result'>
					<Box className='no-error-mssg'>
						<ErrorIcon />
						<Typography variant='h5'>{t('noRecordsAdded')}</Typography>
					</Box>
					<Box className='download-error-link'>
						<DownloadIcon />
						<Link>{t('downloadErrorReportsText')}</Link>
					</Box>
				</Box>
				<Box className='note-text'>
					<Typography variant='subtitle1'>
						{t('RoleEditNote')}: {t('bulkUploadEmailNotify')}
					</Typography>
				</Box>
			</Box>
		</>
	);
};
