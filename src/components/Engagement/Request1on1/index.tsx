import React, { useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { AddIconSvg, DraftIcon } from '../../../config/svg/CommonSvg';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import LinearLoader from '../../Common/Loader';
import { MainDrawer } from '../../Admin/CommonComponent/MainDrawer';
import { RequestOneOnOneForm } from './RequestOneOnOneForm';

export const Request1on1 = (props: any) => {
	const { t } = useTranslation();

	const [loader, setLoader] = useState<boolean>(false);
	const [requestOneOnOneDrawer, setRequestOneOnOneDrawer] = useState<any>({ open: false, type: '' });

	const staticData = {
		requestId: 0,
		requestedTo: 0,
		onetoOneRemark: '',
		oneToOneTitle: '',
		isQuickLaunch: false,
	};

	const [formData, setFormData] = useState<any>(staticData);
	const [formDataUpdated, setFormDataUpdated] = useState<any>(false);
	const [isFormEdited, setIsFormEdited] = useState<any>(false);

	const handleClickRequestOneOnOneCreate = (event: any) => {
		setRequestOneOnOneDrawer({ open: true, type: 'Add' });
	};
	const handleDrawerClose = (event: any, type: string) => {
		if (type === 'save') {
			// handleSubmitRequestOneOneDetails(type);
		} else if (type === 'launch') {
		} else {
			setRequestOneOnOneDrawer({ open: false, type: '' });
		}
	};

	return (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}
			<Box className='eng-request-1on1-container'>
				<Box className={`pad-container no-records-area`}>
					<Box className='no-record-message'>
						<Box className='create-align-link-area'>
							<Typography variant='h2'>No 1-on-1 yet</Typography>
							<Typography>Be the first to send someone a 1-on-1 Request.</Typography>
							<Box className='create-align-card create-new-obj-card'>
								<Box className='card-left'>
									<RequestOneOnOneIcon2 />
									<Box>
										<Typography variant='h2'>{'1-on-1'}</Typography>
										<Typography>{'Lets arranged a 1-on-1 meeting  and assign actionable tasks.'}</Typography>
									</Box>
								</Box>
								<Box className='card-right'>
									<OKRButton
										handleClick={handleClickRequestOneOnOneCreate}
										title={t('createGoalLabel')}
										className='add-btn-white'
										id='create-new-obj'
										icon={<AddIconSvg />}
									/>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>

			{requestOneOnOneDrawer && requestOneOnOneDrawer?.open && (
				<MainDrawer
					open={requestOneOnOneDrawer?.open}
					transitionDuration={{ enter: 500, exit: 1000 }}
					headerTitle={t('requestOnetoOne')}
					loader={loader}
					children={
						<Box className='drawer-inner-content'>
							<RequestOneOnOneForm
								{...props}
								formData={formData}
								setFormData={setFormData}
								formDataUpdated={formDataUpdated}
								setFormDataUpdated={setFormDataUpdated}
								setIsFormEdited={setIsFormEdited}
								isEdit={false}
								editableDetails={{}}
							/>
						</Box>
					}
					saveButtonText={t('saveBtn')}
					draftButtonText={'Launch'}
					draftButtonIcon={<DraftIcon />}
					rightCloseBtn={false}
					isSaveDraft={true}
					isSaveButtonVisible={true}
					isSaveButtonDisabled={loader}
					isDraftButtonDisabled={loader}
					handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
					handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
					handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
					handleDraftButtonClick={(event: any) => handleDrawerClose(event, 'launch')}
				/>
			)}
		</>
	);
};
