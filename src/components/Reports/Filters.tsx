import {
	Avatar,
	Box,
	Checkbox,
	ClickAwayListener,
	FormControlLabel,
	List,
	ListItem,
	ListItemAvatar,
	ListItemIcon,
	ListItemText,
	Tooltip,
	Typography,
} from '@material-ui/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { CrossIcon, TeamUserIcon, UserReportingToIcon } from '../Admin/svg/CommonSvgIcon';
import { BorderCheckboxIcon, CheckedIcon, ErrorIcon } from '../Admin/svg/formElementIcons';
import { OKRButton } from '../Common/OKRButton';
import './style/filter.scss';
import { ReportsFilterIcon } from './svg/CommonSvgIcon';

const ReportFilter: React.FC<any> = (props: any) => {
	const [anchorEl, setAnchorEl] = React.useState<boolean>(true);
	const handleClick = (event: any) => {
		setAnchorEl((prev) => !prev);
	};
	const handleClose = (event: any) => {
		setAnchorEl(false);
	};
	const { t } = useTranslation();
	return (
		<ClickAwayListener onClickAway={handleClose}>
			<Box className='report-filter'>
				<OKRButton
					className={`report-filter-btn ${anchorEl ? 'active' : ''}`}
					icon={<ReportsFilterIcon />}
					text='Filters'
					handleClick={(e) => handleClick(e)}
				/>
				{anchorEl && (
					<Box className='filter-popover'>
						<Box className='connnector-icon'></Box>
						<Box className='action-btn action-btn-top'>
							<OKRButton className='btn-link' text={t('resetLabel')} />
							<OKRButton className='btn-cross' icon={<CrossIcon />} />
						</Box>
						<Box className='filter-popover-inner'>
							<Box className='col-head'>
								<Box className='col'>
									<Tooltip
										title={`${t('filterTeamTooltip')}`}
										arrow={true}
										classes={{ popper: 'tooltip-admin-layout3' }}
									>
										<FormControlLabel
											label={t('byTeamLabel')}
											control={
												<Checkbox onChange={(e) => ''} icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} />
											}
										/>
									</Tooltip>
								</Box>
								<Box className='col'>
									<FormControlLabel
										label={t('natureOfOKRs')}
										control={
											<Checkbox onChange={(e) => ''} icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} />
										}
									/>
								</Box>
							</Box>
							<Box className='col-content'>
								<Box className='col'>
									<List className='filter-list' component='div' disablePadding>
										<ListItem component='div' key={'index'}>
											<ListItemIcon>
												<Checkbox onChange={(e) => ''} icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} />
											</ListItemIcon>
											<ListItemText className='team-details' disableTypography>
												<ListItemAvatar>
													<Avatar src={''}>nn</Avatar>
												</ListItemAvatar>
												<Box className='team-info'>
													<Typography variant='h5'>Accounts and finance</Typography>
													<Box display='flex'>
														<Typography variant='subtitle2'>
															<TeamUserIcon /> 8
														</Typography>
														<Typography variant='subtitle2'>
															<UserReportingToIcon />
															hr
														</Typography>
													</Box>
												</Box>
											</ListItemText>
										</ListItem>
										<ListItem component='div' key={'index'}>
											<ListItemIcon>
												<Checkbox onChange={(e) => ''} icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} />
											</ListItemIcon>
											<ListItemText className='team-details' disableTypography>
												<ListItemAvatar>
													<Avatar src={''}>GM</Avatar>
												</ListItemAvatar>
												<Box className='team-info'>
													<Typography variant='h5'>Accounts and finance</Typography>
													<Box display='flex'>
														<Typography variant='subtitle2'>
															<TeamUserIcon /> 8
														</Typography>
														<Typography variant='subtitle2'>
															<UserReportingToIcon />
															hr
														</Typography>
													</Box>
												</Box>
											</ListItemText>
										</ListItem>
									</List>
								</Box>
								<Box className='col'>
									<List className='filter-list filter-list-nature' component='div' disablePadding>
										<ListItem component='div' key={'index'}>
											<ListItemIcon>
												<Checkbox onChange={(e) => ''} icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} />
											</ListItemIcon>
											<ListItemText className='team-details' disableTypography>
												<Typography variant='h5'>Operational</Typography>
											</ListItemText>
										</ListItem>
										<ListItem component='div' key={'index'}>
											<ListItemIcon>
												<Checkbox onChange={(e) => ''} icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} />
											</ListItemIcon>
											<ListItemText className='team-details' disableTypography>
												<Typography variant='h5'>Aspirational</Typography>
											</ListItemText>
										</ListItem>
									</List>
								</Box>
							</Box>
						</Box>
						<Box className='action-btn'>
							<Box className='information-message'>
								<Typography variant='h6'>
									<ErrorIcon />
									{t('filterInfoMessage')}
								</Typography>
							</Box>
							<OKRButton className='btn-secondary' text={t('applyLabel')} />
						</Box>
					</Box>
				)}
			</Box>
		</ClickAwayListener>
	);
};

export default ReportFilter;
