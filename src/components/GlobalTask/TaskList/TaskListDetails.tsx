import React from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { Enums } from '../../../config/enums';
import { TaskListItem } from './TaskListItem';

export const TaskListDetails: React.FC<any> = (props: any) => {
	const { allTaskList, showLoadMore, pageIndexVal, fetchGlobalTask, loader } = props;
	const { t } = useTranslation();

	return (
		<Box className='task-list-panel-area full-rectangular-card'>
			{allTaskList && allTaskList.length === Enums.ZERO ? (
				<>No Data Found</>
			) : allTaskList && allTaskList.length ? (
				<>
					<Box className='task-list-panel-head'>
						<Typography variant='h6'>{`Tasks (${allTaskList.length})`}</Typography>
					</Box>
					{allTaskList?.map((task: any, index: number) => (
						<TaskListItem {...props} task={task} index={index} />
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
