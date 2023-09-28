import React from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Button, Link, Tab, Tabs, Typography } from '@material-ui/core';
import { ErrorIcon } from '../../../../../config/svg/formElementIcons';
import { DeleteIcon, DownloadIcon } from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';
import { BulkCsvTemplateUrl } from '../../../../../config/url';
import UploadIcon from '../../../../../images/upload-img-new.svg';

export const ImportAdminOkr: React.FC<any> = (props) => {
	const { mainTabSelected, handleMainTabChange } = props;

	const { t } = useTranslation();

	function a11yMainProps(index: number) {
		return {
			id: `import-okr-tabpanel-${index}`,
			'aria-controls': `import-okr-tabpanel-${index}`,
		};
	}

	const preventDefault = (event: any) => event.preventDefault();
	return (
		<>
			<Box className='drawer-input-field'>
				<Tabs
					className='okr-tabs drawer-tabs import-okr-tab'
					value={mainTabSelected}
					onChange={handleMainTabChange}
					aria-label='Import Tabs'
				>
					<Tab label={t('importOkrs')} value={0} {...a11yMainProps(0)} />
				</Tabs>
			</Box>
			<Box className='drawer-tabs-panel default-okr-import-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					<input type='file' style={{ display: 'none' }} />
					<Box className='bulk-user-content'>
						<Box className='upload-head'>
							<Typography variant='h5'>
								<Link id={'download-temp'} target='_blank' rel='noopener noreferrer' href={BulkCsvTemplateUrl}>
									{t('downloadTemplate')}
								</Link>{' '}
								<span dangerouslySetInnerHTML={{ __html: t('bulkUploadHeading') }}></span>
							</Typography>
						</Box>
						<Box className='upload-file'>
							<Box className='upload-file-inner'>
								<img src={UploadIcon} alt='Upload File' className='upload-img' />
								<Typography variant='h4'>
									<Link id={'browse-btn'} href='#' onClick={preventDefault}>
										{t('UsersBulkUploadBrowseFile')}
									</Link>
								</Typography>
							</Box>
						</Box>
						<Box className='uploading-content'>
							<Box className='uploading-bar'>
								<Box className='bar'>
									<Box className='success'></Box>
									<Box className='inner-bar'>
										<Typography>{t('UsersBulkUploadFileName')}</Typography>
										<OKRButton className='delete-icon' icon={<DeleteIcon />} />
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
					</Box>
				</form>
			</Box>
		</>
	);
};
