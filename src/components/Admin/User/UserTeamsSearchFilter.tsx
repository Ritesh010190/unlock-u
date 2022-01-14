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
} from '@material-ui/core';
import { AtoZSortIcon, BottomArrowIcon, TeamUserIcon, UserIcon, ZtoASortIcon } from '../svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { BorderCheckboxIcon, CheckedIcon } from '../svg/formElementIcons';
import _ from 'lodash';
import { getRandomBackgroundColor, getRandomColor } from '../../../config/utils';
import { useTranslation } from 'react-i18next';

export const UserTeamSearchFilter: React.FC<any> = (props) => {
	const { allOrganisations, sortUserList } = props;
	const [openFilter, setOpenFilter] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [organisations, setOrganisations] = useState<any>([]);
	const [organisationsCopy, setOrganisationsCopy] = useState<any>([]);
	const [searchTeamText, setSearchTeamText] = useState<any>([]);
	const [teamError, setTeamError] = useState<any>('');
	const [selectAllOrganisation, setSelectAllOrganisation] = useState<any>(true);
	const { t } = useTranslation();

	const handleToggleFilter = (event: any) => {
		event.stopPropagation();
		setAnchorEl(event.currentTarget);
		setOpenFilter((prev) => !prev);
	};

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
			let addCheck = allOrganisations.map((item: any) => {
				return {
					...item,
					isChecked: true,
				};
			});

			setOrganisations(addCheck);
			setOrganisationsCopy(JSON.parse(JSON.stringify(addCheck)));
		}
	}, [allOrganisations]);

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
		let getCheckedOrgs = _.filter(filterOrganisationById, ['isChecked', false])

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
	const selectOrganisations = (event: React.MouseEvent, selectType: string) => {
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
	};

	const handleSelectAllOrg = (event:any) => {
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
	}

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
										<ListItem onClick={(e) => sortUserList(e, 'team', 'asc')}>
											<ListItemIcon>
												<AtoZSortIcon />
											</ListItemIcon>
											<ListItemText disableTypography>
												<Typography variant='h4'>Sort A to Z</Typography>
											</ListItemText>
										</ListItem>
										<ListItem onClick={(e) => sortUserList(e, 'team', 'desc')}>
											<ListItemIcon>
												<ZtoASortIcon />
											</ListItemIcon>
											<ListItemText disableTypography>
												<Typography variant='h4'>Sort Z to A</Typography>
											</ListItemText>
										</ListItem>
									</List>
									<Typography>Select All</Typography>
									<Checkbox indeterminate={selectAllOrganisation === null} checked={selectAllOrganisation} onChange={(e) => handleSelectAllOrg(e)} />
								</Box>
								<List className='user-team-lists' component='div' disablePadding>
									<TextField value={searchTeamText} onChange={handleOrganisationSearch} />

									{organisations &&
										organisations.length > 0 &&
										organisations.map((organisation: any, index: any) => (
											<Fragment>
												{index < 3 && (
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
																<Avatar>{organisation.organisationName}</Avatar>
															</ListItemAvatar>
															<Box className='team-info'>
																<Typography variant='h4'>{organisation.organisationName}</Typography>
																<Box display='flex'>
																	<Typography variant='subtitle2'>
																		<TeamUserIcon /> {organisation.employeeCount}
																	</Typography>
																	<Typography variant='subtitle2'>
																		<UserIcon />
																		{organisation.organisationHead}
																	</Typography>
																</Box>
															</Box>
														</ListItemText>
													</ListItem>
												)}
											</Fragment>
										))}
								</List>
								<Typography>{teamError}</Typography>
								<button onClick={(e) => selectOrganisations(e, 'select')}>Select All</button>
								<button onClick={(e) => selectOrganisations(e, 'deselect')}>Deselect All</button>
								<button onClick={(e) => searchUserByOrganisation(e)}>Search</button>
							</Paper>
						</ClickAwayListener>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
};
