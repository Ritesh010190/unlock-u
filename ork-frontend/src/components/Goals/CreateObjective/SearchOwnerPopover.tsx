import React, { useState, useEffect, Fragment } from 'react';
import { NativeChip as Chip } from '../utils/NativeMui';
import { useClickAway } from '../hooks/useClickAway';
import noRecordFound from '../../../images/search-placeholder.svg';
import { SearchIcon, LinkDeleteIcon, SearchBlueIcon } from '../../../config/svg/CommonSvg';
import { getRandomBackgroundColor, getRandomColor, getUserName } from '../../../config/utils';
import { NoSearchRecord } from '../../Admin/CommonComponent/NoSearchRecord';

export const SearchOwnerPopover: React.FC<any> = (props) => {
	const {
		addContributorOpen,
		setAddContributorOpen,
		searchPlaceHolderText,
		linkObjectiveData,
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
		return (
			<div className='no-record-message text-center'>
				<h2>{t('CommonOOPS')}</h2>
				<p>{t('globalSearchNoRecord')}</p>
				<img alt={t('globalSearchNoRecord')} src={noRecordFound} />
			</div>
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
	const clickAwayRef = useClickAway<HTMLDivElement>(handleClose);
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
		<div id='objective-link'>
			<div className={` ${addContributorOpen ? 'link-objective-scroll' : ''} search-owner-popover`}>
				{addContributorOpen ? (
					<div className='contributor-details-popover link-objective-popover pos-abs top0'>
						<div ref={clickAwayRef} className='link_objective_main'>
							<div className='search-link-objective'>
								<div className='search-btn no-border'>
									<div className='search-icon'>{searchValue !== '' ? <SearchBlueIcon /> : <SearchIcon />}</div>
									<input
										type='text'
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
							</div>
							<div className={`link-objective-search-users`} id='custom-scroll'>
								{initial.options.length > 0 ? (
									initial.options.map((option: any) => {
										return (
											<Fragment>
												<div onClick={(e) => linkSelectedOwner(option)} className='user-info'>
													<div className='user-img'>
														{option.imagePath ? (
															<img
																className='rounded-full'
																src={option.imagePath}
																alt={`${option?.firstName} ${option?.lastName}`}
															/>
														) : (
															<span className='rounded-full'>{getUserName(option)}</span>
														)}
													</div>
													<div className='user-info-details'>
														<div className='user-info-label'>
															<h4 key={option.employeeId} className='info-details'>
																<div>{`${option.firstName} ${option.lastName}`}</div>
															</h4>
															<p className='text-secondary'>{option.designation}</p>
															{option?.self !== true && (
																<div className='teams-chips'>
																	<Chip
																		className='chip'
																		style={{
																			backgroundColor: getRandomBackgroundColor(option?.backGroundColorCode),
																			color: getRandomColor(option?.colorCode),
																		}}
																		label={option.organisationName}
																	/>
																</div>
															)}
														</div>
													</div>
												</div>
											</Fragment>
										);
									})
								) : searchValue !== '' ? (
									<NoSearchRecord />
								) : linkOwnerLoading === true ? (
									<span className='loader-owner'>{t('loading')}</span>
								) : (
									'Type to search'
								)}
							</div>
						</div>
					</div>
				) : (
					<span></span>
				)}
			</div>
		</div>
	);
};
