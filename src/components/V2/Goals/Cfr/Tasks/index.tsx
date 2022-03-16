import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { NoRecord } from '../NoRecord';
import NotesImg from '../../../../../images/no-found-notes.svg';
import { Box, Checkbox, List, ListItem, TextField, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';
import { DeleteIcon } from '../../../../../config/svg/CommonSvg';
import { CheckedIcon, BorderCheckboxIcon } from '../../../../Admin/svg/formElementIcons';
import { AddText } from '../AddText';

export const Tasks: React.FC<any> = (props) => {
	const { t } = useTranslation();
	return (
		<>
			{/* <AddText {...props} showAvatar={false} placeholderText={t('addTaskPlaceholdarText')} />
			<Box className='count-head'>
				<Typography variant='body2'>{t('taskCompletedText', { currentTask: 0, toalTask: 5 })}</Typography>
			</Box> */}
			<Box className='tab-panel-inner'>
				<List className='task-lists'>
					<ListItem className='completed-task'>
						<Box className='task-box'>
							<Checkbox
								className='task-checkbox'
								icon={<BorderCheckboxIcon />}
								checkedIcon={<CheckedIcon />}
								aria-label='Task Checkbox'
								checked
							/>
							<TextField value={`Add a description to this List, and see it appear above the tasks`} />
						</Box>
						<OKRButton className='delete-btn' icon={<DeleteIcon />} />
					</ListItem>
					<ListItem className='completed-task'>
						<Box className='task-box'>
							<Checkbox
								className='task-checkbox'
								icon={<BorderCheckboxIcon />}
								checkedIcon={<CheckedIcon />}
								aria-label='Task Checkbox'
								checked
							/>
							<TextField value={`Try Dark Mode`} />
						</Box>
						<OKRButton className='delete-btn' icon={<DeleteIcon />} />
					</ListItem>
					<ListItem>
						<Box className='task-box'>
							<Checkbox
								className='task-checkbox'
								icon={<BorderCheckboxIcon />}
								checkedIcon={<CheckedIcon />}
								aria-label='Task Checkbox'
							/>
							<TextField
								value={`Quickly jump to a Space/Folder/List or View by hitting 'k' and typing the first few letters`}
							/>
						</Box>
						<OKRButton className='delete-btn' icon={<DeleteIcon />} />
					</ListItem>
					<ListItem>
						<Box className='task-box'>
							<Checkbox
								className='task-checkbox'
								icon={<BorderCheckboxIcon />}
								checkedIcon={<CheckedIcon />}
								aria-label='Task Checkbox'
							/>
							<TextField value={`Create a reminder, then look at it in your inbox`} />
						</Box>
						<OKRButton className='delete-btn' icon={<DeleteIcon />} />
					</ListItem>
					<ListItem className='completed-task'>
						<Box className='task-box'>
							<Checkbox
								className='task-checkbox'
								icon={<BorderCheckboxIcon />}
								checkedIcon={<CheckedIcon />}
								aria-label='Task Checkbox'
								checked
							/>
							<TextField value={`Check to see if you have any notifications`} />
						</Box>
						<OKRButton className='delete-btn' icon={<DeleteIcon />} />
					</ListItem>
				</List>
			</Box>
			{/* <Box className='tab-panel-inner no-record-available'>
				<NoRecord
					{...props}
					noRecordHead={t('noTaskHead')}
					noRecordMsg={t('noTaskMessage')}
					noRecordImg={NotesImg}
					noImgWidth={148}
				/>
			</Box> */}
		</>
	);
};
