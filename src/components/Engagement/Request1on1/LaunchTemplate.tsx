import React, { Fragment, useState, useEffect } from 'react';
import { Avatar, Box, FormLabel, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../styles/pages/engagement/one-on-one.scss';
import { ErrorIcon, TitleIcon } from '../../../config/svg/formElementIcons';
import { DocumentIcon } from '../../../config/svg/CommonSvgIcon';
import CkEditor from '../../Common/CkEditor/CkEditor';
import { roleRemovePlugin } from '../../Common/CkEditor/CkEditorEnums';
import { getMonthDateYear, getUserName } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { CancelIcon } from '../../../config/svg/Action';
import { OneOnOneTaskList } from './OneOnOneTaskList';

export const LaunchTemplate = (props: any) => {
	const {
		openLaunchForm,
		setOpenLaunchForm,
		oneToOneTitleOnLaunchError,
		setOneToOneTitleLaunchError,
		userDetail,
		currentUser,
		handleBackButtonOnClick,
		handleSaveLaunchEditRequestAPICall,
		isLaunchFormEdited,
		setIsLaunchFormEdited,
	} = props;
	const { t } = useTranslation();

	const [formDetails, setFormDetails] = useState<any>();

	useEffect(() => {
		if (openLaunchForm && openLaunchForm?.open && openLaunchForm?.details) {
			const { myNotes, otherNotes } = openLaunchForm?.details?.notesDetails || {};
			// console.log('notesDetails ===> ', myNotes, otherNotes);
			const oneToOnePublicNotesData =
				myNotes && myNotes.length > 0 ? myNotes.find((item: any) => !item.isPrivate) : null;
			const oneToOnePrivateNotesData =
				myNotes && myNotes.length > 0 ? myNotes.find((item: any) => item.isPrivate) : null;
			const notesData = {
				publicNoteId: oneToOnePublicNotesData?.noteId || 0,
				oneToOnePublicNotes: oneToOnePublicNotesData?.description || '',
				privateNoteId: oneToOnePrivateNotesData?.noteId || 0,
				oneToOnePrivateNotes: oneToOnePrivateNotesData?.description || '',
			};
			// console.log('notesData ===> ', notesData);
			setFormDetails({
				...openLaunchForm?.details,
				...notesData,
				otherNotes: otherNotes && otherNotes.length > 0 ? otherNotes.filter((item: any) => !item?.isPrivate) : [],
			});
		}
	}, [openLaunchForm]);

	const handleTitleChange = (e: any) => {
		e.preventDefault();
		const { name, value } = e?.target || {};
		setIsLaunchFormEdited(true);
		setFormDetails({ ...formDetails, [name]: value });
	};
	const handleAgendaChange = (value: any, fieldName: string) => {
		if (value && value !== formDetails[fieldName]) {
			// console.log('Default Load... handleAgendaChange', value, formDetails[fieldName]);
			setIsLaunchFormEdited(true);
		}
		setFormDetails({ ...formDetails, [fieldName]: value });
	};
	const handleSaveLaunchEditRequestClick = (event: any) => {
		// if (formDetails?.title) {
		handleSaveLaunchEditRequestAPICall(event, formDetails);
		// } else {
		// 	setOneToOneTitleLaunchError({
		// 		error: true,
		// 		helperText: 'Please enter title',
		// 		type: 'oneToOneLaunchTitle',
		// 	});
		// }
	};
	// console.log('LaunchTemplate', openLaunchForm, formDetails);
	// console.log('LaunchTemplate ==> currentUser ===>', currentUser);
	// console.log('LaunchTemplate ==> userDetail ===>', userDetail);

	return (
		<Box className='launch-template'>
			<Box className='launch-template-row'>
				<TextField
					fullWidth
					className={`helperText-bottom ${openLaunchForm?.details?.isReciver ? 'disabled-title' : ''}`}
					label={
						<Fragment>
							<TitleIcon /> {t('titleLabel')}
						</Fragment>
					}
					placeholder={t('addTitle')}
					name='title'
					value={formDetails?.title || ''}
					onChange={handleTitleChange}
					error={oneToOneTitleOnLaunchError?.error || false}
					helperText={
						(oneToOneTitleOnLaunchError?.error && (
							<>
								<ErrorIcon />
								{oneToOneTitleOnLaunchError?.helperText || ''}
							</>
						)) ||
						''
					}
					InputLabelProps={{
						shrink: true,
					}}
					InputProps={{
						'aria-label': t('titleLabel'),
						disableUnderline: true,
						readOnly: openLaunchForm?.details?.isReciver,
					}}
				/>
			</Box>
			<Box className='launch-template-row'>
				{openLaunchForm?.details?.isReciver ? (
					<>
						<FormLabel className='disabled-label'>
							<DocumentIcon /> {t('agendaLabel')}
						</FormLabel>
						<Box className='launch-agenda-content'>
							<Box className='long-text contributor-notes'>
								<Box dangerouslySetInnerHTML={{ __html: formDetails?.oneToOneRemark || '' }}></Box>
							</Box>
						</Box>
					</>
				) : (
					<>
						<FormLabel>
							<DocumentIcon /> {t('agendaLabel')}
						</FormLabel>
						<CkEditor
							{...props}
							className={'inactive' || ''}
							value={formDetails?.oneToOneRemark || ''}
							skipBlankCheck={true}
							handleEditorChange={(value: string) => {
								handleAgendaChange(value, 'oneToOneRemark');
							}}
							editorId={`requestOneOnOneAgendaOnLaunch`}
							removedPlugins={roleRemovePlugin}
							placeHolderText={t('writeAgendaLabel')}
						/>
					</>
				)}
			</Box>
			<Box className='launch-template-row'>
				<Box className='user-head'>
					<Box className='user-col'>
						<Box className='user-info v-center'>
							<Box className='user-img'>
								{/* <Avatar className='avatar-default'>SG</Avatar> */}
								{Boolean(userDetail?.imagePath) ? (
									<Avatar
										className='avatar-default'
										alt={`${userDetail?.firstName} ${userDetail?.lastName}`}
										src={userDetail?.imagePath}
									/>
								) : (
									<Avatar>{getUserName(userDetail)}</Avatar>
								)}
							</Box>
							<Box className='user-info-details'>
								<Typography variant='h4'>
									{userDetail?.firstName || ''} {userDetail?.lastName || ''}
								</Typography>
							</Box>
							<Typography className='owner-chip'>{t('mySelfTab')}</Typography>
							{/* <Typography variant='h6'>
								Last updated:{' '}
								{formDetails?.updatedOn
									? getMonthDateYear(formDetails?.updatedOn)
									: formDetails?.createdOn
									? getMonthDateYear(formDetails?.createdOn)
									: ''}
							</Typography> */}
						</Box>
					</Box>
					<Box className='user-col'>
						<Box className='user-info v-center'>
							<Box className='user-img'>
								{/* <Avatar className='avatar-default'>SG</Avatar> */}
								{Boolean(openLaunchForm?.details?.imagePath) ? (
									<Avatar
										className='avatar-default'
										alt={`${openLaunchForm?.details?.firstName} ${openLaunchForm?.details?.lastName}`}
										src={openLaunchForm?.details.imagePath}
									/>
								) : (
									<Avatar>{getUserName(openLaunchForm?.details)}</Avatar>
								)}
							</Box>
							<Box className='user-info-details'>
								<Typography variant='h4'>
									{openLaunchForm?.details?.firstName || ''} {openLaunchForm?.details?.lastName || ''}
								</Typography>
							</Box>

							{/* <Typography variant='h6'>
								Last updated:{' '}
								{formDetails?.updatedOn
									? getMonthDateYear(formDetails?.updatedOn)
									: formDetails?.createdOn
									? getMonthDateYear(formDetails?.createdOn)
									: ''}
							</Typography> */}
						</Box>
					</Box>
				</Box>
				<Box className='user-content white-box'>
					<Box className='user-col'>
						<Box className='user-content-row one-on-one-task'>
							<Typography variant='h4'>{t('tasksLabel')}</Typography>
							<OneOnOneTaskList {...props} />
						</Box>
						<Box className='user-content-row'>
							<Typography variant='h4'>{t('notesLabel')}</Typography>
							<CkEditor
								{...props}
								className={'inactive' || ''}
								value={formDetails?.oneToOnePublicNotes || ''}
								skipBlankCheck={true}
								handleEditorChange={(value: string) => {
									handleAgendaChange(value, 'oneToOnePublicNotes');
								}}
								editorId={`oneToOnePublicNotes`}
								removedPlugins={roleRemovePlugin}
								placeHolderText={t('writeNotes')}
							/>
						</Box>
						<Box className='user-content-row'>
							<Typography variant='h4'>{t('privateNotes')}</Typography>
							<CkEditor
								{...props}
								className={'inactive' || ''}
								value={formDetails?.oneToOnePrivateNotes || ''}
								skipBlankCheck={true}
								handleEditorChange={(value: string) => {
									handleAgendaChange(value, 'oneToOnePrivateNotes');
								}}
								editorId={`oneToOnePrivateNotes`}
								removedPlugins={roleRemovePlugin}
								placeHolderText={t('writeNotes')}
							/>
						</Box>
					</Box>
					<Box className='user-col'>
						<Box className='user-content-row one-on-one-task'>
							<Typography variant='h4'>{t('tasksLabel')}</Typography>
							<OneOnOneTaskList {...props} />
						</Box>
						{formDetails && formDetails?.otherNotes && formDetails?.otherNotes?.length > 0 ? (
							<Box className='user-content-row'>
								<Typography variant='h4'>Notes</Typography>
								<Box className='contributor-notes'>
									{formDetails?.otherNotes?.map((item: any, index: number) => (
										<Box className='long-text' key={`other_user_notes_${item?.noteId}`}>
											<Box
												//variant='h4'
												dangerouslySetInnerHTML={{ __html: item?.description || '' }}
											></Box>
										</Box>
									))}
								</Box>
							</Box>
						) : (
							<Box className='no-record-meeting'>
								<Typography variant='h2'>{t('noNotesMainHead')}</Typography>
								<Typography>{t('noNotesDes')}</Typography>
							</Box>
						)}
					</Box>
				</Box>
			</Box>
			<Box className='launch-template-row launch-template-btn-action'>
				<OKRButton handleClick={handleBackButtonOnClick} className={'btn-link'} text={t('cancelBtn')} />
				<OKRButton
					handleClick={handleSaveLaunchEditRequestClick}
					className={'btn-primary'}
					text={openLaunchForm?.type !== 'LaunchEdit' ? t('saveBtn') : t('update')}
				/>
			</Box>
		</Box>
	);
};
