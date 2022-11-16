import React from 'react';
import {
	Avatar,
	Box,
	ClickAwayListener,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from './OKRButton';
import { BottomArrowIcon, TeamUserIcon } from '../../config/svg/CommonSvgIcon';
import { EditTreeIcon } from '../../config/svg/CommonSvg';
import { CancelIcon } from '../../config/svg/Action';

export const OkrTeamDropdown: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [open, setOpen] = React.useState<Boolean>(false);
	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};
	return (
		<>
			<Box className={`okr-team-dropdown ${open ? 'active' : ''}`}>
				<OKRButton
					className={'dropdown-button'}
					text={'Select Your Team'}
					icon={<BottomArrowIcon />}
					handleClick={handleClick}
				></OKRButton>
				{open && (
					<ClickAwayListener onClickAway={handleClickAway}>
						<Box className='team-dropdown'>
							<Box className='dropdown-head'>
								<Typography>{t('myTeamLabel')}</Typography>
							</Box>
							<List component='div' disablePadding>
								<ListItem component='div' key={'key'} id={`team-list-`}>
									<ListItemText className='team-details' disableTypography>
										<ListItemAvatar>
											<Avatar className='team-avatar'>IO</Avatar>
										</ListItemAvatar>
										<Box className='team-info'>
											<Typography variant='h4'>Team Name</Typography>
											<Box display='flex'>
												<Typography variant='subtitle2'>
													<TeamUserIcon /> 24 {t('membersLabel')}
												</Typography>
											</Box>
										</Box>
									</ListItemText>
								</ListItem>
							</List>
						</Box>
					</ClickAwayListener>
				)}
			</Box>
			<Box className='user-team-wrap'>
				<Box className='user-info user-team-info'>
					<Box id={`team-avatar-`} className='user-img'>
						<Avatar className='avatar-default'>GP</Avatar>
					</Box>
					<Box className='user-info-details'>
						<Typography id={`team-fullname-`} variant='h4'>
							Full Name
						</Typography>
						<Typography id={`team-count-`} variant='subtitle2'>
							<span className='secondary-text-span'>20 {t('membersLabel')}</span>
							<span className='secondary-text-span no-member'>{t('noMemberLabel')}</span>
						</Typography>
					</Box>
				</Box>
				<OKRButton id={'edit-btn'} className={'action-btn'} icon={<EditTreeIcon />} title={t('editLabel')}></OKRButton>
				<OKRButton id={'delete-btn'} className={'action-btn'} icon={<CancelIcon />} title={t('delete')}></OKRButton>
			</Box>
		</>
	);
};
