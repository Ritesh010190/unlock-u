import React, { useRef, useState } from 'react';
import { Drawer, IconButton, Typography, Button, Link } from '@material-ui/core';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import UploadIcon from '../../../images/upload-icon.svg';
import { useSnackbar } from 'notistack';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';
import { JsonToExcel } from 'react-json-excel';
import '../../../styles/pages/admin/users.scss';
import { AddIconFilled } from '../../../config/svg/Action';
import { useTranslation } from 'react-i18next';
import { DeleteIcon } from '../../../config/svg/CommonSvg';
import { BulkCsvTemplateUrl } from '../../../config/url';

export const BulkEmailsUpload = (props) => {
	const { uploadUser, handleDrawerClose, openDrawer, open, licenseDetails, getLicenseDetails } = props;
	const { t } = useTranslation();
	const preventDefault = (event) => event.preventDefault();
	const { enqueueSnackbar } = useSnackbar();
	const [loader, setLoader] = useState(false);

	/*========= Logo upload ==========*/
	const inputFileRef = useRef(null);
	const [uploadFileData, setUploadFileData] = useState({
		filePath: '',
		fileName: '',
		fileUploaded: false,
	});

	const handleBtnClick = () => {
		/*Collecting node-element and performing click*/
		inputFileRef.current.click();
	};
	const uploadFileHandler = async () => {
		if (uploadFileData.filePath) {
			const formData = new FormData();
			formData.append('formFile', uploadFileData.filePath);
			const response = await uploadUser(formData);
			if (Boolean(response) && response.data && response.data) {
				setUploadFileData({ ...uploadFileData, filePath: '', fileName: '', fileUploaded: false });
				return response.data;
			}
		}
	};

	const handleFileChange = async (e) => {
		const file = e.target.files[0];
		e.target.value = '';
		const fSize = file.size;
		const size = Math.round(fSize / 1024);
		const fileType = file.type;
		const format = ['application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
		if (size >= 1024) {
			enqueueSnackbar(t('fileSize1MB'), { variant: 'error', autoHideDuration: 5000 });
		} else if (!format.includes(fileType.toLowerCase())) {
			enqueueSnackbar(t('fileType4BulkUpload'), { variant: 'error', autoHideDuration: 5000 });
		} else {
			setUploadFileData({ ...uploadFileData, filePath: file, fileName: file.name, fileUploaded: true });
		}

		setErrorLogMessage([]);
	};

	/*==== Delete Popup ======*/
	const [modalProps, setModalProps] = useState({ open: false, type: '', message: '', module: '' });
	const removeFile = () => {
		setUploadFileData({ ...uploadFileData, filePath: null, fileName: '', fileUploaded: false });
	};
	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			if (modalProps.type === 'deleteFile') {
				removeFile();
			} else if (modalProps.type === 'closeDrawer') {
				handleDrawerClose('', '');
			} else if (modalProps.type === 'saveAndAdd') {
				submitRequest(e, 1);
			}
		}
		setModalProps({ open: false, type: '', message: '', module: '' });
	};
	/*=== Delete Popup End ===*/

	/*============ Download User List Upload Error Log ================*/
	const [errorLogMessage, setErrorLogMessage] = useState([]);

	/*============ Download User List Upload Error Log END ============*/
	const submitRequest = async (e, type) => {
		setLoader(true);
		if (uploadFileData.fileName && uploadFileData.fileUploaded) {
			try {
				setLoader(false);
				const fileUploadDetails = await uploadFileHandler();

				if (fileUploadDetails.status === 200) {
					enqueueSnackbar(t('fileUploaded'), { variant: 'success', autoHideDuration: 5000 });
					if (fileUploadDetails.entity && fileUploadDetails.entity.bulkErrors.length > 0) {
						// do nothing
					} else {
						if (type === 2) {
							handleDrawerClose('', '');
						}
					}
					getLicenseDetails();
				} else {
					const responseAPI = fileUploadDetails.messageList;
					const keys = Object.keys(responseAPI);
					const messages = keys.map((item) => responseAPI[item]);
					enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
				}

				if (fileUploadDetails.entity && fileUploadDetails.entity.bulkErrors.length > 0) {
					const errorDetail = fileUploadDetails.entity.bulkErrors;
					setErrorLogMessage(errorDetail);
				}
			} catch (err) {
				setLoader(false);
				enqueueSnackbar(t('errorUploadingFile'), { variant: 'error', autoHideDuration: 5000 });
			}
		} else {
			setLoader(false);
			enqueueSnackbar(`${t('UsersBulkUpload')}`, { variant: 'error', autoHideDuration: 5000 });
		}
	};
	/*======= Logo upload End ========*/

	const handleDrawerConfirmation = () => {
		if (uploadFileData.fileName && uploadFileData.fileUploaded) {
			setModalProps({
				open: true,
				module: 'user',
				type: 'closeDrawer',
				message: t('unSavedItemAlert'),
			});
		} else {
			handleDrawerClose('', '');
		}
	};
	return (
		<Drawer
			className='okr-drawer'
			anchor='right'
			open={open}
			onEscapeKeyDown={handleDrawerConfirmation}
			onBackdropClick={handleDrawerConfirmation}
		>
			<IconButton className='drawer-close-btn' id='drawer-close-btn' onClick={handleDrawerConfirmation}>
				<RightArrowIcon />
			</IconButton>

			<div className='okr-drawer-area'>
				<div className='drawer-head bulk-content'>
					<Typography variant='h3'>{t('EmailsBulkUpdateLabel')}</Typography>
					<Link className='add-user-btn' onClick={(e) => openDrawer(e, 'createUser')}>
						<AddIconFilled />
						{'Add a User'}
					</Link>
				</div>
				{loader && <LinearLoader />}

				{props.addUserType === 'users' && licenseDetails.note && (
					<div className='okr-form-notes errorMsg'>
						<Typography>
							<strong>{`${t('RoleEditNote')}:`}</strong> {licenseDetails.note}
						</Typography>
					</div>
				)}

				<input ref={inputFileRef} type='file' style={{ display: 'none' }} onChange={handleFileChange} />
				<div className='okr-drawer-content' id='custom-scroll'>
					<div className='okr-drawer-content-inner'>
						<div className='bulk-user-content'>
							<div className='upload-head'>
								<Typography className='info-content'>
									{t('UserBulkUploadFormat')} <span className='red'>*</span>
								</Typography>
								<Typography className='download-link'>
									<em>{t('EmailsBulkUpdateNeedHelp')}</em> {t('UsersBulkUploadDownload')}
									<a target='_blank' rel='noopener noreferrer' href={BulkEmailCsvTemplateUrl}>
										{t('UsersBulkUploadTemplate')}
									</a>
								</Typography>
							</div>
							<div className='upload-file' onClick={handleBtnClick}>
								<div className='upload-file-inner'>
									<img src={UploadIcon} alt='Upload File' className='upload-img' />
									<Typography variant='h4'>
										<Link href='#' onClick={preventDefault}>
											{t('UsersBulkUploadBrowseFile')}
										</Link>
									</Typography>
								</div>
							</div>
							<div className='error-log-link'>
								{errorLogMessage && errorLogMessage.length > 0 && (
									<Typography>
										{'Please find a complete '}
										<JsonToExcel
											data={errorLogMessage}
											className='error-log-btn'
											filename='BulkEmailUpdateErrors'
											fields={{
												key: 'key',
												value: 'value',
											}}
											text={t('UsersBulkUploadErrorLog')}
										/>
									</Typography>
								)}
							</div>
							{uploadFileData.filePath
								? uploadFileData.fileName && (
										<div className='uploading-content'>
											<div className='uploading-bar'>
												<div className='bar'>
													<div className='success'></div>
													<div className='inner-bar'>
														<Typography>
															{t('UsersBulkUploadFileName')}: {uploadFileData.fileName ? uploadFileData.fileName : ''}
														</Typography>
														<Button
															className='delete-icon'
															onClick={() =>
																setModalProps({
																	open: true,
																	module: 'delete',
																	type: 'deleteFile',
																	message: t('UsersBulkUploadDeleteFile'),
																})
															}
														>
															<DeleteIcon />
														</Button>
													</div>
												</div>
											</div>
										</div>
								  )
								: ''}
							<div className='okr-form-action'>
								<Button
									disabled={uploadFileData.fileName ? false : true}
									className='button-blue-border'
									color='primary'
									onClick={(e) => submitRequest(e, 2)}
								>
									{t('saveAndExitBtn')}
								</Button>
								<Button
									disabled={uploadFileData.fileName ? false : true}
									className='submitBtn btn-primary'
									color='primary'
									onClick={(e) =>
										setModalProps({
											open: true,
											module: 'saveAndAdd',
											type: 'saveAndAdd',
											message: t('BulkEmailsUpload'),
										})
									}
								>
									{t('saveAndAddBtn')}
								</Button>
							</div>
							<Typography className='note-content'>
								<span className='bold'>{t('RoleEditNote')}:</span>
								<br />
								{t('bulkUploadEmailNotify')}
							</Typography>
						</div>
					</div>
				</div>
			</div>
			{modalProps.open && (
				<AlertDialog
					module={modalProps.module ? modalProps.module : 'user'}
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Drawer>
	);
};

export default BulkEmailsUpload;
