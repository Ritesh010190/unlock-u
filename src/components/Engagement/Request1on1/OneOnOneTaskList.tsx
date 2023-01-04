import React, { useState, useEffect } from 'react';
import { Box, Checkbox, InputAdornment, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { CancelIcon, TickIcon } from '../../../config/svg/Action';
import { BorderCheckboxIcon, CalendarIcon, CheckedIcon } from '../../../config/svg/formElementIcons';
import { AddIconSvg, DeleteIcon } from '../../../config/svg/CommonSvg';
import noRecordImg from '../../../images/no-found-notes.svg';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
export const OneOnOneTaskList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='one-on-one-task-row task-head-row'>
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
				</Box>

				<Box className='set-timeline-area'>
					<Box className='calender-date'>
						<Box className='timeline-field'>
							<Box className='calendar-btn'>
								<OKRButton tooltipClassName='tooltip-layout3' text={`Due Date`} icon={<CalendarIcon />} />
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
			<Box className='count-head'>
				<Box className='count-head-no-task'>
					<Box className='no-task-img'>
						<AnimatedIcon
							className='no-record-img'
							width={'100'}
							type='image/svg+xml'
							alt={'No Task'}
							imagePath={noRecordImg}
						/>
					</Box>
					<Box className='no-task-content'>
						<Typography variant='h6'>{t('noTaskCreated')}</Typography>
						<Typography variant='h6'>Create a list of actionable items.</Typography>
					</Box>
				</Box>

				<Box className='count-head-text'>
					<Typography variant='h6'>{t('taskCompletedText', { currentTask: 1, totalTask: 10 })}</Typography>
				</Box>
			</Box>

			<Box className='accomplish-task'>
				<Box className='one-on-one-task-row'>
					<Box className='ans-box'>
						{/* <Box className='overlayTask'></Box> */}
						<Box className={`accomplish-ans-box`}>
							<Box className={`accomplish-task-box`}>
								<>
									<Checkbox
										className='task-checkbox'
										icon={<BorderCheckboxIcon />}
										checkedIcon={<CheckedIcon />}
										aria-label='Task Checkbox'
									/>
									<TextField
										className={`accomplish-answer `}
										id='accomplish-answer'
										placeholder={t('Add Task')}
										//value={task.taskName}
										multiline
									/>
								</>
								{/* ) : (
									<Box>
										<Typography>{task.taskName}</Typography>
									</Box>
								)} */}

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
							</Box>

							<Box className='set-timeline-area'>
								<Box className='calender-date'>
									<Box className='timeline-field'>
										<Box className='calendar-btn'>
											<OKRButton tooltipClassName='tooltip-layout3' text={`Jan 24,2023`} icon={<CalendarIcon />} />
										</Box>
									</Box>
								</Box>
							</Box>

							<OKRButton className='delete-btn' icon={<DeleteIcon />} />
						</Box>
					</Box>
				</Box>
			</Box>
		</>
	);
};
