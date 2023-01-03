import React, { useState, useEffect } from 'react';
import { Box, Checkbox, InputAdornment, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { CancelIcon, TickIcon } from '../../../config/svg/Action';
import { BorderCheckboxIcon, CheckedIcon } from '../../../config/svg/formElementIcons';
import { AddIconSvg, DeleteIcon } from '../../../config/svg/CommonSvg';

export const OneOnOneTaskList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='ans-box'>
			<TextField
				//inputRef={inputRef}
				fullWidth
				className={`accomplish-answer ${props.editorText ? 'accomplish-ans-edit' : ''}`}
				id='accomplish-answer'
				placeholder={t('Create a Task')}
				//value={editorText}
				//onChange={handleTaskOnChange}
				InputProps={{
					startAdornment: (
						<InputAdornment position='start'>
							<AddIconSvg />
						</InputAdornment>
					),
					'aria-label': t('formNamePlaceHolder'),
					disableUnderline: true,
				}}
				InputLabelProps={{
					shrink: true,
				}}
			/>
			{/* {editorText && ( */}
			<Box className='accomplish-task-actions'>
				<OKRButton
					className='acc-task-cancel-btn'
					id={'acc-task-cancel-btn'}
					icon={<CancelIcon />}
					handleClick={(e) => {
						e.preventDefault();
						e.stopPropagation();
						//handleCancelTask();
					}}
				/>
				<OKRButton
					className={`acc-task-save-btn ${(!props.editorText || props.editorText.trim() === '') && 'btn-disabled'}`}
					id={'acc-task-save-btn'}
					icon={<TickIcon />}
					// disabled={showEditor && disableBtn === true}
					handleClick={(e: any) => {
						//handleAddNewTask();
					}}
				/>
			</Box>
			{/* )} */}

			<Box className='count-head'>
				{/* {props.taskCount.totalTask === 0 ? ( */}
				<Box className='count-head-no-task'>
					<Typography variant='h6'>{t('noTaskCreated')}</Typography>
				</Box>
				{/* ) : ( */}
				<Box className='count-head-text'>
					<Typography variant='h6'>
						{/* {t('taskCompletedText', {
								currentTask: props.taskCount.taskCompleted,
								totalTask: props.taskCount.totalTask,
							})} */}
					</Typography>
				</Box>
				{/* )} */}
			</Box>

			<Box className='accomplish-task'>
				{/* {allTasks.map((task: any, index: number) => ( */}
				<Box className='ans-box'>
					{/* <Box className='overlayTask'></Box> */}
					<Box className={`accomplish-ans-box `}>
						<Box className={`accomplish-task-box `}>
							<>
								<Checkbox
									className='task-checkbox'
									icon={<BorderCheckboxIcon />}
									checkedIcon={<CheckedIcon />}
									aria-label='Task Checkbox'
									//checked={props.task.isCompleted}
									//disabled={!canCheckInEdit() || task.isEditMode || task.disabled}
									//onChange={(e) => handleCompleteTask(e, task)}
								/>
								<TextField
									//disabled={!canCheckInEdit() || task.disabled}
									className={`accomplish-answer `}
									id='accomplish-answer'
									placeholder={t('typeToLinkKrLevel')}
									//value={task.taskName}
									multiline
									//onChange={(e) => handleTaskChange(e, index)}
									// InputProps={{
									// 	endAdornment:
									// 		task?.krLinked?.keyDescription || task?.isCompleted || !task?.isEditMode ? (
									// 			''
									// 		) : (
									// 			<InputAdornment position='start'>{t('typeToLinkLevel')}</InputAdornment>
									// 		),
									// }}
									//onBlur={(e) => handleBlurTask(e, index)}
									//onKeyDown={(e) => handleTaskOnEnter(e, task, index)}
								/>
							</>
							{/* ) : (
									<Box>
										<Typography>{task.taskName}</Typography>
									</Box>
								)} */}
							{/* {canCheckInEdit() && !isPastCycle && task?.isEditMode ? ( */}
							<Box className='accomplish-task-actions'>
								<OKRButton
									className='acc-task-cancel-btn'
									id='acc-task-cancel-btn'
									icon={<CancelIcon />}
									// handleClick={(e) => {
									// 	handleCancelUpdate(e, index);
									// }}
								/>
								<OKRButton
									className='acc-task-save-btn'
									id='acc-task-save-btn'
									icon={<TickIcon />}
									// handleClick={(e) => {
									// 	handleTaskUpdate(task);
									// }}
								/>
							</Box>
							{/* ) : isPastCycle ? (
									<></>
								) : null} */}
						</Box>

						{/* {canCheckInEdit() && !task?.isCompleted && !task.disabled && !isPastCycle ? ( */}
						<OKRButton className='delete-btn' icon={<DeleteIcon />} />
						{/* ) : isPastCycle ? (
								<></>
							) : null} */}
					</Box>
				</Box>
				{/* ))} */}
			</Box>
		</Box>
	);
};
