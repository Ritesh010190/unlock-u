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
	Typography,
} from '@material-ui/core';
import * as React from 'react';
import { TeamUserIcon, UserReportingToIcon } from '../Admin/svg/CommonSvgIcon';
import { BorderCheckboxIcon, CheckedIcon } from '../Admin/svg/formElementIcons';
import { OKRButton } from '../Common/OKRButton';
import './style/filter.scss';
import { ReportsFilterIcon } from './svg/CommonSvgIcon';

const ReportFilter: React.FC<any> = (props: any) => {
	const [anchorEl, setAnchorEl] = React.useState<boolean>(false);
	const handleClick = (event: any) => {
		setAnchorEl((prev) => !prev);
	};
	const handleClose = (event: any) => {
		setAnchorEl(false);
	};
	return (
		<ClickAwayListener onClickAway={handleClose}>
			<Box className='report-filter'>
				<OKRButton icon={<ReportsFilterIcon />} text='Filters' handleClick={(e) => handleClick(e)} />
				{anchorEl && (
					<Box className='filter-popover'>
						<Box className='connnector-icon'></Box>
						<Box className='filter-popover-inner'>
							<Box className='col'>
								<FormControlLabel
									label='By Team'
									control={
										<Checkbox onChange={(e) => ''} icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} />
									}
								/>

								<List className='filter-list' component='div' disablePadding>
									<ListItem component='div' key={'index'}>
										<ListItemIcon>
											<Checkbox onChange={(e) => ''} icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} />
										</ListItemIcon>
										<ListItemText className='team-details' disableTypography>
											<ListItemAvatar>
												<Avatar src={''}>GM</Avatar>
											</ListItemAvatar>
											<Box className='team-info'>
												<Typography variant='h5'>Team Name</Typography>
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
								<FormControlLabel
									label='Nature of OKRs'
									control={
										<Checkbox onChange={(e) => ''} icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} />
									}
								/>
								<List className='filter-list' component='div' disablePadding>
									<ListItem component='div' key={'index'}>
										<FormControlLabel
											control={
												<Checkbox onChange={(e) => ''} icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} />
											}
											label='Operational'
										/>
									</ListItem>
									<ListItem component='div' key={'index'}>
										<FormControlLabel
											control={
												<Checkbox onChange={(e) => ''} icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} />
											}
											label='Aspirational'
										/>
									</ListItem>
								</List>
							</Box>
						</Box>
					</Box>
				)}
			</Box>
		</ClickAwayListener>
	);
};

export default ReportFilter;
