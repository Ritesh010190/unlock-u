import React, { useState } from 'react';
import { Box, ClickAwayListener, Link, Paper, Popper, TextField, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';
import { CancelIcon, TickIcon } from '../../config/svg/Action';
import { DeleteIcon, EditIcon, LinkIcon, LinkKrIcon } from '../../config/svg/CommonSvg';
import CkEditor from '../Common/CkEditor/CkEditor';
import { OnlyLinkToolbar } from '../Common/CkEditor/CkEditorEnums';

export const TaskLinkPopper: React.FC<any> = (props: any) => {
	const { callingFrom, handleTaskLinkChange, formDetails } = props;
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = React.useState(null);
	const [open, setOpen] = useState(false);
	const [linkData, setLinkData] = React.useState(formDetails.taskLinks);
	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen((prev) => !prev);
	};
	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
		setLinkData('');
	};
	const handlePopperScroll = (event: any, elementId: any) => {
		setTimeout(function () {
			let element = document.getElementById(elementId);
			if (element) {
				element.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
			}
		}, 100);
	};

	const checkDisable = () => {
		if (formDetails && formDetails.taskLinks) {
			return false;
		}
		return true;
	};

	const handleSaveData = (e: any) => {
		console.log('dsfdssd');
		handleTaskLinkChange(linkData);
		handleClose();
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
					container={document.getElementById('text-linking')}
				>
					<Paper>
						<ClickAwayListener
							onClickAway={() => {
								handleClose();
							}}
						>
							<Box className='task-popper-link'>
								<Box className='link-textfield'>
									<TextField
										className='user-search-field'
										id='add-link-field'
										placeholder={t('Add  Link')}
										fullWidth
										//onChange={searchUser}
										//value={searchEmployeeText}
									/>
									<OKRButton text={'Add'} className='btn-secondary' />
								</Box>
								<Box className='added-link-list'>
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
