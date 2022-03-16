import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NoRecord } from '../NoRecord';
import NotesImg from '../../../../../images/no-found-notes.svg';
import { Box, List, ListItem, ListItemAvatar, ListItemText, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';
import { KebabIcon } from '../../../../../config/svg/CommonSvg';
import { PopperMenu } from '../../../../Admin/CommonComponent/PopperMenu';
import { DeleteIcon, EditIcon } from '../../../../Admin/svg/CommonSvgIcon';
import { ReadMore } from '../ReadMore';

export const Notes: React.FC<any> = (props) => {
	const [anchorEl, setAnchorEl] = useState(null);
	const [open, setOpen] = useState<boolean>(false);
	const { t } = useTranslation();
	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
	};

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

				<List className='cfr-list' disablePadding>
					<ListItem className='highlight'>
						<Box className='cfr-list-inner'>
							<Box className='cfr-list-content'>
								<Box className='collapse-content'>
									<ReadMore
										text={
											<>
												<a href='#'>@hannah</a>, <a href='#'>@esther</a> Direct repair of aneurysm, pseudoaneurysm, or
												excision (partial or total) and graft insertion, with or without patch graft; for ruptured
												aneurysm, abdominal aorta involving iliac vessels (common, hypogastric, external) Direct repair
												of aneurysm, pseudoaneurysm, or excision (partial or total) and graft insertion, with or without
												patch graft; for ruptured aneurysm, abdominal aorta involving iliac vessels (common,
												hypogastric, external) Direct repair of aneurysm, pseudoaneurysm, <strong>or excision</strong>{' '}
												(partial or total) and graft insertion, with or without patch graft; for ruptured aneurysm,
												abdominal aorta involving iliac vessels (common, hypogastric, external) Direct repair of
												aneurysm, pseudoaneurysm, or excision (partial or total) and graft insertion, with or without
												patch graft; for ruptured aneurysm, abdominal aorta involving iliac vessels (common,
												hypogastric, external)
											</>
										}
									/>
								</Box>
								<Box className='timestamp'>
									<Typography variant='body2'>
										Mar 4, 2022 <span>10:18</span>
									</Typography>
									<Typography variant='body2'>{t('editedLabel')}</Typography>
								</Box>
							</Box>
							<OKRButton
								className={`menu-btn ${open ? 'active' : ''}`}
								handleClick={handleClick}
								icon={<KebabIcon />}
							/>
						</Box>
					</ListItem>

					<ListItem>
						<Box className='cfr-list-inner'>
							<Box className='cfr-list-content'>
								<Box className='collapse-content'>
									<ReadMore
										text={
											<>
												<a href='#'>@hannah</a>, <a href='#'>@esther</a> Direct repair of aneurysm, pseudoaneurysm, or
												excision (partial or total) and graft insertion, with or without patch graft; for ruptured
												aneurysm, abdominal aorta involving iliac vessels (common, hypogastric, external)
												<strong>or excision</strong>
											</>
										}
									/>
								</Box>
								<Box className='timestamp'>
									<Typography variant='body2'>
										Mar 4, 2022 <span>10:18</span>
									</Typography>
								</Box>
							</Box>
							<OKRButton
								className={`menu-btn ${open ? 'active' : ''}`}
								handleClick={handleClick}
								icon={<KebabIcon />}
							/>
						</Box>
					</ListItem>
				</List>
				<PopperMenu
					anchorEl={anchorEl}
					open={open}
					handleClose={handleClose}
					popperClassName={'popper-menu popper-menu-type2 popper-cfr-menu'}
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
