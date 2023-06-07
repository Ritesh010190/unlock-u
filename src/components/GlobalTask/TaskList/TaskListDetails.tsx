import React from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { Enums } from '../../../config/enums';
import { TaskListItem } from './TaskListItem';
import { OKRButton } from '../../Common/OKRButton';

export const TaskListDetails: React.FC<any> = (props: any) => {
	const { allTaskList, showLoadMore, pageIndexVal, fetchGlobalTask, loader } = props;
	const { t } = useTranslation();

	return (
		<Box className='task-list-panel-area full-rectangular-card'>
			{allTaskList && allTaskList.length === Enums.ZERO ? (
				<>No Data Found</>
			) : allTaskList && allTaskList.length ? (
				<>
					<Box className='task-list-panel-inner'>
						<Box className='task-list-panel-head'>
							<Typography variant='h6'>{`Tasks (${allTaskList.length})`}</Typography>
						</Box>
						{allTaskList?.map((task: any, index: number) => (
							<TaskListItem {...props} task={task} index={index} />
						))}
					</Box>
					{showLoadMore ? (
						<Box className='load-more-area'>
							<OKRButton
								className='load-more-btn btn-small-text'
								handleClick={() => {
									fetchGlobalTask(pageIndexVal || 0, 0);
								}}
								text={
									loader ? (
										<Box className='spinner'>
											<Box className='bounce1'></Box>
											<Box className='bounce2'></Box>
											<Box className='bounce3'></Box>
										</Box>
									) : (
										t('viewMoreTasks')
									)
								}
							/>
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
