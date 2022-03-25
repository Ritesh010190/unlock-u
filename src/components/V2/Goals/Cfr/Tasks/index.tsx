import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Checkbox, List, ListItem, TextField } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';
import { DeleteIcon } from '../../../../../config/svg/CommonSvg';
import { CheckedIcon, BorderCheckboxIcon } from '../../../../Admin/svg/formElementIcons';
import { CancelIcon, TickIcon } from '../../../../../config/svg/Action';
import { NoRecord } from '../NoRecord';
import NotesImg from '../../../../../images/no-found-notes.svg';

export const Tasks: React.FC<any> = (props) => {
	const {
		allTasks,
		handleDeleteTask,
		handleCompleteTask,
		handleTaskUpdate,
		handleTaskChange,
		handleCancelUpdate,
		canEdit,
	} = props;
	const { t } = useTranslation();

	return (
		<>
			<Box className='tab-panel-inner'>
				{allTasks && allTasks.length > 0 &&
					<List className='task-lists'>
						{allTasks.map((task: any, index: number) => (
							<ListItem key={index} className={task.isCompleted ? 'completed-task' : ''}>
								<Box className={`task-box ${!canEdit ? 'task-view-only' : ''}`}>
									{!task.isEditMode &&
										<Checkbox
											className='task-checkbox'
											icon={<BorderCheckboxIcon />}
											checkedIcon={<CheckedIcon />}
											aria-label='Task Checkbox'
											checked={task.isCompleted}
											disabled={!canEdit}
											onChange={(e) => handleCompleteTask(e, task)}
										/>
									}
									<TextField disabled={!canEdit || task.isCompleted} onChange={(e) => handleTaskChange(e, index)} value={task.taskName} />
									{task.isEditMode && (
										<Box className='task-edit-actions'>
											<OKRButton
												className='task-edit-cancel'
												icon={<CancelIcon />}
												handleClick={(e) => {
													e.preventDefault();
													e.stopPropagation();
													handleCancelUpdate(e, index);
												}}
											/>
											<OKRButton
												className='task-edit-save'
												icon={<TickIcon />}
												handleClick={(e) => {
													e.preventDefault();
													e.stopPropagation();
													handleTaskUpdate(task);
												}}
											/>
										</Box>
									)}
								</Box>
								{canEdit && (
									<OKRButton
										handleClick={(e) => handleDeleteTask(e, task)}
										className='delete-btn'
										icon={<DeleteIcon />}
									/>
								)}
							</ListItem>
						))}
					</List>
				}
			</Box>
			{props.taskStatus === 'success' && allTasks.length === 0 && (
				<Box className='tab-panel-inner no-record-available'>
					<NoRecord
						{...props}
						noRecordHead={t('noTaskHead')}
						noRecordMsg={canEdit ? t('noTaskMessage') : t('noTaskCreated')}
						noRecordImg={NotesImg}
						noImgWidth={148}
					/>
				</Box>
			)}
		</>
	);
};
