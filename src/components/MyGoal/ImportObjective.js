import React, { Fragment, useState, useEffect, useCallback } from 'react';
import {
	List,
	ListItem,
	FormControl,
	FormControlLabel,
	Checkbox,
	InputLabel,
	ButtonGroup,
	Button,
	Drawer,
	IconButton,
	Typography,
	Select,
	MenuItem,
	Collapse,
} from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/NotificationSvg';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import OkrProgress from './OkrProgress';
import Contributors from './Contributors';
import { getLocalStorageItem } from '../../services/StorageService';
import { getQuarterStartEnd } from '../../config/utils';
import { ORGANIZATION_ID } from '../../config/constant';

export const ImportObjective = (props) => {
	const { handleDrawerClose, getPreviousCycleDetails } = props;
	const [okrLink, setOkrLink] = useState('importObjective');
	const [checked, setChecked] = useState(false);
	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const { employeeId } = JSON.parse(getLocalStorageItem('userDetail'));

	const [importCycle, setImportCycle] = useState([]);
	const getPreviousCycle = useCallback(() => {
		const data = `organisationId=${ORGANIZATION_ID}&currentCycleId=${cycleId}&cycleYear=${selectedYear}`;
		getPreviousCycleDetails(data).then((response) => {
			if (response.status === 200) {
				setImportCycle(response.data);
			}
		});
	}, []);

	useEffect(() => {
		getPreviousCycle();
	}, [getPreviousCycle]);

	const handleChange = (e) => {
		e.stopPropagation();
		setChecked((prev) => !prev);
	};

	const handleLinkChange = (event) => {
		props.openDrawer(event, event.target.value); /*  */
		setOkrLink(event.target.value);
	};

	return (
		<Drawer className='okr-drawer' anchor='right' open={true}>
			<IconButton className='drawer-close-btn' onClick={handleDrawerClose}>
				<RightArrowIcon />
			</IconButton>
			<div className='okr-drawer-area'>
				<div className='drawer-head'>
					<Typography variant='h4'>{'Import Previous Objectives'}</Typography>
					<Select
						value={okrLink}
						onChange={handleLinkChange}
						className='drawer-okr-links'
						inputProps={{
							name: 'category',
							id: 'category-name',
						}}
					>
						<MenuItem value={'importObjective'}>{'Import Previous Objectives'}</MenuItem>

						<MenuItem value={'alignObjective'}>{'Align to Objectives'}</MenuItem>
						<MenuItem value={'createObjective'}>{'Create New Objective'}</MenuItem>
					</Select>
				</div>
				<div className='okr-drawer-content' id='custom-scroll'>
					<div className='okr-drawer-content-inner'>
						<div className='okr-drawer-form-area'>
							<form className='okr-form-fields' noValidate autoComplete='off'>
								<FormControl className='objective-cycle' variant='outlined' style={{ width: '100%' }}>
									<InputLabel shrink htmlFor='obj-cycle'>
										Objective Cycle
									</InputLabel>
									<ButtonGroup className='active-cycle' color='primary' aria-label='outlined primary button group'>
										{importCycle && importCycle.map((item) => {})}
										{/**	// <Button className='active-cycle'>Q2, 2020</Button>
										// <Button>Q1, 2020</Button>
										// <Button>Q4, 2019</Button>
										// <Button>Q3, 2019</Button> } */}
									</ButtonGroup>
								</FormControl>
								<div className='import-okr-list'>
									<List component='ul' className=''>
										<ListItem className='import-okr-col1'>
											<FormControlLabel control={<Checkbox color='primary' />} label='' />
											<div>
												<div className='okr-objective'>
													<Typography variant='body2' component='span'></Typography>
													<Typography>{'At vero eos et accusamus et iusto odio'}</Typography>
												</div>
												<div className='okr-keys'>
													<Fragment>
														<div className='okr-keys-cycle'>
															<Button
																variant='contained'
																className={checked ? 'btn3 btn-collapsed' : 'btn3'}
																onClick={handleChange}
															>
																{`3 Keys Result(s)`} <FeedbackRightArrow />
															</Button>
															<Typography variant='body2'>June 30, Session: Q2 2020</Typography>
														</div>
													</Fragment>
												</div>
											</div>
										</ListItem>
										<ListItem className='import-okr-col2'>
											<div className='okr-progress'>
												<OkrProgress />
											</div>
										</ListItem>
									</List>
									<Collapse in={checked} className='import-keys-list'>
										<List>
											<ListItem className='import-okr-col1'>
												<FormControlLabel control={<Checkbox color='primary' />} label='' />
												<div className='import-key-details'>
													<Typography>{'Key 1'}</Typography>
													<div class='contributors'>
														<Contributors />
													</div>
													<Typography variant='body2'>{'June 28'}</Typography>
												</div>
											</ListItem>
											<ListItem className='import-okr-col2'>
												<div className='okr-progress'>
													<OkrProgress />
												</div>
											</ListItem>
										</List>
									</Collapse>
								</div>
								<div className='okr-form-action'>
									<Button className='submitBtn btn1' color='primary'>
										{'Save & Add Another'}
									</Button>
									<Button className='btn5' color='primary'>
										{'Save & Exit'}
									</Button>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
		</Drawer>
	);
};
