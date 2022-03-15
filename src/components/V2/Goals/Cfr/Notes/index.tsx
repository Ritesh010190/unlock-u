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
							<Box className='collapse-content'>
								<Typography variant='h5' className={truncate ? 'truncate' : ''}>
									<a href='#'>@hannah</a>, <a href='#'>@esther</a> Direct repair of aneurysm, pseudoaneurysm, or
									excision (partial or total) and graft insertion, with or without patch graft; for ruptured aneurysm,
									abdominal aorta involving iliac vessels (common, hypogastric, external) Direct repair of aneurysm,
									pseudoaneurysm, or excision (partial or total) and graft insertion, with or without patch graft; for
									ruptured aneurysm, abdominal aorta involving iliac vessels (common, hypogastric, external) Direct
									repair of aneurysm, pseudoaneurysm, <strong>or excision</strong> (partial or total) and graft
									insertion, with or without patch graft; for ruptured aneurysm, abdominal aorta involving iliac vessels
									(common, hypogastric, external) Direct repair of aneurysm, pseudoaneurysm, or excision (partial or
									total) and graft insertion, with or without patch graft; for ruptured aneurysm, abdominal aorta
									involving iliac vessels (common, hypogastric, external)
								</Typography>
								{showButton && (
									<OKRButton
										className='btn2'
										handleClick={handleReadMoreClick}
										text={`Read ${truncate ? 'more' : 'less'}`}
									/>
								)}
							</Box>
							<Box className='timestamp'>
								<Typography variant='body2'>
									Mar 4, 2022 <span>10:18</span>
								</Typography>
								<Typography variant='body2'>{t('editedLabel')}</Typography>
							</Box>
						</Box>
						<OKRButton
							className={`notes-menu-btn ${open ? 'active' : ''}`}
							handleClick={handleClick}
							icon={<KebabIcon />}
						/>
					</ListItem>

					<ListItem>
						<Box className='notes-list-content'>
							<Box className='collapse-content'>
								<Typography variant='h5' className={truncate ? 'truncate' : ''}>
									<a href='#'>@hannah</a>, <a href='#'>@esther</a> Direct repair of aneurysm, pseudoaneurysm, or
									excision (partial or total) and graft insertion, with or without patch graft; for ruptured aneurysm,
									abdominal aorta involving iliac vessels (common, hypogastric, external) (common, hypogastric,
									external) Direct repair of aneurysm, pseudoaneurysm, <strong>or excision</strong>
								</Typography>
								<OKRButton
									className='btn2'
									handleClick={handleReadMoreClick}
									text={`Read ${truncate ? 'more' : 'less'}`}
								/>
							</Box>
							<Box className='timestamp'>
								<Typography variant='body2'>
									Mar 4, 2022 <span>10:18</span>
								</Typography>
							</Box>
						</Box>
						<OKRButton
							className={`notes-menu-btn ${open ? 'active' : ''}`}
							handleClick={handleClick}
							icon={<KebabIcon />}
						/>
					</ListItem>
				</List>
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
			</Box>
		</>
	);
};
