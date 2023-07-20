import React, { useState } from 'react';
import { Box, ClickAwayListener, Paper, Popper, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';
import { CancelIcon } from '../../config/svg/Action';
import { LinkIcon, LinkKrIcon } from '../../config/svg/CommonSvg';
import CkEditor from '../Common/CkEditor/CkEditor';

export const TaskLinkPopper: React.FC<any> = (props: any) => {
	const { callingFrom } = props;
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = React.useState(null);
	const [open, setOpen] = useState(false);
	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
	};
	const handlePopperScroll = (event: any, elementId: any) => {
		setTimeout(function () {
			let element = document.getElementById(elementId);
			if (element) {
				element.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
			}
		}, 100);
	};
	return (
		<>
			<OKRButton
				className='blue-btn link-icon-btn'
				icon={<LinkIcon />}
				title={t('Add Link')}
				handleClick={(e: any) => {
					handleClick(e);
					handlePopperScroll(e, 'taskLinkTextPopup');
				}}
			/>
			<Box className={`selected-item selected-kr-linking ${open ? 'active-popup' : ''}`}>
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
			</Box>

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
				container={callingFrom === 'GlobalTask' ? document.body : document.getElementById('kr-task-drawer')}
			>
				<Paper>
					<ClickAwayListener onClickAway={handleClose}>
						<Box className='task-link-text-popper'>
							<CkEditor
								{...props}
								className={'inactive' || ''}
								value={''}
								skipBlankCheck={true}
								// handleEditorChange={(value: string) => {
								// 	handleAgendaChange(value);
								// }}
								editorId={`requestOneOnOneAgenda`}
								//	removedPlugins={roleRemovePlugin}
								placeHolderText={t('Write Link')}
								showEmoticons={true}
							/>
						</Box>
					</ClickAwayListener>
				</Paper>
			</Popper>
		</>
	);
};
