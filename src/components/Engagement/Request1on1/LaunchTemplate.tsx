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

export const LaunchTemplate = (props: any) => {
	const {
		openLaunchForm,
		setOpenLaunchForm,
		oneToOneTitleOnLaunchError,
		setOneToOneTitleLaunchError,
		userDetail,
		currentUser,
	} = props;
	const { t } = useTranslation();

	const [formDetails, setFormDetails] = useState<any>();
	const [isFormEdited, setIsFormEdited] = useState<any>(false);

	useEffect(() => {
		if (openLaunchForm && openLaunchForm?.open && openLaunchForm?.details) {
			setFormDetails(openLaunchForm?.details || null);
		}
	}, [openLaunchForm]);

	const handleTitleChange = (e: any) => {
		const { name, value } = e?.target || {};
		setFormDetails({ ...formDetails, [name]: value });
	};
	const handleAgendaChange = (value: any, fieldName: string) => {
		setFormDetails({ ...formDetails, [fieldName]: value });
	};

	console.log('LaunchTemplate', openLaunchForm, formDetails);
	// console.log('LaunchTemplate ==> currentUser ===>', currentUser);
	// console.log('LaunchTemplate ==> userDetail ===>', userDetail);

	return (
		<Box className='launch-template'>
			<Box className='launch-template-row'>
				<TextField
					fullWidth
					className='helperText-bottom'
					label={
						<Fragment>
							<TitleIcon /> {t('titleLabel')}
						</Fragment>
					}
					placeholder={t('titleLabel')}
					required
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
					InputProps={{ 'aria-label': t('titleLabel'), disableUnderline: true }}
				/>
			</Box>
			<Box className='launch-template-row'>
				<FormLabel>
					<DocumentIcon /> {t('agendaLabel')}
				</FormLabel>
				<CkEditor
					{...props}
					className={'inactive' || ''}
					value={formDetails?.oneToOneRemark || ''}
					skipBlankCheck={true}
					handleEditorChange={(value: string) => {
						setIsFormEdited(true);
						handleAgendaChange(value, 'oneToOneRemark');
					}}
					editorId={`requestOneOnOneAgendaOnLaunch`}
					removedPlugins={roleRemovePlugin}
					placeHolderText={t('agendaLabel')}
				/>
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
							<Typography variant='h6'>
								Last updated:{' '}
								{formDetails?.updatedOn
									? getMonthDateYear(formDetails?.updatedOn)
									: formDetails?.createdOn
									? getMonthDateYear(formDetails?.createdOn)
									: ''}
							</Typography>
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

							<Typography variant='h6'>
								Last updated:{' '}
								{formDetails?.updatedOn
									? getMonthDateYear(formDetails?.updatedOn)
									: formDetails?.createdOn
									? getMonthDateYear(formDetails?.createdOn)
									: ''}
							</Typography>
						</Box>
					</Box>
				</Box>
				<Box className='user-content white-box'>
					<Box className='user-col'>
						<Box className='user-content-row'>
							<Typography variant='h4'>{t('notesLabel')}</Typography>
							<CkEditor
								{...props}
								className={'inactive' || ''}
								value={formDetails?.oneToOnePublicNotes || ''}
								skipBlankCheck={true}
								handleEditorChange={(value: string) => {
									setIsFormEdited(true);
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
									setIsFormEdited(true);
									handleAgendaChange(value, 'oneToOnePrivateNotes');
								}}
								editorId={`oneToOnePrivateNotes`}
								removedPlugins={roleRemovePlugin}
								placeHolderText={t('writeNotes')}
							/>
						</Box>
					</Box>
					<Box className='user-col'>
						<Box className='no-record-meeting'>
							<Typography variant='h2'>{t('noNotesMainHead')}</Typography>
							<Typography>{t('noNotesDes')}</Typography>
						</Box>
					</Box>
				</Box>
			</Box>
			<Box className='launch-template-row launch-template-btn-action'>
				<OKRButton
					
					//handleClick={}
					className={'btn-link'}
					id={'btn-delete'}
					text={t('cancelBtn')}
				/>
				<OKRButton
					//handleClick={}
					className={'btn-primary'}
					id={'btn-publish'}
					text={t('saveBtn')}
				/>
			</Box>
		</Box>
	);
};
