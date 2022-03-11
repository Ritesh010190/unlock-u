import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { NoRecord } from '../NoRecord';
import NotesImg from '../../../../../images/no-found-notes.svg';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';
import { KebabIcon } from '../../../../../config/svg/CommonSvg';

export const Notes: React.FC<any> = (props) => {
	const { t } = useTranslation();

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
					<ListItem>
						<Box className='notes-list-content'>
							<Typography variant='h5'>
								<a href='#'>@hannah</a>, <a href='#'>@esther</a> Direct repair of aneurysm, pseudoaneurysm, or excision
								(partial or total) and graft insertion, with or without patch graft; for ruptured aneurysm, abdominal
								aorta involving iliac vessels (common, hypogastric, external)
							</Typography>
							<Typography variant='body2'>Mar 4, 2022 10:18</Typography>
						</Box>

						<OKRButton className='role-menu-btn' icon={<KebabIcon />} />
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
						<OKRButton className='notes-menu-btn' icon={<KebabIcon />} />
					</ListItem>
				</List>
			</Box>
		</>
	);
};
