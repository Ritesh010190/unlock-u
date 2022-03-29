import { Avatar, Box, MenuItem, Select, Typography } from '@material-ui/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import '../../../../styles/weeklyCheckins.scss';

export const WeeklyCheckIns: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [openOkrType, setOpenOkrType] = React.useState<boolean>(false);
	const handleOkrTypeChange = (event: any) => {
		//setOkrType(event.target.value);
	};

	const handleOkrTypeClose = () => {
		setOpenOkrType(false);
	};

	const handleOkrTypeOpen = () => {
		setOpenOkrType(true);
	};
	const [age, setAge] = React.useState('');

	const handleChange = (event: any) => {
		setAge(event.target.value as string);
	};
	return (
		<Box className='weekly-check-ins-wrap'>
			<Box className='check-ins-head'>
				<Typography variant='h3'>{t('weeklyCheckInsHead')}</Typography>
				<Typography variant='h5'>{t('daysRemaining', { totalDays: 7 })}</Typography>
				{/* //add class red for 2 Days Remaining" & "Last Day to submit */}
			</Box>
			<Box className='check-ins-content'>
				<Box className='col-two-third'>
					<Box className='user-info'>
						<Avatar className='user-avatar' key={`user-avtar`} src={''}>
							SG
						</Avatar>
						<Box className='user-info-details'>
							<Typography variant='h4'>Natelie Smith</Typography>
							<Typography variant='body2'>Direct Sales Manager</Typography>
							<Select
								labelId='demo-simple-select-label'
								id='demo-simple-select'
								value={age}
								label='Age'
								onChange={handleChange}
								MenuProps={{
									anchorOrigin: {
										vertical: 'bottom',
										horizontal: 'left',
									},
									transformOrigin: {
										vertical: 'top',
										horizontal: 'left',
									},
									PopoverClasses: { paper: 'okr-default-dropdown' },
									getContentAnchorEl: null,
									//container:{'demo-simple-select'}
								}}
							>
								<MenuItem value={10}>
									<span>dot</span>Ten
								</MenuItem>
								<MenuItem value={20}>Twenty</MenuItem>
								<MenuItem value={30}>Thirty</MenuItem>
							</Select>
							{/* <Select
								className='okr-type-select'
								displayEmpty={true}
								value={showArchiveList ? 1 : 0}
								open={openOkrType}
								onClose={handleOkrTypeClose}
								onOpen={handleOkrTypeOpen}
								onChange={handleOkrTypeChange}
								MenuProps={{
									anchorOrigin: {
										vertical: 'bottom',
										horizontal: 'left',
									},
									transformOrigin: {
										vertical: 'top',
										horizontal: 'left',
									},
									PopoverClasses: { paper: 'okr-default-dropdown' },
									getContentAnchorEl: null,
								}}
							>
								<MenuItem value={0}>{t('myGoals')}</MenuItem>
								<MenuItem value={1}>{t('archive')}</MenuItem>
							</Select> */}
						</Box>
					</Box>
				</Box>
				<Box className='col-one-third'>sds</Box>
			</Box>
		</Box>
	);
};
