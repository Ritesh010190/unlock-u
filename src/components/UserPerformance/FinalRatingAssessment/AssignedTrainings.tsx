import React, { useState } from 'react';
import {
	Box,
	Checkbox,
	Chip,
	FormControlLabel,
	InputAdornment,
	List,
	ListItem,
	Tab,
	Tabs,
	TextField,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../styles/pages/user-performance/assigned-trainings.scss';
import { OKRButton } from '../../Common/OKRButton';
import { AddIconSvg, NameRenameIcon, SearchIcon, SortingIcon } from '../../../config/svg/CommonSvgIcon';
import { MainDrawer } from '../../Admin/CommonComponent/MainDrawer';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../config/svg/formElementIcons';

export const AssignedTrainings: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [openTrainings, setOpenTrainings] = useState(false);
	const [selectedIds, setSelectedIds] = useState<any>([]);
	const [savedData, setSavedData] = useState<any>([]);

	const handleDrawerOpen = (event: any) => {
		setOpenTrainings(true);
	};

	const handleDrawerClose = (event: any, type: string) => {
		if (type === 'save') {
			const selectedData = trainingData.filter((training) => selectedIds.includes(training.id));
			setSavedData(selectedData);
			//setSelectedIds([]);
			setOpenTrainings(false);
		} else {
			setOpenTrainings(false);
		}
	};
	const trainingData = [
		{
			id: 1,
			name: 'Leadership Excellence Program',
			trainingType: 'Program',
			trainingDuration: '05:30',
		},
		{
			id: 2,
			name: 'Strategic Thinking and Planning',
			trainingType: 'Online Course',
			trainingDuration: '01:00',
		},
		{ id: 3, name: 'Effective Communication', trainingType: 'Online Course', trainingDuration: '01:30' },
		{
			id: 4,
			name: 'Remote Leadership and Collaboration',
			trainingType: 'Online Course',
			trainingDuration: '01:00',
		},
		{
			id: 5,
			name: 'Self Awareness Emotional & Social Intelligence',
			trainingType: 'Online Course',
			trainingDuration: '01:00',
		},
	];

	const handleToggle = (id: any) => {
		setSelectedIds((prevSelectedIds: any) =>
			prevSelectedIds.includes(id)
				? prevSelectedIds.filter((selectedId: any) => selectedId !== id)
				: [...prevSelectedIds, id]
		);
	};

	return (
		<Box className='assigned-trainings-area'>
			<Box className='assigned-trainings-head'>
				<Typography variant='h4'>Personalized Growth Pathways</Typography>
				<Typography>Assigned targeted training for your development and career progression</Typography>
			</Box>
			<Box className='assigned-trainings-panel light-blue-panel'>
				<Box className='assigned-trainings-panel-head'>
					{savedData?.length > 0 && (
						<Typography variant='h6' className='text-upper-case'>
							{`Assigned Trainings (${savedData?.length})`}
						</Typography>
					)}
					<Box
						className='training-add-btn'
						onClick={(event) => {
							handleDrawerOpen(event);
						}}
					>
						<OKRButton className='add-btn2' icon={<AddIconSvg />} />
						<Typography variant='h6'>Choose trainings</Typography>
					</Box>
				</Box>
				{savedData?.length > 0 && (
					<Box className='assigned-trainings-panel-list'>
						<>
							<Box className='okr-list-panel-head'>
								<List disablePadding>
									<ListItem className='assigned-trainings-col1'>
										<Typography variant='h6' className='text-upper-case' id={'training-name'}>
											Name
										</Typography>
									</ListItem>
									<ListItem className='assigned-trainings-col2'>
										<Typography variant='h6' className='text-upper-case' id={'training-type'}>
											Type
										</Typography>
									</ListItem>
									<ListItem className='assigned-trainings-col3'>
										<Typography variant='h6' className='text-upper-case' id={'training-duration'}>
											Duration
										</Typography>
									</ListItem>
									<ListItem className='assigned-trainings-col4'>
										<Typography variant='h6' className='text-upper-case' id={'training-status'}>
											Status
										</Typography>
									</ListItem>
								</List>
							</Box>
							{savedData.map((savedTraining: any) => (
								<Box className='assigned-trainings-lists'>
									<List disablePadding>
										<ListItem className='assigned-trainings-col1'>
											<Typography>{savedTraining.name}</Typography>
										</ListItem>
										<ListItem className='assigned-trainings-col2'>
											<Box className='training-type-chip'>
												<Chip className='training-blue-chip' label={savedTraining.trainingType} />
											</Box>
										</ListItem>
										<ListItem className='assigned-trainings-col3'>
											<Typography>{savedTraining.trainingDuration}</Typography>
										</ListItem>
										<ListItem className='assigned-trainings-col4'>
											<Box className='training-status-chip'>
												<Chip className='training-grey-chip' label={'Not Started'} />
											</Box>
										</ListItem>
									</List>
								</Box>
							))}
						</>
					</Box>
				)}
				{/* {userDetail.employeeId === 16032 && (
					<>
						<Box className='assigned-trainings-panel-head'>
							<Typography variant='h6' className='text-upper-case'>
								{`Assigned Trainings (2)`}
							</Typography>
						</Box>
						<Box className='assigned-trainings-panel-list'>
							<>
								<Box className='okr-list-panel-head'>
									<List disablePadding>
										<ListItem className='assigned-trainings-col1'>
											<Typography variant='h6' className='text-upper-case' id={'training-name'}>
												Name
											</Typography>
										</ListItem>
										<ListItem className='assigned-trainings-col2'>
											<Typography variant='h6' className='text-upper-case' id={'training-type'}>
												Type
											</Typography>
										</ListItem>
										<ListItem className='assigned-trainings-col3'>
											<Typography variant='h6' className='text-upper-case' id={'training-duration'}>
												Duration
											</Typography>
										</ListItem>
										<ListItem className='assigned-trainings-col4'>
											<Typography variant='h6' className='text-upper-case' id={'training-status'}>
												Status
											</Typography>
										</ListItem>
									</List>
								</Box>

								<Box className='assigned-trainings-lists'>
									<List disablePadding>
										<ListItem className='assigned-trainings-col1'>
											<Typography>{'Effective Communication'}</Typography>
										</ListItem>
										<ListItem className='assigned-trainings-col2'>
											<Box className='training-type-chip'>
												<Chip className='training-blue-chip' label={'Program'} />
											</Box>
										</ListItem>
										<ListItem className='assigned-trainings-col3'>
											<Typography>{'1 Hr 15 Min'}</Typography>
										</ListItem>
										<ListItem className='assigned-trainings-col4'>
											<Box className='training-status-chip'>
												<Chip className='training-grey-chip' label={'Not Started'} />
											</Box>
										</ListItem>
									</List>
								</Box>
								<Box className='assigned-trainings-lists'>
									<List disablePadding>
										<ListItem className='assigned-trainings-col1'>
											<Typography>{'Remote Leadership and Collaboration'}</Typography>
										</ListItem>
										<ListItem className='assigned-trainings-col2'>
											<Box className='training-type-chip'>
												<Chip className='training-blue-chip' label={'Classroom Course'} />
											</Box>
										</ListItem>
										<ListItem className='assigned-trainings-col3'>
											<Typography>{'5 days'}</Typography>
										</ListItem>
										<ListItem className='assigned-trainings-col4'>
											<Box className='training-status-chip'>
												<Chip className='training-grey-chip' label={'Not Started'} />
											</Box>
										</ListItem>
									</List>
								</Box>
							</>
						</Box>
					</>
				)} */}
				<Box className='assigned-other-trainings'>
					<TextField
						fullWidth
						label={
							<>
								<svg width='30' height='30' viewBox='0 0 30 30' fill='none' xmlns='http://www.w3.org/2000/svg'>
									<path
										d='M0 28.6C0 27.8268 0.626801 27.2 1.4 27.2H28.6C29.3732 27.2 30 27.8268 30 28.6C30 29.3732 29.3732 30 28.6 30H1.4C0.626801 30 0 29.3732 0 28.6Z'
										fill='#292929'
									/>
									<path
										d='M4.47175 4.02046C4.14038 4.02046 3.87175 4.28909 3.87175 4.62046V22C3.87175 22.34 4.14014 22.6 4.4629 22.6L25.5946 22.6C25.9208 22.6 26.1892 22.3366 26.1892 22V21.5C26.1892 20.7268 26.8161 20.1 27.5892 20.1C28.3624 20.1 28.9892 20.7268 28.9892 21.5V22C28.9892 23.873 27.4771 25.4 25.5946 25.4L4.4629 25.4C2.57714 25.4 1.07175 23.8697 1.07175 22V4.62046C1.07175 2.74269 2.59399 1.22046 4.47175 1.22046H6.47174C7.24494 1.22046 7.87174 1.84726 7.87174 2.62046C7.87174 3.39366 7.24494 4.02046 6.47174 4.02046H4.47175Z'
										fill='#292929'
									/>
									<path
										fill-rule='evenodd'
										clip-rule='evenodd'
										d='M6.02472 7.33415L17.7561 2.07178L29.9234 7.27299L23.0705 11.0698H13.2228L6.02472 7.33415ZM17.7795 4.71907L11.5954 7.49312L13.8146 8.64484H22.4436L24.412 7.55428L17.7795 4.71907Z'
										fill='#292929'
									/>
									<path
										d='M12.6353 13.6073V9.95734H15.0603V13.6073C15.0603 15.2159 16.3643 16.5198 17.9728 16.5198C19.5813 16.5198 20.8853 15.2159 20.8853 13.6073V9.95734H23.3103V13.6073C23.3103 16.5552 20.9206 18.9448 17.9728 18.9448C15.025 18.9448 12.6353 16.5552 12.6353 13.6073Z'
										fill='#292929'
									/>
									<path
										d='M29.3103 13.6074C29.3103 12.3164 28.2637 11.2699 26.9728 11.2699C25.6818 11.2699 24.6353 12.3164 24.6353 13.6074V16.3199H29.3103V13.6074Z'
										fill='#292929'
									/>
									<path
										d='M26.9728 7.30121C27.4219 7.30121 27.7859 7.84406 27.7859 8.51371V11.6726C27.7859 12.3423 27.4219 12.8851 26.9728 12.8851C26.5237 12.8851 26.1596 12.3423 26.1596 11.6726V8.51371C26.1596 7.84406 26.5237 7.30121 26.9728 7.30121Z'
										fill='#292929'
									/>
								</svg>

								{t('Other Trainings')}
							</>
						}
						className='helperText-bottom'
						placeholder={t('Suggest other training programs that are not currently available in the system')}
						InputLabelProps={{
							shrink: true,
						}}
						InputProps={{
							'aria-label': t('categoryName'),
							disableUnderline: true,
						}}
						name={'title'}
					/>
				</Box>
			</Box>
			<MainDrawer
				open={openTrainings}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('Personalized Growth Pathways')}
				children={
					<Box className='drawer-inner-content'>
						<Tabs className='okr-tabs drawer-tabs' value={0} aria-label='Personalized Growth Pathways'>
							<Tab label={t('Select Trainings')} value={0} />
						</Tabs>
						<Box className='drawer-tabs-panel'>
							<Box className='users-progress-listing'>
								<Box className='users-progress-listing-top'>
									<Box className='team-count'>
										<Typography variant='subtitle2'>{`Total Trainings (${trainingData?.length})`}</Typography>
									</Box>
									<Box className='user-search'>
										{/* <TextField
											className='search-text-field'
											id='user-src-field'
											placeholder={t('searchText')}
											fullWidth
											//value={searchValue}
											InputProps={{
												startAdornment: (
													<InputAdornment position='start'>
														<SearchIcon />
													</InputAdornment>
												),
											}}
										/> */}
									</Box>
								</Box>
								<Box className='okr-list-panel-head'>
									<List component='ul' disablePadding>
										<ListItem className='users-progress-col1'>
											<FormControlLabel
												control={
													<Checkbox
														icon={<BorderCheckboxIcon />}
														checkedIcon={<CheckedIcon />}
														indeterminateIcon={<UnCheckedIcon />}
													/>
												}
												label=''
											/>
											<Typography variant='body2' className={`sort-title`} id='sort-name'>
												<span className='sortable-label'>
													<span className='txt-wrap'>{t('nameLabel')}</span>
												</span>
											</Typography>
										</ListItem>
										<ListItem className='users-progress-col2'>
											<Typography className={`sort-title`} variant='body2'>
												<span className={`sortable-label `}>
													<span className='txt-wrap'>{t('Type')}</span>
												</span>
											</Typography>
										</ListItem>
										<ListItem className='users-progress-col3'>
											<Typography className={`sort-title`} variant='body2'>
												<span className={`sortable-label `}>
													<span className='txt-wrap'>{t('Duration')}</span>
												</span>
											</Typography>
										</ListItem>
									</List>
								</Box>
								<Box className='users-progress-list-content'>
									<>
										{trainingData.map((training: any) => (
											<Box
												className='users-list-row'
												key={`selected_user_progress_${training.id}`}
												id={`selected_user_progress_index_${training.id}`}
											>
												<List component='ul' disablePadding>
													<ListItem className='users-progress-col1'>
														<FormControlLabel
															control={
																<Checkbox
																	onChange={() => handleToggle(training.id)}
																	checked={selectedIds.includes(training.id)}
																	icon={<BorderCheckboxIcon />}
																	checkedIcon={<CheckedIcon />}
																	indeterminateIcon={<UnCheckedIcon />}
																/>
															}
															label=''
														/>
														<Typography>{training.name}</Typography>
													</ListItem>
													<ListItem className='users-progress-col2'>
														<Box className='training-type-chip'>
															<Chip className='training-blue-chip' label={training.trainingType} />
														</Box>
													</ListItem>
													<ListItem className='users-progress-col3'>
														<Typography>{training.trainingDuration}</Typography>
													</ListItem>
												</List>
											</Box>
										))}
									</>
								</Box>
							</Box>
						</Box>
					</Box>
				}
				saveButtonText={t('applyLabel')}
				isSaveButtonDisabled={selectedIds.length === 0}
				isFooterVisible={true}
				rightCloseBtn={true}
				drawerClassName={'main-drawer-panel other-teams-drawer-panel'}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
			/>
		</Box>
	);
};
