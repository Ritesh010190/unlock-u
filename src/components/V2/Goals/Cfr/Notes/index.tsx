import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NoRecord } from '../NoRecord';
import NotesImg from '../../../../../images/no-found-notes.svg';
import { Box, List, ListItem, ListItemAvatar, ListItemText, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';
import { KebabIcon } from '../../../../../config/svg/CommonSvg';
import { PopperMenu } from '../../../../Admin/CommonComponent/PopperMenu';
import { DeleteIcon, EditIcon } from '../../../../Admin/svg/CommonSvgIcon';

export const Notes: React.FC<any> = (props) => {
	const [anchorEl, setAnchorEl] = useState(null);
	const [open, setOpen] = useState<boolean>(false);
	const [truncate, setTruncate] = useState<boolean>(true);
	const [showButton, setShowButton] = useState<boolean>(true);
	const { t } = useTranslation();
	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};

	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
	};
	const handleReadMoreClick = () => setTruncate(!truncate);
	return (
		<>
			<Box className='tab-panel-inner '>
				{/*added class when no record 'no-record-available'*/}
				{/* <NoRecord
					{...props}
					noRecordHead={t('noNotesHead')}
					noRecordMsg={t('noNotesMessage')}
					noRecordImg={NotesImg}
					noImgWidth={148}
				/> */}

				<List className='notes-list'>
					<ListItem className='highlighte'>
						<Box className='notes-list-content'>
							<Typography variant='h5' className={truncate ? 'truncate' : ''}>
								<a href='#'>@hannah</a>, <a href='#'>@esther</a> Direct repair of aneurysm, pseudoaneurysm, or excision
								(partial or total) and graft insertion, with or without patch graft; for ruptured aneurysm, abdominal
								aorta involving iliac vessels (common, hypogastric, external) Direct repair of aneurysm, pseudoaneurysm,
								or excision (partial or total) and graft insertion, with or without patch graft; for ruptured aneurysm,
								abdominal aorta involving iliac vessels (common, hypogastric, external) Direct repair of aneurysm,
								pseudoaneurysm, or excision (partial or total) and graft insertion, with or without patch graft; for
								ruptured aneurysm, abdominal aorta involving iliac vessels (common, hypogastric, external) Direct repair
								of aneurysm, pseudoaneurysm, or excision (partial or total) and graft insertion, with or without patch
								graft; for ruptured aneurysm, abdominal aorta involving iliac vessels (common, hypogastric, external)
							</Typography>
							{showButton && <a onClick={handleReadMoreClick} href='#'>{`Read ${truncate ? 'more' : 'less'}`}</a>}
							<Typography variant='body2'>Mar 4, 2022 10:18</Typography>
						</Box>
						<OKRButton
							className={`notes-menu-btn ${open ? 'active' : ''}`}
							handleClick={handleClick}
							icon={<KebabIcon />}
						/>
					</ListItem>

					<ListItem>
						<Box className='notes-list-content'>
							<Typography variant='h5'>
								Direct <u>repair</u> of aneurysm, pseudoaneurysm, or excision (partial or total) and graft insertion,
								with or without patch <i>graft</i>; for <strong>ruptured aneurysm</strong>, <a href='#'>@hannah</a>{' '}
								abdominal aorta
							</Typography>
							<Typography variant='body2'>Mar 4, 2022 10:18</Typography>
						</Box>
						<OKRButton
							className={`notes-menu-btn ${open ? 'active' : ''}`}
							handleClick={handleClick}
							icon={<KebabIcon />}
						/>
						<PopperMenu
							anchorEl={anchorEl}
							open={open}
							handleClose={handleClose}
							popperClassName={'popper-menu popper-menu-type2 popper-notes-menu'}
							{...props}
							children={
								<>
									<ListItem>
										<ListItemAvatar>
											<EditIcon />
										</ListItemAvatar>

										<ListItemText primary={t('editNotes')} />
									</ListItem>
									<ListItem>
										<ListItemAvatar>
											<DeleteIcon />
										</ListItemAvatar>
										<ListItemText primary={t('delete')} />
									</ListItem>
								</>
							}
						></PopperMenu>
					</ListItem>
				</List>
			</Box>
		</>
	);
};
