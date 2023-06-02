import React, { useState } from 'react';
import { Avatar, Box, Checkbox, Chip, Collapse, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { TaskListDetails } from './TaskListDetails';
import { AvatarGroup } from '@material-ui/lab';
import { BorderCheckboxIcon, CheckedIcon } from '../../../config/svg/formElementIcons';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { HighPriorityIcon, LowPriorityIcon, MediumPriorityIcon } from '../../../config/svg/CommonSvg';

export const GroupByTaskList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [collapseTask, setCollapseTask] = useState(false);
	const handleCollapseTask = (e: any) => {
		setCollapseTask((prev) => !prev);
	};
	return (
		<>
			{/* Group By Delegate */}
			<Box className='tasks-collapsible full-rectangular-card group-by-delegate'>
				<Box className={`tasks-collapsible-body ${collapseTask ? 'expand-row' : ''}`}>
					<Box className='tasks-collapsible-head'>
						<Box className='tasks-collapsible-head-content'>
							<Box className='expand-collapse-icon'>{collapseTask ? '' : ''}</Box>
							<Box className='rotating-arrow' onClick={(e) => handleCollapseTask(e)}>
								<RightArrowIcon />
							</Box>
							<Box className='task-list-panel-head'>
								<Box className='user-info'>
									<Box className='user-img'>
										<Avatar className='avatar-default'>NS</Avatar>
									</Box>
									<Box className='user-info-details'>
										<Typography variant='h4'>Navin Sengar</Typography>
									</Box>
									<Typography component='span' className='myself-txt' variant='body2'>
										{t('mySelfLabel')}
									</Typography>
								</Box>
								<Typography variant='h6'>Tasks (4)</Typography>
							</Box>
						</Box>
					</Box>
					<Collapse className='tasks-collapsible-content' in={collapseTask} timeout='auto' unmountOnExit>
						<Box className='task-list-panel'>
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
											UX strategists are responsible for measuring the success of the product or service.
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className='task-list-panel-right'>
								<Box className='user-avatar-group'>
									<Box className='task-aligned-users'>
										<Box className='task-assigned-by'>
											<Tooltip arrow title={`Navin Pratap Sengar`}>
												<Avatar alt='User Avtar'>NS</Avatar>
											</Tooltip>
										</Box>
										<Box className='task-assigned-to'>
											<Tooltip arrow title={`Ritesh Shrivastava`}>
												<Avatar alt='User Avtar'>RS</Avatar>
											</Tooltip>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
						<Box className='task-list-panel'>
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
											Conducting user research through interviews, surveys, and usability tests is a critical part of
											this process.
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className='task-list-panel-right'>
								<Box className='user-avatar-group'>
									<Box className='task-aligned-users'>
										<Box className='task-assigned-by'>
											<Tooltip arrow title={`Navin Pratap Sengar`}>
												<Avatar alt='User Avtar'>NS</Avatar>
											</Tooltip>
										</Box>
										<Box className='task-assigned-to'>
											<Tooltip arrow title={`Ritesh Shrivastava`}>
												<Avatar alt='User Avtar'>RS</Avatar>
											</Tooltip>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
					</Collapse>
				</Box>
			</Box>
			{/* Group By Key Result */}
			<Box className='tasks-collapsible full-rectangular-card group-by-kr'>
				<Box className={`tasks-collapsible-body ${collapseTask ? 'expand-row' : ''}`}>
					<Box className='tasks-collapsible-head'>
						<Box className='tasks-collapsible-head-content'>
							<Box className='expand-collapse-icon'>{collapseTask ? '' : ''}</Box>
							<Box className='rotating-arrow' onClick={(e) => handleCollapseTask(e)}>
								<RightArrowIcon />
							</Box>
							<Box className='task-list-panel-head'>
								<Typography variant='h4'>Achieve OKR adoption in all teams</Typography>
								<Typography variant='h6'>Tasks (4)</Typography>
							</Box>
						</Box>
					</Box>
					<Collapse className='tasks-collapsible-content' in={collapseTask} timeout='auto' unmountOnExit>
						<Box className='task-list-panel'>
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
											UX strategists are responsible for measuring the success of the product or service.
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className='task-list-panel-right'>
								<Box className='user-avatar-group'>
									<Box className='task-aligned-users'>
										<Box className='task-assigned-by'>
											<Tooltip arrow title={`Navin Pratap Sengar`}>
												<Avatar alt='User Avtar'>NS</Avatar>
											</Tooltip>
										</Box>
										<Box className='task-assigned-to'>
											<Tooltip arrow title={`Ritesh Shrivastava`}>
												<Avatar alt='User Avtar'>RS</Avatar>
											</Tooltip>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
						<Box className='task-list-panel'>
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
											Conducting user research through interviews, surveys, and usability tests is a critical part of
											this process.
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className='task-list-panel-right'>
								<Box className='user-avatar-group'>
									<Box className='task-aligned-users'>
										<Box className='task-assigned-by'>
											<Tooltip arrow title={`Navin Pratap Sengar`}>
												<Avatar alt='User Avtar'>NS</Avatar>
											</Tooltip>
										</Box>
										<Box className='task-assigned-to'>
											<Tooltip arrow title={`Ritesh Shrivastava`}>
												<Avatar alt='User Avtar'>RS</Avatar>
											</Tooltip>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
					</Collapse>
				</Box>
			</Box>
			{/* Group By Priority */}
			<Box className='tasks-collapsible full-rectangular-card group-by-kr'>
				<Box className={`tasks-collapsible-body ${collapseTask ? 'expand-row' : ''}`}>
					<Box className='tasks-collapsible-head'>
						<Box className='tasks-collapsible-head-content'>
							<Box className='expand-collapse-icon'>{collapseTask ? '' : ''}</Box>
							<Box className='rotating-arrow' onClick={(e) => handleCollapseTask(e)}>
								<RightArrowIcon />
							</Box>
							<Box className='task-list-panel-head'>
								<Box className='priority-chip'>
									<Chip className='high-priority' icon={<HighPriorityIcon />} label='High' />
									<Chip className='medium-priority' icon={<MediumPriorityIcon />} label='Medium' />
									<Chip className='low-priority' icon={<LowPriorityIcon />} label='Low' />
								</Box>
								<Typography variant='h6'>Tasks (4)</Typography>
							</Box>
						</Box>
					</Box>
					<Collapse className='tasks-collapsible-content' in={collapseTask} timeout='auto' unmountOnExit>
						<Box className='task-list-panel'>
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
											UX strategists are responsible for measuring the success of the product or service.
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className='task-list-panel-right'>
								<Box className='user-avatar-group'>
									<Box className='task-aligned-users'>
										<Box className='task-assigned-by'>
											<Tooltip arrow title={`Navin Pratap Sengar`}>
												<Avatar alt='User Avtar'>NS</Avatar>
											</Tooltip>
										</Box>
										<Box className='task-assigned-to'>
											<Tooltip arrow title={`Ritesh Shrivastava`}>
												<Avatar alt='User Avtar'>RS</Avatar>
											</Tooltip>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
						<Box className='task-list-panel'>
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
											Conducting user research through interviews, surveys, and usability tests is a critical part of
											this process.
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className='task-list-panel-right'>
								<Box className='user-avatar-group'>
									<Box className='task-aligned-users'>
										<Box className='task-assigned-by'>
											<Tooltip arrow title={`Navin Pratap Sengar`}>
												<Avatar alt='User Avtar'>NS</Avatar>
											</Tooltip>
										</Box>
										<Box className='task-assigned-to'>
											<Tooltip arrow title={`Ritesh Shrivastava`}>
												<Avatar alt='User Avtar'>RS</Avatar>
											</Tooltip>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
					</Collapse>
				</Box>
			</Box>
			{/* Group By Source */}
			<Box className='tasks-collapsible full-rectangular-card group-by-source'>
				<Box className={`tasks-collapsible-body ${collapseTask ? 'expand-row' : ''}`}>
					<Box className='tasks-collapsible-head'>
						<Box className='tasks-collapsible-head-content'>
							<Box className='expand-collapse-icon'>{collapseTask ? '' : ''}</Box>
							<Box className='rotating-arrow' onClick={(e) => handleCollapseTask(e)}>
								<RightArrowIcon />
							</Box>
							<Box className='task-list-panel-head'>
								<Typography variant='h4'>1-on-1s</Typography>
								<Typography variant='h6'>Tasks (4)</Typography>
							</Box>
						</Box>
					</Box>
					<Collapse className='tasks-collapsible-content' in={collapseTask} timeout='auto' unmountOnExit>
						<Box className='task-list-panel'>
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
											UX strategists are responsible for measuring the success of the product or service.
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className='task-list-panel-right'>
								<Box className='user-avatar-group'>
									<Box className='task-aligned-users'>
										<Box className='task-assigned-by'>
											<Tooltip arrow title={`Navin Pratap Sengar`}>
												<Avatar alt='User Avtar'>NS</Avatar>
											</Tooltip>
										</Box>
										<Box className='task-assigned-to'>
											<Tooltip arrow title={`Ritesh Shrivastava`}>
												<Avatar alt='User Avtar'>RS</Avatar>
											</Tooltip>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
						<Box className='task-list-panel'>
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
											Conducting user research through interviews, surveys, and usability tests is a critical part of
											this process.
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className='task-list-panel-right'>
								<Box className='user-avatar-group'>
									<Box className='task-aligned-users'>
										<Box className='task-assigned-by'>
											<Tooltip arrow title={`Navin Pratap Sengar`}>
												<Avatar alt='User Avtar'>NS</Avatar>
											</Tooltip>
										</Box>
										<Box className='task-assigned-to'>
											<Tooltip arrow title={`Ritesh Shrivastava`}>
												<Avatar alt='User Avtar'>RS</Avatar>
											</Tooltip>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
					</Collapse>
				</Box>
			</Box>
			{/* Group By Week */}
			<Box className='tasks-collapsible full-rectangular-card group-by-source'>
				<Box className={`tasks-collapsible-body ${collapseTask ? 'expand-row' : ''}`}>
					<Box className='tasks-collapsible-head'>
						<Box className='tasks-collapsible-head-content'>
							<Box className='expand-collapse-icon'>{collapseTask ? '' : ''}</Box>
							<Box className='rotating-arrow' onClick={(e) => handleCollapseTask(e)}>
								<RightArrowIcon />
							</Box>
							<Box className='task-list-panel-head'>
								<Typography variant='h4'>1 May, 2023 - 7 May, 2023</Typography>
								<Typography variant='h6'>Tasks (4)</Typography>
							</Box>
						</Box>
					</Box>
					<Collapse className='tasks-collapsible-content' in={collapseTask} timeout='auto' unmountOnExit>
						<Box className='task-list-panel'>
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
											UX strategists are responsible for measuring the success of the product or service.
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className='task-list-panel-right'>
								<Box className='user-avatar-group'>
									<Box className='task-aligned-users'>
										<Box className='task-assigned-by'>
											<Tooltip arrow title={`Navin Pratap Sengar`}>
												<Avatar alt='User Avtar'>NS</Avatar>
											</Tooltip>
										</Box>
										<Box className='task-assigned-to'>
											<Tooltip arrow title={`Ritesh Shrivastava`}>
												<Avatar alt='User Avtar'>RS</Avatar>
											</Tooltip>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
						<Box className='task-list-panel'>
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
											Conducting user research through interviews, surveys, and usability tests is a critical part of
											this process.
										</Typography>
									</Box>
								</Box>
							</Box>
							<Box className='task-list-panel-right'>
								<Box className='user-avatar-group'>
									<Box className='task-aligned-users'>
										<Box className='task-assigned-by'>
											<Tooltip arrow title={`Navin Pratap Sengar`}>
												<Avatar alt='User Avtar'>NS</Avatar>
											</Tooltip>
										</Box>
										<Box className='task-assigned-to'>
											<Tooltip arrow title={`Ritesh Shrivastava`}>
												<Avatar alt='User Avtar'>RS</Avatar>
											</Tooltip>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
					</Collapse>
				</Box>
			</Box>
		</>
	);
};
