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
	const { secondFiltersOption, handleFilterOption, handleApplyFilter, handleResetFilter } = props;
	const [anchorEl, setAnchorEl] = React.useState<boolean>(false);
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
							<OKRButton className='btn-link' handleClick={handleResetFilter} text={t('resetLabel')} />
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
											<Checkbox
												icon={<BorderCheckboxIcon />}
												checkedIcon={<CheckedIcon />}
												onChange={(e) => handleFilterOption(e, 'selectAllNature')}
												checked={secondFiltersOption[0].isChecked && secondFiltersOption[1].isChecked}
												indeterminate={secondFiltersOption[0].isChecked !== secondFiltersOption[1].isChecked}
											/>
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
										{secondFiltersOption &&
											secondFiltersOption.length > 0 &&
											secondFiltersOption.map((item: any, index: any) => (
												<ListItem component='div' key={index}>
													<FormControlLabel
														control={
															<Checkbox
																onChange={(e) => handleFilterOption(e, 'natureOfOkr', item.okrNatureId)}
																checked={item.isChecked}
																icon={<BorderCheckboxIcon />}
																checkedIcon={<CheckedIcon />}
															/>
														}
														label={item.name}
													/>
												</ListItem>
											))}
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
							<OKRButton className='btn-secondary' handleClick={handleApplyFilter} text={t('applyLabel')} />
						</Box>
					</Box>
				)}
			</Box>
		</ClickAwayListener>
	);
};

export default ReportFilter;
