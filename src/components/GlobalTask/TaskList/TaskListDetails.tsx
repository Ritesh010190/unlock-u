import React from 'react';
import { Avatar, Box, Checkbox, List, Tooltip, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { DeleteIcon } from '../../../config/svg/CommonSvg';
import { OKRButton } from '../../Common/OKRButton';
import { BorderCheckboxIcon, CheckedIcon } from '../../../config/svg/formElementIcons';
import { AvatarGroup } from '@material-ui/lab';
import { UserAvtarIcon } from '../../../config/svg/CommonSvgIcon';
import { Enums } from '../../../config/enums';
import { getUserName } from '../../../config/utils';
import { AlignNewArrow } from '../../../config/svg/ArrowSvg';

export const TaskListDetails: React.FC<any> = (props: any) => {
	const { allTaskList, showLoadMore, pageIndexVal, fetchGlobalTask, loader, filterDetails } = props;
	const { t } = useTranslation();
	const taskSourceResponses = [
		{
			sourceId: 1,
			sourceName: 'OKR',
			taskCount: 0,
		},
		{
			sourceId: 2,
			sourceName: 'CheckIn',
			taskCount: 0,
		},
		{
			sourceId: 3,
			sourceName: '1-on-1',
			taskCount: 1,
		},
		{
			sourceId: 4,
			sourceName: 'Generic',
			taskCount: 0,
		},
	];

	console.log('TaskListDetails ===> allTaskList ===>', allTaskList);

	return (
		<Box className='task-list-panel-area full-rectangular-card'>
			{allTaskList && allTaskList.length === Enums.ZERO ? (
				<>No Data Found</>
			) : allTaskList && allTaskList.length ? (
				<>
					<Box className='task-list-panel-head'>
						<Typography>{`Tasks(${allTaskList.length})`}</Typography>
					</Box>
					{allTaskList?.map((task: any, index: number) => (
						<Box className='task-list-panel' key={`global_task_list_item_index_${index + 1}`}>
							<Box className='task-list-panel-left'>
								<Box className='task-name-box'>
									<Checkbox
										className='task-checkbox'
										icon={<BorderCheckboxIcon />}
										checkedIcon={<CheckedIcon />}
										checked={task?.isCompleted || false}
										disabled={!task?.isEditEnable || true}
										aria-label='Task Checkbox'
									/>
									<Box className='task-name'>
										<Typography>{task?.taskName || ''}</Typography>
									</Box>
								</Box>
							</Box>
							<Box className='task-list-panel-right'>
								<Box className='user-avatar-group'>
									{/* {task?.assignedBy?.employeeId && task?.assignedTo?.employeeId ? (
										<AvatarGroup className='avatar-count-group' max={1}>
											{task?.assignedBy?.employeeId ? (
												<Tooltip arrow title={`${task?.assignedBy?.firstName} ${task?.assignedBy?.lastName}`}>
													{task?.assignedBy?.imagePath && task?.assignedBy?.imagePath.trim() !== '' ? (
														<Avatar src={task?.assignedBy?.imagePath} />
													) : task?.assignedBy?.firstName ? (
														<Avatar>{getUserName(task?.assignedBy)}</Avatar>
													) : (
														<></>
													)}
												</Tooltip>
											) : (
												<></>
											)}
											{task?.assignedTo?.employeeId ? (
												<Tooltip arrow title={`${task?.assignedTo?.firstName} ${task?.assignedTo?.lastName}`}>
													{task?.assignedTo?.imagePath && task?.assignedTo?.imagePath.trim() !== '' ? (
														<Avatar src={task?.assignedTo?.imagePath} />
													) : task?.assignedTo?.firstName ? (
														<Avatar>{getUserName(task?.assignedTo)}</Avatar>
													) : (
														<></>
													)}
												</Tooltip>
											) : (
												<></>
											)}
										</AvatarGroup>
									) : (
										<></>
									)} */}
									{task?.assignedBy?.employeeId && task?.assignedTo?.employeeId ? (
										<Box className='task-aligned-users'>
											{task?.assignedBy?.employeeId ? (
												<Box className='task-assigned-by'>
													<Tooltip arrow title={`${task?.assignedBy?.firstName} ${task?.assignedBy?.lastName}`}>
														{task?.assignedBy?.imagePath && task?.assignedBy?.imagePath.trim() !== '' ? (
															<Avatar src={task?.assignedBy?.imagePath} />
														) : task?.assignedBy?.firstName ? (
															<Avatar>{getUserName(task?.assignedBy)}</Avatar>
														) : (
															<></>
														)}
													</Tooltip>
													<Tooltip title='Task requested by you' arrow placement='bottom-start'>
														<span className='align-arrow'>
															<AlignNewArrow />
														</span>
													</Tooltip>
												</Box>
											) : (
												<></>
											)}
											{task?.assignedTo?.employeeId ? (
												<Box className='task-assigned-to'>
													<Tooltip arrow title={`${task?.assignedTo?.firstName} ${task?.assignedTo?.lastName}`}>
														{task?.assignedTo?.imagePath && task?.assignedTo?.imagePath.trim() !== '' ? (
															<Avatar src={task?.assignedTo?.imagePath} />
														) : task?.assignedTo?.firstName ? (
															<Avatar>{getUserName(task?.assignedTo)}</Avatar>
														) : (
															<></>
														)}
													</Tooltip>
												</Box>
											) : (
												<></>
											)}
										</Box>
									) : (
										<></>
									)}
								</Box>
							</Box>
						</Box>
					))}

					{/* <Box className='task-list-panel'>
						<Box className='task-list-panel-left'>
							<Box className='task-name-box'>
								<Checkbox
									className='task-checkbox'
									icon={<BorderCheckboxIcon />}
									checkedIcon={<CheckedIcon />}
									aria-label='Task Checkbox'
								/>
								<Box className='task-name'>
									<Typography>
										Conducting user research through interviews, surveys, and usability tests is a critical part of this
										process.
									</Typography>
								</Box>
							</Box>
						</Box>
						<Box className='task-list-panel-right'>
							<Box className='user-avatar-group'>
								<AvatarGroup className='avatar-count-group' max={1}>
									<Avatar alt='User Avtar'>NS</Avatar>
									<Avatar alt='User Avtar Count'>RS</Avatar>
								</AvatarGroup>
							</Box>
						</Box>
					</Box> */}
					{showLoadMore ? (
						<Box className='load-more-link'>
							<Typography
								onClick={() => {
									fetchGlobalTask(pageIndexVal || 0, 0);
								}}
								component={'span'}
							>
								{loader ? (
									<Box className='spinner'>
										<Box className='bounce1'></Box>
										<Box className='bounce2'></Box>
										<Box className='bounce3'></Box>
									</Box>
								) : (
									t('Load More')
								)}
							</Typography>
						</Box>
					) : (
						<></>
					)}
				</>
			) : (
				<></>
			)}
		</Box>
	);
};
