import React, { useState, useEffect, Fragment } from 'react';
import { InputBase, Tabs, Tab, ClickAwayListener, Box, Typography, ListItemAvatar, Avatar } from '@material-ui/core';
import noRecordFound from '../../../images/search-placeholder.svg';
import {
	SearchIcon,
	//LinkDeleteIcon,
} from '../../../config/svg/CommonSvg';
import { getUserName } from '../../../config/utils';

export const LinkOwnerPopover: React.FC<any> = (props) => {
	const {
		linkOwnerOpen,
		setLinkOwnerOpen,
		linkObjectiveData,
		linkSelectedOwner,
		selectedLink,
		t,
		linkOwnerLoading,
	} = props;
	const [filteredList, setfilteredList] = useState<any[]>(linkObjectiveData);
	const [searchValue, setsearchValue] = useState<string>('');
	useEffect(() => {
		if (linkObjectiveData.length > 0) {
			setfilteredList(linkObjectiveData);
			setsearchValue('');
		}
	}, [linkObjectiveData]);

	useEffect(() => {
		if (linkOwnerOpen === true && searchValue !== '') {
			searchLink('');
		}
	}, [linkOwnerOpen]);

	const handleClose = (event: any) => {
		setLinkOwnerOpen(false);
	};

	const searchLink = (searchString: string) => {
		let filteredLink: any[] = [];
		linkObjectiveData.forEach((element: any) => {
			if (element.objectiveName.toLowerCase().indexOf(searchString.toLowerCase()) > -1) {
				filteredLink.push(element);
			}
		});
		setfilteredList(filteredLink);
		setsearchValue(searchString);
	};

	return (
		<Box id='owner-link' className={` ${linkOwnerOpen ? 'link-objective-scroll' : ''}`}>
			{linkOwnerOpen ? (
				<Box className='contributor-details-popover link-objective-popover pos-abs top0'>
					<ClickAwayListener onClickAway={handleClose}>
						<Box className='link_objective_main'>
							<Box className='search-link-objective'>
								<div className='search-btn no-border'>
									<div className='search-icon'>
										<SearchIcon />
									</div>
									<InputBase
										placeholder={'Search Owner'}
										className='search-area objective-search no-border'
										autoFocus={true}
										onChange={(e) => searchLink(e.target.value)}
										value={searchValue}
									/>
									<span onClick={(e) => searchLink('')}>
										{/* <LinkDeleteIcon /> */}
									</span>
								</div>
							</Box>
							<Box className='link_objective_data' id='custom-scroll'>
								{filteredList.length > 0 ? (
									<ul className='objective-ul'>
										{filteredList.map((item: any) => (
											<li
												className={`objective-li ${item.objectiveId === selectedLink ? 'active' : ''}`}
												onClick={() => {
													linkSelectedOwner(item);
												}}
											>
												<ListItemAvatar>
													<Avatar
														className='avatar-default'
														alt={`${item.objectiveName} ${item.objectiveName}`}
														src={item.ownerImagePath}
													>
														{getUserName({
															firstName: item.objectiveName,
															lastName: item.objectiveName,
															fullName: '',
														})}
													</Avatar>
												</ListItemAvatar>
                                                <Typography className='objective-label'>{item.objectiveName}</Typography>
                                                <Typography variant='body2'>{item.objectiveName}</Typography>
												<Typography className='objective-chips'>
													<span className='objective-chip quarter-chip'> {item.dueCycle}</span>
													<span className='objective-chip performance-chip'> {item.teamName}</span>
													{/*<span className='objective-chip management-chip'>	{item.performance}</span>*/}
												</Typography>
											</li>
										))}
									</ul>
								) : linkOwnerLoading ? (
									<div className='teams-loader'>
										<span>Loading...</span>
									</div>
								) : (
									<div className='no-teams'>
										<Box display='flex' justifyContent='left'>
											<img alt={t('globalSearchNoRecord')} src={noRecordFound} />
											<Box className='no-record-message' textAlign='center'>
												<Typography variant='h3' component='h3'>
													{t('noobjectivefound')}
												</Typography>
												{/* <Typography>{t('globalSearchNoRecord')}</Typography> */}
											</Box>
										</Box>
									</div>
								)}
							</Box>
						</Box>
					</ClickAwayListener>
				</Box>
			) : (
				<span></span>
			)}
		</Box>
	);
};
