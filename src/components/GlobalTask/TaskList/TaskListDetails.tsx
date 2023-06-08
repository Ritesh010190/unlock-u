import React from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { Enums } from '../../../config/enums';
import { TaskListItem } from './TaskListItem';
import { OKRButton } from '../../Common/OKRButton';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import NotesImg from '../../../images/no-found-notes.svg';

export const TaskListDetails: React.FC<any> = (props: any) => {
	const { allTaskList, showLoadMore, pageIndexVal, fetchGlobalTask, loader } = props;
	const { t } = useTranslation();

	return (
		<Box className='task-list-panel-area full-rectangular-card'>
			{allTaskList && allTaskList.length === Enums.ZERO ? (
				<Box className='welcome-content'>
					<Box textAlign='center'>
						<Typography variant='h2'>{t('noTaskFoundTitle')}</Typography>
						<Typography variant='h4'>{t('noTaskHead')}</Typography>
						<AnimatedIcon className='' width='230' type='image/svg+xml' alt={t('noTaskHead')} imagePath={NotesImg} />
					</Box>
				</Box>
			) : allTaskList && allTaskList.length ? (
				<>
					<Box className='task-list-panel-head'>
						<Typography variant='h6'>{`Tasks (${allTaskList.length})`}</Typography>
					</Box>
					<Box className='task-list-panel-inner'>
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
