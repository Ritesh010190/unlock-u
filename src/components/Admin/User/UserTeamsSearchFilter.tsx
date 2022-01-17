import React, { Fragment, useState, useEffect } from 'react';
import {
	Avatar,
	Box,
	Checkbox,
	Chip,
	ClickAwayListener,
	Grow,
	List,
	ListItem,
	ListItemAvatar,
	ListItemIcon,
	ListItemText,
	Paper,
	Popper,
	Typography,
	TextField,
	InputAdornment,
} from '@material-ui/core';
import {
	AtoZSortIcon,
	BottomArrowIcon,
	SearchIcon,
	TeamUserIcon,
	UserReportingToIcon,
	ZtoASortIcon,
} from '../svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../svg/formElementIcons';
import _ from 'lodash';
import { getRandomBackgroundColor, getRandomColor, getUserName } from '../../../config/utils';
import { useTranslation } from 'react-i18next';

export const UserTeamSearchFilter: React.FC<any> = (props) => {
	const { allOrganisations, sortUserList, setSortingColumn, sortingColumn, setSortOrder } = props;
	const [openFilter, setOpenFilter] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [organisations, setOrganisations] = useState<any>([]);
	const [organisationsCopy, setOrganisationsCopy] = useState<any>([]);
	const [searchTeamText, setSearchTeamText] = useState<any>('');
	const [teamError, setTeamError] = useState<any>('');
	const [selectAllOrganisation, setSelectAllOrganisation] = useState<any>(true);
	const { t } = useTranslation();

	const handleToggleFilter = (event: any) => {
		event.stopPropagation();
		setAnchorEl(event.currentTarget);
		setOpenFilter((prev) => !prev);
		// setSortingColumn('team')
	};

	useEffect(() => {
		if (sortingColumn !== 'team') {
			updateOrganisation();
		}
	}, [sortingColumn]);

	const handleClose = (event: any) => {
		setAnchorEl(null);
		setOpenFilter(false);
	};

	useEffect(() => {
		if (openFilter && allOrganisations && !allOrganisations.length) {
			getOrganisations();
		}
	}, [openFilter]);

	useEffect(() => {
		if (allOrganisations.length) {
			updateOrganisation();
		}
	}, [allOrganisations]);

	const updateOrganisation = () => {
		let addCheck = allOrganisations.map((item: any) => {
			return {
				...item,
				isChecked: true,
			};
		});

		setOrganisations(addCheck);
		setOrganisationsCopy(JSON.parse(JSON.stringify(addCheck)));
		setSelectAllOrganisation(true);
	};

	const getOrganisations = () => {
		props.getAllOrganisations();
	};

	/** Handle teams checkbox */
	const handleOrganisationCheck = (event: React.ChangeEvent<HTMLInputElement>, organisationId: number) => {
		const { checked } = event.target;
		let org = [...organisations];
		let filterOrganisationById = org.map((item: any) => {
			if (item.organisationId === organisationId) {
				return {
					...item,
					isChecked: checked,
				};
			}
			return item;
		});

		/** get checked length */

		//Update copy object
		let copyArr = organisationsCopy.map((item: any) => {
			if (item.organisationId === organisationId) {
				return {
					...item,
					isChecked: checked,
				};
			}
			return item;
		});
		let getCheckedOrgs = _.filter(copyArr, ['isChecked', false]);
		if (getCheckedOrgs.length) {
			setSelectAllOrganisation(null);
		}
		setOrganisations(filterOrganisationById);
		setOrganisationsCopy(copyArr);
		setTeamError('');
	};

	/**
	 * Handle Team sorting
	 * @param e HTML Event
	 * @param sortType String
	 */
	const handleTeamSorting = (e: React.MouseEvent, sortType: string) => {
		e.preventDefault();
	};

	/**
	 * Handle select all and deselect all
	 * e HTML event
	 * selectType string
	 */
	const selectOrganisations = (event: any, selectType: string) => {
		event.preventDefault();
		let org = [...organisationsCopy];
		let newOrgs = [];
		setSearchTeamText('');
		if (selectType === 'select') {
			newOrgs = org.map((item: any) => {
				return {
					...item,
					isChecked: true,
				};
			});
		} else if (selectType === 'deselect') {
			newOrgs = org.map((item: any) => {
				return {
					...item,
					isChecked: false,
				};
			});
		}
		setOrganisations(newOrgs);
		setOrganisationsCopy(newOrgs);
		setTeamError('');
	};

	/**
	 * Handle search button click
	 * @param event HTML event
	 */
	const searchUserByOrganisation = (event?: React.MouseEvent) => {
		let org = [...organisationsCopy];
		let setOrder = _.orderBy(org, 'isChecked', 'desc');
		let getFilterList = _.filter(org, 'isChecked');
		setSearchTeamText('');
		if (getFilterList.length > 0) {
			let getAllSelectedIds = _.map(getFilterList, 'organisationId');
			setOrganisations(setOrder);
			props.fetchUsers({
				listingPageIndex: 1,
				lisingPageSize: props.pageSize,
				sortingColumn: 'teams',
				sortOrder: '',
				teamToFilter: getAllSelectedIds,
			});
		} else {
			setTeamError(t('selectOrg'));
		}
	};

	const handleOrganisationSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { value } = event.target;
		setSearchTeamText(value);
		let org = [...organisationsCopy];
		let filteredOrganisation = org.filter((item: any) => {
			if (`${item.organisationName}`.toLowerCase().includes(value.toLowerCase())) {
				return item;
			}
		});
		setOrganisations(filteredOrganisation);
		let getCheckedOrgs = _.filter(organisationsCopy, ['isChecked', false]);

		if (getCheckedOrgs.length && getCheckedOrgs.length !== organisationsCopy.length) {
			setSelectAllOrganisation(null);
		} else if (getCheckedOrgs.length === organisationsCopy.length) {
			setSelectAllOrganisation(false);
		} else {
			setSelectAllOrganisation(true);
		}
	};

	const handleSelectAllOrg = (event: any) => {
		const { checked } = event.target;
		setSelectAllOrganisation(checked);
		let org = [...organisationsCopy];

		let newOrgs = [];
		setSearchTeamText('');
		if (checked) {
			newOrgs = org.map((item: any) => {
				return {
					...item,
					isChecked: true,
				};
			});
		} else {
			newOrgs = org.map((item: any) => {
				return {
					...item,
					isChecked: false,
				};
			});
		}
		setOrganisations(newOrgs);
		setOrganisationsCopy(newOrgs);
	};

	return (
		<Fragment>
			<OKRButton handleClick={handleToggleFilter} className='team-filter-btn' icon={<BottomArrowIcon />} />
			<Popper
				className='user-search-filter-popover'
				open={openFilter}
				anchorEl={anchorEl}
				id='filtersPopper'
				placement='bottom-start'
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<ClickAwayListener onClickAway={handleClose}>
							<Paper>
								<Box className='sorting-options'>
									<List disablePadding>
										<ListItem
											onClick={(e) => {
												sortUserList(e, 'team', 'asc');
												setSortOrder('asc');
											}}
										>
											<ListItemIcon>
												<AtoZSortIcon />
											</ListItemIcon>
											<ListItemText disableTypography>
												<Typography>{t('sortAtoZLabel')}</Typography>
											</ListItemText>
										</ListItem>
										<ListItem
											onClick={(e) => {
												sortUserList(e, 'team', 'desc');
												setSortOrder('desc');
											}}
										>
											<ListItemIcon>
												<ZtoASortIcon />
											</ListItemIcon>
											<ListItemText disableTypography>
												<Typography>{t('sortZtoALabel')}</Typography>
											</ListItemText>
										</ListItem>
									</List>
									{/* <Typography>Select All</Typography>
									<Checkbox indeterminate={selectAllOrganisation === null} checked={selectAllOrganisation} onChange={(e) => handleSelectAllOrg(e)} /> */}
								</Box>
								<Box className='team-search-bar'>
									<TextField
										className='team-search-field'
										fullWidth
										InputProps={{
											startAdornment: (
												<InputAdornment position='start'>
													<SearchIcon />
												</InputAdornment>
											),
										}}
										value={searchTeamText}
										onChange={handleOrganisationSearch}
									/>
								</Box>
								{organisations && organisations.length > 0 && (
									<Box className='team-list-actions'>
										<Box display='flex' alignItems='center'>
											<Checkbox
												onChange={(e) => handleSelectAllOrg(e)}
												checked={selectAllOrganisation}
												icon={<BorderCheckboxIcon />}
												checkedIcon={<CheckedIcon />}
												indeterminateIcon={<UnCheckedIcon />}
												indeterminate={selectAllOrganisation === null}
											/>
											<Typography variant='subtitle2'>{t('selectAllLabel')}</Typography>
										</Box>
										<OKRButton
											className='search-btn-dummy'
											handleClick={(e) => searchUserByOrganisation(e)}
											text={t('searchPeople')}
										/>
									</Box>
								)}
								<Box className='user-team-lists'>
									<List className='user-team-lists-inner' component='div' disablePadding>
										{organisations &&
											organisations.length > 0 &&
											organisations.map((organisation: any, index: any) => (
												<ListItem component='div' key={index}>
													<ListItemIcon>
														<Checkbox
															onChange={(e) => handleOrganisationCheck(e, organisation.organisationId)}
															checked={organisation.isChecked}
															icon={<BorderCheckboxIcon />}
															checkedIcon={<CheckedIcon />}
														/>
													</ListItemIcon>
													<ListItemText className='team-details' disableTypography>
														<ListItemAvatar>
															<Avatar
																style={{
																	backgroundColor: getRandomBackgroundColor(
																		organisation.employeeTeamResponses?.backGroundColorCode
																	),
																	color: getRandomColor(organisation.employeeTeamResponses?.colorCode),
																}}
															>
																{getUserName({
																	firstName: '',
																	lastName: '',
																	fullName: organisation.organisationName,
																})}
															</Avatar>
														</ListItemAvatar>
														<Box className='team-info'>
															<Typography variant='h4'>{organisation.organisationName}</Typography>
															<Box display='flex'>
																<Typography variant='subtitle2'>
																	<TeamUserIcon /> {organisation.employeeCount}
																</Typography>
																<Typography variant='subtitle2'>
																	<UserReportingToIcon />
																	{organisation.organisationHead}
																</Typography>
															</Box>
														</Box>
													</ListItemText>
												</ListItem>
											))}

										<Typography>{teamError}</Typography>
									</List>
								</Box>
								{/* <OKRButton handleClick={(e) => selectOrganisations(e, 'select')} text={t('selectAllLabel')} />
								<OKRButton handleClick={(e) => selectOrganisations(e, 'deselect')} text={t('DeselectAllLabel')} /> */}
							</Paper>
						</ClickAwayListener>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
};
