import React, { useState, useEffect, Fragment, useCallback } from 'react';
import { OKRPopover } from '../../Common/OKRPopover';
import { SearchUsers } from '../../Common/SearchUsers';
import { InputBase, Tabs, Tab, ClickAwayListener, Box, Typography, Avatar, Chip } from '@material-ui/core';
import noRecordFound from '../../../images/search-placeholder.svg';
import {
	SearchIcon,
	LinkDeleteIcon,
	VirtualLinkCrossIcon,
	SearchBlueIcon,
	LinkTeamIcon,
} from '../../../config/svg/CommonSvg';
import { getRandomBackgroundColor, getRandomColor, getUserName } from '../../../config/utils';

export const SearchOwnerPopover: React.FC<any> = (props) => {
	const {
		addContributorAnchorEl,
		addContributorOpen,
		setAddContributorOpen,
		setAddContributorAnchorEl,
		isCustomStyle,
		onSelectedUser,
		handleSearchUserInputChange,
		searchPlaceHolderText,
		linkObjectiveData,
		showTeamsUsersOnly,
		linkSelectedOwner,
		t,
		linkOwnerLoading,
	} = props;
	const [searchValue, setsearchValue] = useState<string>('');
	const [initial, setInitial] = useState<any>({
		isLoading: false,
		options: linkObjectiveData,
		query: '',
		page: 1,
		selected: null,
		totalCount: 0,
	});
	useEffect(() => {
		setInitial({ ...initial, options: linkObjectiveData });
	}, [linkObjectiveData]);

	const NoRecordFound = (detail: any) => {
		const { text } = detail;

		return (
			<Box className='no-record-message' textAlign='center'>
				<Typography variant='h2' component='h2'>
					{t('CommonOOPS')}
				</Typography>
				<Typography variant='h3' component='h3'>
					{t('globalSearchNoRecord')}
				</Typography>
				<img alt={t('globalSearchNoRecord')} src={noRecordFound} />
			</Box>
		);
	};
	const handleClose = (event: any) => {
		setAddContributorOpen(false);
		if (initial.selected === null && searchValue !== '') {
			setInitial({
				...initial,
				isLoading: false,
				options: [],
				totalCount: 0,
				selected: null,
			});
			setsearchValue('');
		}
	};
	const handleInputThrottled = (searchString: string) => {
		setsearchValue(searchString);
		let filteredLink: any = [];
		linkObjectiveData.forEach((element: any) => {
			if (
				element.firstName.toLowerCase().indexOf(searchString.toLowerCase()) > -1 ||
				element.lastName.toLowerCase().indexOf(searchString.toLowerCase()) > -1
			) {
				filteredLink.push(element);
			}
		});
		setInitial({
			...initial,
			isLoading: false,
			options: filteredLink,
			totalCount: filteredLink.length,
			selected: null,
		});
	};
	const clearSearch = () => {
		setsearchValue('');
		setInitial({
			...initial,
			isLoading: false,
			options: linkObjectiveData,
			totalCount: 0,
			selected: null,
		});
	};
	return (
		<Box id='objective-link'>
			<Box className={` ${addContributorOpen ? 'link-objective-scroll' : ''} search-owner-popover`}>
				{addContributorOpen ? (
					<Box className='contributor-details-popover link-objective-popover pos-abs top0'>
						<ClickAwayListener onClickAway={handleClose}>
							<Box className='link_objective_main'>
								<Box className='search-link-objective'>
									<div className='search-btn no-border'>
										<div className='search-icon'>{searchValue !== '' ? <SearchBlueIcon /> : <SearchIcon />}</div>
										<InputBase
											placeholder={searchPlaceHolderText}
											className='search-area objective-search no-border'
											autoFocus={true}
											onChange={(e) => handleInputThrottled(e.target.value)}
											value={searchValue}
										/>
										<span
											onClick={(e) => {
												clearSearch();
											}}
										>
											<LinkDeleteIcon />
										</span>
									</div>
								</Box>
								<Box className={`link-objective-search-users`} id='custom-scroll'>
									{initial.options.length > 0 ? (
										initial.options.map((option: any) => {
											return (
												<Fragment>
													<Box onClick={(e) => linkSelectedOwner(option)} className='search-result'>
														<Box className='search-user-img'>
															{option.imagePath ? (
																<Avatar alt={`${option?.firstName} ${option?.lastName}`} src={option.imagePath} />
															) : (
																<Avatar
																// style={{
																// 	backgroundColor: getRandomBackgroundColor(option?.backGroundColorCode),
																// 	color: getRandomColor(option?.colorCode),
																// }}
																>
																	{getUserName(option)}
																</Avatar>
															)}
														</Box>
														<Box className='search-user-info'>
															<Box className='user-info'>
																<Typography key={option.employeeId} className='info-details'>
																	<Box>{`${option.firstName} ${option.lastName}`}</Box>
																</Typography>
																<Typography variant='body2' color='textSecondary'>
																	{option.designation}
																</Typography>
																{option?.self !== true && (
																	<Box className='teams-chips'>
																		<Chip
																			className='chip'
																			style={{
																				backgroundColor: getRandomBackgroundColor(option?.backGroundColorCode),
																				color: getRandomColor(option?.colorCode),
																			}}
																			label={option.organisationName}
																		/>
																	</Box>
																)}
															</Box>
														</Box>
													</Box>
												</Fragment>
											);
										})
									) : searchValue !== '' ? (
										<Box className='search-no-record' display='flex' justifyContent='center'>
											<NoRecordFound />
										</Box>
									) : linkOwnerLoading === true ? (
										<span className='loader-owner'> Loading...</span>
									) : (
										'Type to search'
									)}
								</Box>
							</Box>
						</ClickAwayListener>
					</Box>
				) : (
					<span></span>
				)}
			</Box>
		</Box>
	);
};
