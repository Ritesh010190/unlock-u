import React from 'react';
import { Box, Typography, Link } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { DeleteIcon, EditIcon } from '../../config/svg/CommonSvg';
import { BackArrow } from '../../config/svg/GlobalSvg';
import { OKRButton } from '../Common/OKRButton';
import { BottomArrowIcon, CalendarIcon } from '../../config/svg/CommonSvgIcon';
import ClickAwayListener from '@material-ui/core/ClickAwayListener';
import List from '@material-ui/core/List/List';
import ListItem from '@material-ui/core/ListItem/ListItem';
import ListItemText from '@material-ui/core/ListItemText/ListItemText';

export const TimeFrameDropdown: React.FC<any> = (props: any) => {
	const { subPanel } = props;
	const { t } = useTranslation();
	const [open, setOpen] = React.useState<Boolean>(false);

	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};

	return (
		<Box
			className={`okr-team-dropdown ${open ? 'active' : ''} ${
				subPanel ? 'dropdown-multilist-item' : 'dropdown-list-item'
			}`}
		>
			<OKRButton
				className={'dropdown-button'}
				icon={<BottomArrowIcon />}
				handleClick={handleClick}
				text={subPanel ? '' : '8 Jan, 2023 - 31 Dec, 2024'}
			/>
			{open && (
				<ClickAwayListener onClickAway={handleClickAway}>
					<Box className='team-dropdown'>
						<Box className='team-dropdown-inner'>
							<List component='div' disablePadding>
								<ListItem component='div' key={'key'} id={`time-frame-list-`}>
									<ListItemText>8 Jan, 2023 - 31 Dec, 2024</ListItemText>
									<OKRButton title={t('editTimeFrame')} icon={<EditIcon />} className={'editIcon'} />
									<OKRButton title={t('deleteTimeFrame')} icon={<DeleteIcon />} className={'editIcon'} />
								</ListItem>
								<ListItem component='div' key={'key'} id={`time-frame-list-`}>
									<ListItemText>8 Jan, 2023 - 31 Dec, 2025</ListItemText>
									<OKRButton title={t('editTimeFrame')} icon={<EditIcon />} className={'editIcon'} />
									<OKRButton title={t('deleteTimeFrame')} icon={<DeleteIcon />} className={'editIcon'} />
								</ListItem>
								<ListItem component='div' key={'key'} id={`time-frame-list-`}>
									<ListItemText>8 Jan, 2023 - 31 Dec, 2026</ListItemText>
									<OKRButton title={t('editTimeFrame')} icon={<EditIcon />} className={'editIcon'} />
									<OKRButton title={t('deleteTimeFrame')} icon={<DeleteIcon />} className={'editIcon'} />
								</ListItem>
							</List>

							{subPanel ? (
								<>
									<Box className='dropdown-bottom-link'>
										<OKRButton
											id={'create-timeframe-btn'}
											className={'btn-link-type1'}
											icon={<CalendarIcon />}
											text={t('pastTimeframes')}
											handleClick={handlePastTimeFrame}
										/>
									</Box>
									<Box className='dropdown-multi-list-sub-panel'>
										<Box className='back-to-main'>
											<Typography variant='body2'>
												<Link id='back-btn'>
													<BackArrow /> {t('back')}
												</Link>
												{t('pastTimeframesHead')}
											</Typography>
										</Box>
										<List component='div' disablePadding>
											<ListItem component='div' key={'key'} id={`time-frame-list-`}>
												<ListItemText>8 Jan, 2023 - 31 Dec, 2024</ListItemText>
												<OKRButton title={t('editTimeFrame')} icon={<EditIcon />} className={'editIcon'} />
											</ListItem>
											<ListItem component='div' key={'key'} id={`time-frame-list-`}>
												<ListItemText>8 Jan, 2023 - 31 Dec, 2025</ListItemText>
												<OKRButton title={t('editTimeFrame')} icon={<EditIcon />} className={'editIcon'} />
											</ListItem>
										</List>
									</Box>
								</>
							) : (
								<Box className='dropdown-bottom-link'>
									<OKRButton
										id={'create-timeframe-btn'}
										className={'btn-link-type1'}
										icon={<CalendarIcon />}
										text={t('createTimeframe')}
									/>
								</Box>
							)}
						</Box>
					</Box>
				</ClickAwayListener>
			)}
		</Box>
	);
};
