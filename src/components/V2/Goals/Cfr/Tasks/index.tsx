import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { NoRecord } from '../NoRecord';
import NotesImg from '../../../../../images/no-found-notes.svg';
import { Box, Checkbox, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';
import { DeleteIcon } from '../../../../../config/svg/CommonSvg';
import { CheckedIcon, BorderCheckboxIcon } from '../../../../Admin/svg/formElementIcons';

export const Tasks: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='tab-panel-inner'>
				<List className='task-lists'>
					<ListItem className='completed-task'>
						<Box className='task-box'>
							<Checkbox
								icon={<BorderCheckboxIcon />}
								checkedIcon={<CheckedIcon />}
								aria-label='Task Checkbox'
								checked
							/>
							<Typography>Add a description to this List, and see it appear above the tasks</Typography>
						</Box>
						<OKRButton className='delete-btn' icon={<DeleteIcon />} />
					</ListItem>
					<ListItem className='completed-task'>
						<Box className='task-box'>
							<Checkbox
								icon={<BorderCheckboxIcon />}
								checkedIcon={<CheckedIcon />}
								aria-label='Task Checkbox'
								checked
							/>
							<Typography>Try Dark Mode</Typography>
						</Box>
						<OKRButton className='delete-btn' icon={<DeleteIcon />} />
					</ListItem>
					<ListItem>
						<Box className='task-box'>
							<Checkbox icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} aria-label='Task Checkbox' />
							<Typography>
								Quickly jump to a Space/Folder/List or View by hitting 'k' and typing the first few letters
							</Typography>
						</Box>
						<OKRButton className='delete-btn' icon={<DeleteIcon />} />
					</ListItem>
					<ListItem>
						<Box className='task-box'>
							<Checkbox icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} aria-label='Task Checkbox' />
							<Typography>Create a reminder, then look at it in your inbox</Typography>
						</Box>
						<OKRButton className='delete-btn' icon={<DeleteIcon />} />
					</ListItem>
					<ListItem className='completed-task'>
						<Box className='task-box'>
							<Checkbox
								icon={<BorderCheckboxIcon />}
								checkedIcon={<CheckedIcon />}
								aria-label='Task Checkbox'
								checked
							/>
							<Typography>Check to see if you have any notifications</Typography>
						</Box>
						<OKRButton className='delete-btn' icon={<DeleteIcon />} />
					</ListItem>
				</List>
			</Box>
			{/* <Box className='tab-panel-inner no-record-available'>
				<NoRecord
					{...props}
					noRecordHead={t('noNotesHead')}
					noRecordMsg={t('noNotesMessage')}
					noRecordImg={NotesImg}
					noImgWidth={148}
				/>
			</Box> */}
		</>
	);
};
