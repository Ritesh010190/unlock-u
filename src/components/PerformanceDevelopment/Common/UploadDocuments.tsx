import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, FormLabel, Link, List, ListItem, ListItemText, Typography } from '@material-ui/core';
import { DeleteIcon, DownloadIcon } from '../../../config/svg/CommonSvg';
import UploadIcon from '../../../images/upload-img-new.svg';
import '../../../styles/pages/performance-development/upload-documents.scss';
import { OKRButton } from '../../Common/OKRButton';

export const UploadDocuments = (props: any) => {
	const { t } = useTranslation();
	const preventDefault = (event: any) => event.preventDefault();
	return (
		<Box className='upload-documents'>
			<FormLabel id='upload-document' component='legend' className='form-label'>
				<DownloadIcon />
				{t('uploadDocuments')}
			</FormLabel>
			<Box className='upload-file'>
				<Box className='upload-file-inner'>
					<img src={UploadIcon} alt='Upload File' className='upload-img' />
					<Box className='upload-right'>
						<Typography variant='h5'>
							{t('uploadText')}
							<Link id={'browse-btn'} href='#' onClick={preventDefault}>
								{t('UsersBulkUploadBrowseFile')}
							</Link>
						</Typography>
					</Box>
				</Box>
			</Box>
			<Box className='file-des'>
				<Typography variant='h6'>
					Only .doc, .zip, .ppt, .pdf files are allowed Individual file upload size limit 5 MB
				</Typography>
			</Box>
			<Box className='uploaded-document'>
				<List>
					<ListItem>
						<span className='count'>1</span>
						<Box className='file-name'>
							<Typography>Infopro_learning_sales.pptx</Typography>
							<Box className='action-btn'>
								<OKRButton icon={<DownloadIcon />} className='editIcon' />
								<OKRButton icon={<DeleteIcon />} className='editIcon' />
							</Box>
						</Box>
					</ListItem>
					<ListItem>
						<span className='count'>2</span>
						<Box className='file-name'>
							<Typography>Infopro_learning_sales.pptx</Typography>
							<Box className='action-btn'>
								<OKRButton icon={<DownloadIcon />} className='editIcon' />
								<OKRButton icon={<DeleteIcon />} className='editIcon' />
							</Box>
						</Box>
					</ListItem>
				</List>
			</Box>
		</Box>
	);
};
