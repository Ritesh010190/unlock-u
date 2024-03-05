import React, { Fragment, useState, useEffect } from 'react';
import { Box, Chip, List, ListItem, Typography, Tooltip, Avatar } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { EditIcon, SortingIcon, UserAvtarIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../../Common/OKRButton';
import { DeleteIcon } from '../../../../../../config/svg/CommonSvg';
import { AvatarGroup } from '@material-ui/lab';

export const GoalCyclesList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='goal-cycles-listing'>
			<Box className='okr-list-panel-head'>
				<List component='ul' disablePadding>
					<ListItem className='goal-cycles-col1'>
						<Typography variant='body2' className='sort-title asc'>
							<span className='sortable-label'>
								<span className='txt-wrap'>
									{t('nameLabel')} <SortingIcon />
								</span>
							</span>
						</Typography>
					</ListItem>
					<ListItem className='goal-cycles-col2'>
						<Typography variant='body2' className='sort-title'>
							<span className={`sortable-label `}>
								<span className='txt-wrap'>
									{t('timeFrameText')} <SortingIcon />
								</span>
							</span>
						</Typography>
					</ListItem>
					<ListItem className='goal-cycles-col3'>
						<Typography variant='body2' className='sort-title'>
							<span className={`sortable-label `}>
								<span className='txt-wrap'>
									{t('settingDurationLabel')} <SortingIcon />
								</span>
							</span>
						</Typography>
					</ListItem>
					<ListItem className='goal-cycles-col4'>
						<Typography variant='body2' className='sort-title'>
							<span className={`sortable-label `}>
								<span className='txt-wrap'>
									{t('numberUser')} <SortingIcon />
								</span>
							</span>
						</Typography>
					</ListItem>
					<ListItem className='goal-cycles-col5'>
						<Typography variant='body2' className='sort-title'>
							<span className={`sortable-label `}>
								<span className='txt-wrap'>
									{t('statusLabel')} <SortingIcon />
								</span>
							</span>
						</Typography>
					</ListItem>
				</List>
			</Box>

			<Box className={`goal-cycles-list-content heighlight-row`}>
				<List component='ul' disablePadding>
					<ListItem className='goal-cycles-col1'>
						<Typography>2025</Typography>
						<Box className='goal-cycles-list-actions'>
							<OKRButton icon={<EditIcon />} title={t('editLabel')} />
							<OKRButton icon={<DeleteIcon />} title={t('delete')} />
						</Box>
					</ListItem>
					<ListItem className='goal-cycles-col2'>
						<Typography variant='h4'>Jan 1, 2024 - Dec 31, 2024</Typography>
					</ListItem>
					<ListItem className='goal-cycles-col3'>
						<Typography variant='h4'>Jan 1, 2024 - Jan 31, 2024</Typography>
					</ListItem>
					<ListItem className='goal-cycles-col4'>
						<Box className='user-avatar-count'>
							<AvatarGroup className='avatar-count-group' max={1}>
								<Avatar className='avatar-default-grey' alt='User Avtar'>
									<UserAvtarIcon />
								</Avatar>
								<Avatar alt='User Avtar Count' className='count-more-then-two'>
									999
								</Avatar>
							</AvatarGroup>
						</Box>
					</ListItem>
					<ListItem className='goal-cycles-col5'>
						<Chip className='goal-cycles-chip' label={t('publishedLevel')} />
					</ListItem>
				</List>
			</Box>
			<Box className={`goal-cycles-list-content`}>
				<List component='ul' disablePadding>
					<ListItem className='goal-cycles-col1'>
						<Typography>2025</Typography>
						<Box className='goal-cycles-list-actions'>
							<OKRButton icon={<EditIcon />} title={t('editLabel')} />
							<OKRButton icon={<DeleteIcon />} title={t('delete')} />
						</Box>
					</ListItem>
					<ListItem className='goal-cycles-col2'>
						<Typography variant='h4'>Jan 1, 2024 - Dec 31, 2024</Typography>
					</ListItem>
					<ListItem className='goal-cycles-col3'>
						<Typography variant='h4'>Jan 1, 2024 - Jan 31, 2024</Typography>
					</ListItem>
					<ListItem className='goal-cycles-col4'>
						<Box className='user-avatar-count'>
							<AvatarGroup className='avatar-count-group' max={1}>
								<Avatar className='avatar-default-grey' alt='User Avtar'>
									<UserAvtarIcon />
								</Avatar>
								<Avatar alt='User Avtar Count' className=''>
									99
								</Avatar>
							</AvatarGroup>
						</Box>
					</ListItem>
					<ListItem className='goal-cycles-col5'>
						<Chip className='goal-cycles-chip' label={t('publishedLevel')} />
					</ListItem>
				</List>
			</Box>
			<Box className={`goal-cycles-list-content`}>
				<List component='ul' disablePadding>
					<ListItem className='goal-cycles-col1'>
						<Typography>2025</Typography>
						<Box className='goal-cycles-list-actions'>
							<OKRButton icon={<EditIcon />} title={t('editLabel')} />
							<OKRButton icon={<DeleteIcon />} title={t('delete')} />
						</Box>
					</ListItem>
					<ListItem className='goal-cycles-col2'>
						<Typography variant='h4'>Jan 1, 2024 - Dec 31, 2024</Typography>
					</ListItem>
					<ListItem className='goal-cycles-col3'>
						<Typography variant='h4'>Jan 1, 2024 - Jan 31, 2024</Typography>
					</ListItem>
					<ListItem className='goal-cycles-col4'>
						<Box className='user-avatar-count'>
							<AvatarGroup className='avatar-count-group' max={1}>
								<Avatar className='avatar-default-grey' alt='User Avtar'>
									<UserAvtarIcon />
								</Avatar>
								<Avatar alt='User Avtar Count' className=''>
									9
								</Avatar>
							</AvatarGroup>
						</Box>
					</ListItem>
					<ListItem className='goal-cycles-col5'>
						<Chip className='goal-cycles-chip' label={t('publishedLevel')} />
					</ListItem>
				</List>
			</Box>
		</Box>
	);
};
