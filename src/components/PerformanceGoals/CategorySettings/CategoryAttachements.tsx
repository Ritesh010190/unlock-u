import React, { useRef, useState } from 'react';
import { Box, Link, List, ListItem, Tab, Tabs, Typography } from '@material-ui/core';
import UploadIcon from '../../../images/upload-img-new.svg';
import { OKRButton } from '../../Common/OKRButton';
import { DeleteIcon, DownloadIcon } from '../../../config/svg/CommonSvgIcon';
import { ErrorIcon } from '../../../config/svg/formElementIcons';
import { DialogComponent } from '../../Admin/CommonComponent/DialogComponent';
import { UploadDocuments } from '../../PerformanceDevelopment/Common/UploadDocuments';

export const CategoryAttachments: React.FC<any> = (props) => {
	const { t, feedbackFormDetails, feedbackFormType, updateFeedbackFormDetails } = props;
	const inputFileRef = useRef<HTMLInputElement>(null);
	const preventDefault = (event: any) => event.preventDefault();
	const [modalProps, setModalProps] = useState({ open: false, type: '', message: '', module: '' });

	const uploadFile = (e: any) => {
		if (inputFileRef) {
			inputFileRef?.current?.click();
		}
	};
	const handleCloseModal = (e: any, type: any) => {
		e.preventDefault();
		setModalProps({ open: false, type: '', message: '', module: '' });
	};
	return (
		<Box className='bulk-user-content category-attachment'>
			{/* 	<Box
				className='upload-file'
				onClick={(event: any) => {
					uploadFile(event);
				}}
			>
				<Box className='upload-file-inner'>
					<img src={UploadIcon} alt='Upload File' className='upload-img' />
					<Typography variant='h4'>
						<Link id={'browse-btn'} href='#' onClick={preventDefault}>
							{t('UsersBulkUploadBrowseFile')}
						</Link>
					</Typography>
				</Box>
			</Box>
			<Box className='upload-file-notes'>
				<Typography variant='h6'>
					Note: Only .doc, .zip, .ppt, .pdf files are allowed Individual file upload size limit 5 MB
				</Typography>
			</Box>
			<Box className='uploading-content'>
				<Box className='uploading-attachments-list'>
					<List disablePadding>
						<ListItem>
							<span className='count'>1</span>
							<Box className='file-name'>
								<Typography>Infopro_learning_Sales.pptx</Typography>
								<Box className='attachment-action'>
									<OKRButton icon={<DownloadIcon />} title={t('download')} className='btn' />
									<OKRButton
										icon={<DeleteIcon />}
										title={t('delete')}
										className='btn'
										handleClick={() =>
											setModalProps({
												open: true,
												module: 'delete',
												type: 'deleteFile',
												message: t('UsersBulkUploadDeleteFile'),
											})
										}
									/>
								</Box>
							</Box>
						</ListItem>
						<ListItem>
							<span className='count'>2</span>
							<Box className='file-name'>
								<Typography>J&J_Case_Study_Sales_Team_2023 J&J_Case_Study_Sales_Team_2023</Typography>
								<Box className='attachment-action'>
									<OKRButton icon={<DownloadIcon />} title={t('download')} className='btn' />
									<OKRButton
										icon={<DeleteIcon />}
										title={t('delete')}
										className='btn'
										handleClick={() =>
											setModalProps({
												open: true,
												module: 'delete',
												type: 'deleteFile',
												message: t('UsersBulkUploadDeleteFile'),
											})
										}
									/>
								</Box>
							</Box>
						</ListItem>
					</List>
				</Box>
			</Box>
			<Box className='upload-result'>
				<Box className='no-error-mssg'>
					<ErrorIcon />
					<Typography variant='h5'>{t('noAttachmentsUploaded')}</Typography>
				</Box>
			</Box> */}
			<Box className='drawer-input-field'>
				<UploadDocuments
					{...props}
					updatePipFormDetails={() => {}}
					pipFormDetails={feedbackFormDetails}
					featureListType={6}
					moduleDetailId={props.kr.performanceGoalLinkedFormCategoryId}
					pipFormType={feedbackFormType}
					setLoader={() => {}}
				/>
			</Box>
			{modalProps.open && (
				<DialogComponent
					module='information'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Box>
	);
};
