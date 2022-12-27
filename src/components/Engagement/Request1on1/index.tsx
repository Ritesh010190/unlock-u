import React, { useState } from 'react';
import { Box, InputAdornment, List, ListItem, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { AddIconSvg, SearchIcon, DraftIcon } from '../../../config/svg/CommonSvg';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import '../../../styles/pages/engagement/one-on-one.scss';
import { FilterBox } from './FilterBox';
import { SortingIcon } from '../../../config/svg/CommonSvgIcon';
import { MeetingList } from './MeetingList';
import LinearLoader from '../../Common/Loader';
import { MainDrawer } from '../../Admin/CommonComponent/MainDrawer';
import { RequestOneOnOneForm } from './RequestOneOnOneForm';
import { LaunchTemplate } from './LaunchTemplate';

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
			<Box className='eng-1on1-container'>
				<Box className='request-sub-head'>
					<Box className={'request-filter-box'}>
						<FilterBox
							icon={<RequestOneOnOneIcon2 />}
							mainHead={t('pendingMeeting')}
							description={t('pendingMeetingDes')}
							bgColor={'white-color'}
							{...props}
						/>
						<FilterBox
							icon={<RequestOneOnOneIcon2 />}
							mainHead={t('launchedMeeting')}
							description={t('launchedMeetingDes')}
							bgColor={'white-color'}
							{...props}
						/>
					</Box>
					<OKRButton icon={<AddIconSvg />} className={'add-btn'} />
				</Box>
				<LaunchTemplate {...props} />
				<Box className='request-meeting'>
					<Box className='col-left'>
						<Box className='meeting-head'>
							<Typography variant='h2'>{t('meetings')}</Typography>
							<Box className='user-search'>
								<TextField
									className='search-text-field'
									id='user-src-field'
									placeholder={t('searchPeople')}
									fullWidth
									//value={searchValue}
									//onChange={(e) => handleChange(e)}
									//onKeyDown={(e) => searchClicked(e)}
									InputProps={{
										startAdornment: (
											<InputAdornment position='start'>
												<SearchIcon />
											</InputAdornment>
										),
									}}
								/>
							</Box>
						</Box>
						<MeetingList {...props} />
					</Box>
					<Box className='col-right'>
						<Box className='team-member-list'></Box>
					</Box>
				</Box>
				<Box className={`no-records-area`}>
					<Box className='no-record-message'>
						<Box className='create-align-link-area'>
							<Box className='no-record-head'>
								<Typography variant='h2'>{t('no1on1Yet')}</Typography>
								<Typography>{t('oneOnOneDes')}</Typography>
							</Box>
							<Box className='create-align-card create-new-obj-card'>
								<Box className='card-left'>
									<RequestOneOnOneIcon2 />
									<Box>
										<Typography variant='h2'>{t('requestOnetoOne')}</Typography>
										<Typography>{t('oneOnOneNoRecord')}</Typography>
									</Box>
								</Box>
								<Box className='card-right'>
									<OKRButton
										handleClick={handleClickRequestOneOnOneCreate}
										//title={t('createGoalLabel')}
										className='add-btn-white'
										id='one-on-one'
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
