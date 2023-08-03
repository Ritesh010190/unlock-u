import React, { useState } from 'react';
import { Box, ClickAwayListener, Link, Paper, Popper, TextField, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';
import { CancelIcon, TickIcon } from '../../config/svg/Action';
import { DeleteIcon, EditIcon, LinkIcon, LinkKrIcon } from '../../config/svg/CommonSvg';
import CkEditor from '../Common/CkEditor/CkEditor';
import { OnlyLinkToolbar } from '../Common/CkEditor/CkEditorEnums';
import { link } from 'fs';
import { urlPatternValidation } from '../../config/utils';
import { ErrorIcon } from '../../config/svg/formElementIcons';

export const TaskLinkPopper: React.FC<any> = (props: any) => {
	const { callingFrom, handleTaskLinkChange, formDetails, setFormDetails } = props;
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = React.useState(null);
	const [open, setOpen] = useState(false);
	//const [linkData, setLinkData] = React.useState(formDetails.link);
	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen((prev) => !prev);
	};
	const [editTaskLinkId, setEditTaskLinkId] = useState<any>({});

	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
		//setFormDetails({ ...formDetails, link: linkList });
		handleTaskLinkChange(linkList);
		setLinkText('');
		setErrorMessage(staticErrorObject);
		setEditTaskLinkId({});
	};
	const [linkList, setLinkList] = useState<any>(formDetails.link || []);
	const staticErrorObject = {
		error: '',
		helperText: '',
		type: '',
	};
	const [errorMessage, setErrorMessage] = useState<any>(staticErrorObject);
	const [linkText, setLinkText] = useState('');
	const handlePopperScroll = (event: any, elementId: any) => {
		setTimeout(function () {
			let element = document.getElementById(elementId);
			if (element) {
				element.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
			}
		}, 100);
	};

	const handleLinkChange = (e: any) => {
		setLinkText(e.target.value);
		setErrorMessage(staticErrorObject);
	};
	const checkDisable = () => {
		if (formDetails && formDetails.taskLinks) {
			return false;
		}
		return true;
	};

	const addLinkTask = (isEdit = false) => {
		if (!urlPatternValidation(linkText)) {
			setErrorMessage({
				error: true,
				helperText: 'Please enter valid link',
				type: 'oneToOneTitle',
			});
		} else {
			if (isEdit) {
				let linkListCopy = [...linkList];
				linkListCopy[editTaskLinkId.linkIndex].link = linkText;
				setLinkList(linkListCopy);
				setLinkText('');
				setErrorMessage(staticErrorObject);
				setEditTaskLinkId({});
			} else {
				const linkObject = { taskLinkMappingId: 0, link: linkText, taskId: 0 };
				setLinkList([...linkList, linkObject]);
				setLinkText('');
			}
		}
	};

	const handleEditTaskLink = (editTaskLinkId: any, linkIndex: any) => {
		setEditTaskLinkId({ ...editTaskLinkId, linkIndex: linkIndex });
	};
	return (
		<>
			{/* <OKRButton
				className='blue-btn link-icon-btn'
				icon={<EditIcon />}
				title={t('Edit link')}
				handleClick={(e: any) => {
					handleClick(e);
					handlePopperScroll(e, 'taskLinkTextPopup');
				}}
			/> */}
			<OKRButton
				className='blue-btn link-icon-btn'
				icon={<LinkIcon />}
				title={t('Add link')}
				handleClick={(e: any) => {
					handleClick(e);
					handlePopperScroll(e, 'taskLinkTextPopup');
				}}
			/>
			{/* <Box className={`selected-item selected-kr-linking ${open ? 'active-popup' : ''}`}>
				<Tooltip arrow classes={{ popper: 'tooltip-layout12' }} title={<Box className='tooltip-text'>test</Box>}>
					<Box
						className={`kr-linking-name `}
						onClick={(e: any) => {
							handleClick(e);
							handlePopperScroll(e, 'taskLinkTextPopup');
						}}
					>
						<Typography variant='h6'>Link text</Typography>
					</Box>
				</Tooltip>
				<OKRButton className='cancel-btn' icon={<CancelIcon />} />
			</Box> */}
			{open && (
				<Popper
					className='task-kr-link-popup task-link-text-popup'
					open={open}
					anchorEl={anchorEl}
					placement='bottom-start'
					modifiers={{
						flip: {
							enabled: false,
						},
					}}
					id={'taskLinkTextPopup'}
				>
					<Paper>
						<ClickAwayListener
							onClickAway={() => {
								handleClose();
							}}
						>
							<Box className='task-popper-link'>
								{editTaskLinkId && (editTaskLinkId.linkIndex || editTaskLinkId.linkIndex === 0) ? (
									<> </>
								) : (
									<Box className='link-textfield textfield-wrap'>
										<TextField
											className='user-search-field helperText-bottom'
											id='add-link-field'
											placeholder={t('Add  Link')}
											fullWidth
											onChange={(e) => handleLinkChange(e)}
											value={linkText}
											error={errorMessage?.error || false}
											helperText={
												(errorMessage?.error && (
													<>
														<ErrorIcon />
														{errorMessage?.helperText || ''}
													</>
												)) ||
												''
											}
										/>
										<Box className='action-btn-wrap'>
											<Box className='textfield-action-btn'>
												<OKRButton
													className='cancel-btn'
													id={'cancel-btn'}
													icon={<CancelIcon />}
													//handleClick={handleCancelCreateTaskClick}
												/>
												<OKRButton
													className='save-btn'
													id={'save-btn'}
													icon={<TickIcon />}
													handleClick={() => {
														addLinkTask();
													}}
												/>
											</Box>
										</Box>
										{/* <OKRButton
											text={'Add'}
											className='btn-secondary'
											disabled={linkText.trim() === ''}
											handleClick={() => {
												addLinkTask();
											}}
										/> */}
									</Box>
								)}
								<Box className='added-link-list'>
									{linkList.length > 0 &&
										linkList.map((linkData: any, index: any) => {
											return editTaskLinkId.linkIndex === index ? (
												<Box className='link-textfield textfield-wrap'>
													<TextField
														className='user-search-field helperText-bottom'
														id='add-link-field'
														placeholder={t('Add  Link')}
														fullWidth
														onChange={(e) => handleLinkChange(e)}
														//value={linkText}
														defaultValue={linkData.link}
														error={errorMessage?.error || false}
														helperText={
															(errorMessage?.error && (
																<>
																	<ErrorIcon />
																	{errorMessage?.helperText || ''}
																</>
															)) ||
															''
														}
													/>
													<Box className='action-btn-wrap'>
														<Box className='textfield-action-btn'>
															<OKRButton
																className='cancel-btn'
																id={'cancel-btn'}
																icon={<CancelIcon />}
																disabled={linkText.trim() === ''}
																handleClick={() => {
																	setLinkText('');
																	setEditTaskLinkId({});
																}}
															/>
															<OKRButton
																className='save-btn'
																id={'save-btn'}
																icon={<TickIcon />}
																disabled={linkText.trim() === ''}
																handleClick={() => {
																	addLinkTask(true);
																}}
															/>
														</Box>
													</Box>
													{/* <OKRButton
														text={'Update'}
														className='btn-secondary'
														disabled={linkText.trim() === ''}
														handleClick={() => {
															addLinkTask(true);
														}}
													/>
													<OKRButton
														text={'Cancel'}
														className='btn-secondary'
														disabled={linkText.trim() === ''}
														handleClick={() => {
															setLinkText('');
															setEditTaskLinkId({});
														}}
													/> */}
												</Box>
											) : (
												<Box className='link-row'>
													<Box className='link-text'>
														<Link target='_blank' rel='noopener noreferrer' href={'https://qa.unlockokr.com/admin'}>
															{linkData.link}
														</Link>
													</Box>
													<Box className='btn-wrap'>
														<OKRButton
															id={'edit-btn'}
															className={'editIcon'}
															icon={<EditIcon />}
															title={t('editLabel')}
															handleClick={() => {
																handleEditTaskLink(linkData, index);
															}}
														/>
														<OKRButton
															id={'delete-btn'}
															className={'editIcon'}
															icon={<DeleteIcon />}
															title={t('delete')}
														/>
													</Box>
												</Box>
											);
										})}
									<Box className='link-row'>
										<Box className='link-text'>
											<Link target='_blank' rel='noopener noreferrer' href={'https://qa.unlockokr.com/admin'}>
												https://qa.unlockokr.com/admin
											</Link>
										</Box>
										<Box className='btn-wrap'>
											<OKRButton id={'edit-btn'} className={'editIcon'} icon={<EditIcon />} title={t('editLabel')} />
											<OKRButton id={'delete-btn'} className={'editIcon'} icon={<DeleteIcon />} title={t('delete')} />
										</Box>
									</Box>
								</Box>
							</Box>
							{/* <Box>
								<Box className={`task-link-text-popper ${!linkData ? 'no-data' : ''}`}>
									<CkEditor
										{...props}
										className={'inactive' || ''}
										value={formDetails && formDetails.taskLinks ? formDetails.taskLinks : ''}
										skipBlankCheck={true}
										handleEditorChange={(value: string) => {
											setLinkData(value);
										}}
										editorId={`requestOneOnOneAgenda`}
										placeHolderText={t('Write Link')}
										toolbar={OnlyLinkToolbar}
									/>
								</Box>
								<Box className='task-link-popup-actions'>
									<Box className='textfield-action-btn'>
										<OKRButton
											className='cross-btn'
											id={'cancel-btn'}
											icon={<CancelIcon />}
											handleClick={(e) => {
												handleClose();
											}}
										/>
										<OKRButton
											className='save-btn'
											id={'save-btn'}
											icon={<TickIcon />}
											disabled={!linkData}
											handleClick={(e: any) => {
												linkData && handleSaveData(e);
											}}
										/>
									</Box>
								</Box>
							</Box> */}
						</ClickAwayListener>
					</Paper>
				</Popper>
			)}
		</>
	);
};
