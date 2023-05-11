import React, { useEffect } from 'react';
import { Box, Checkbox, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';
import { BorderCheckboxIcon, CheckedIcon } from '../../config/svg/formElementIcons';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import noRecordImg from '../../images/no-found-notes.svg';
import { getMonthDateYear } from '../../config/utils';
import { globalTaskDrawer } from '../../action/common';
import { useDispatch } from 'react-redux';
import { AddIconSvg } from '../../config/svg/CommonSvg';

export const TaskWidget: React.FC<any> = (props: any) => {
	const { globalTaskData, globalTaskLoading, toDoTaskCount, handleCompleteTask } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();

	const handleClick = (event: any) => {
		dispatch(globalTaskDrawer(true, false));
	};
	const handleClickCreate = (event: any) => {
		dispatch(globalTaskDrawer(true, true));
	};
	return (
		<Box className='dashboard-task-widget white-box'>
			<Box className='dashboard-widget-head'>
				<Typography variant='h6'>
					{t('toDoText')} {t('tasksHeadLabel')}
				</Typography>
				{globalTaskData && globalTaskData.length > 0 ? (
					<OKRButton
						className='btn-link-type1'
						text={`${t('allTasksLabel')} (${toDoTaskCount})`}
						handleClick={handleClick}
					/>
				) : (
					<>
						{globalTaskLoading ? (
							<></>
						) : (
							<OKRButton
								className='btn-link-type1'
								text={`${t('createTask')}`}
								handleClick={handleClickCreate}
								icon={<AddIconSvg />}
							/>
						)}
					</>
				)}
			</Box>

			<Box className={`task-widget-list ${globalTaskData && globalTaskData.length > 0 ? '' : 'no-task'}`}>
				{globalTaskData && globalTaskData.length > 0 ? (
					<List className='task-list'>
						{globalTaskData &&
							globalTaskData.length > 0 &&
							globalTaskData.map((item: any, index: any) => (
								<ListItem key={`task-list-${index}`}>
									<Box className='task-box'>
										<Checkbox
											className='task-checkbox'
											icon={<BorderCheckboxIcon />}
											checkedIcon={<CheckedIcon />}
											aria-label='Task Checkbox'
											checked={item.isCompleted}
											onChange={(e) => handleCompleteTask(e, item)}
											disabled={!item.isEditEnable}
										/>

										<Typography>
											{item.taskName.length > 80 ? (
												<Tooltip
													arrow
													title={item.taskName}
													aria-label='Task Name'
													classes={{ popper: 'tooltip-layout5' }}
												>
													<span>{item.taskName.substring(0, 80)}...</span>
												</Tooltip>
											) : (
												<span>{item.taskName}</span>
											)}
										</Typography>
									</Box>
									{item.dueDate ? (
										<Typography variant='h6' className='due-date'>
											{t('dueDateText')}: {getMonthDateYear(item.dueDate)}
										</Typography>
									) : (
										<Typography variant='h6' className='due-date'>
											{t('dueDateText')}: --
										</Typography>
									)}
								</ListItem>
							))}
					</List>
				) : (
					<>
						{globalTaskLoading ? (
							<>
								<Box className='no-todo-task'>
									<Typography>{t('loading')}</Typography>
								</Box>
							</>
						) : (
							<Box className='no-todo-task'>
								<Typography variant='h4'>{t('noHomeTaskHead')}</Typography>
								<Typography variant='h5' className='font-weight-normal'>
									{t('noHomeTaskDes')}
								</Typography>
								<Box className='no-task-img'>
									<AnimatedIcon
										className='no-record-img'
										width={'130'}
										type='image/svg+xml'
										alt={'No Task'}
										imagePath={noRecordImg}
									/>
								</Box>
							</Box>
						)}
					</>
				)}
			</Box>
			{/* <Box className='task-widget-footer'>
				{globalTaskData && globalTaskData.length > 0 ? (
					<OKRButton
						className='btn-primary'
						text={`${t('viewAllTasks')} (${toDoTaskCount})`}
						handleClick={handleClick}
					/>
				) : (
					<>
						{globalTaskLoading ? (
							<></>
						) : (
							<OKRButton className='btn-primary' text={`${t('createTask')}`} handleClick={handleClickCreate} />
						)}
					</>
				)}
			</Box> */}
		</Box>
	);
};
