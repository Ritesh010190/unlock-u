/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, Fragment, useCallback } from 'react';
import { AsyncTypeahead, Highlighter } from 'react-bootstrap-typeahead';
import { Avatar, Typography, ClickAwayListener, Button, Tooltip, Chip } from '@material-ui/core';
import { useHistory } from 'react-router-dom';
import 'react-bootstrap-typeahead/css/Typeahead.css';
import noRecordFound from '../../images/search-placeholder.svg';
import { ALIGNMENT_MAP, USER_VIEW } from '../../config/app-url';
import '../../styles/components/globalSearch.scss';
import { setLocalStorageItem, getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import { getRandomBackgroundColor, getRandomColor } from '../../config/utils';
import { useTranslation } from 'react-i18next';
import { AnimatedIcon } from './AnimatedIcon';
import _ from 'lodash';

const GlobalSearch = (props) => {
	const {
		module,
		defaultValue,
		getUserById,
		defaultFocus,
		placeHolderText,
		customClass,
		fetchCycleUsers,
		updateValue,
		setUpdateValue,
	} = props;
	const { t } = useTranslation();
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const history = useHistory();
	const ref = React.createRef();
	const [defaultId, setDefaultId] = useState(false);
	const [loading, setLoading] = useState(false);
	const [searchTyped, setSearchTyped] = useState(true);
	const [initial, setInitial] = useState({
		isLoading: false,
		options: [],
		query: '',
		page: 1,
		selected: [],
		totalCount: 0,
	});

	useEffect(() => {
		if (defaultValue && (!defaultId || updateValue === true)) {
			getUserById(`empId=${defaultValue}`).then((resp) => {
				if (resp && resp.status === 200) {
					const { data } = resp;
					const { entity } = data;
					setInitial({
						isLoading: false,
						options: [{ ...entity }],
						query: '',
						page: 1,
						selected: [{ ...entity }],
						totalCount: 1,
					});
				}
			});
			setUpdateValue && setUpdateValue(false);
		} else if (!defaultValue) {
			// to clear Global saerch component when default value is 0/null/blank
			ref.current.clear();
		}
	}, [defaultValue]);

	useEffect(() => {
		if (defaultFocus) {
			ref.current.focus();
		}
	}, [defaultFocus]);

	useEffect(() => {
		if (ref.current && ref.current.getInput().value !== '') {
			makeAndHandleRequest(ref.current.getInput().value, props.globalSearchPage).then((resp) => {
				const options = initial.options.concat(resp.options);
				setInitial({
					...initial,
					isLoading: false,
					options,
					totalCount: resp.totalCount,
				});
			});
		}
	}, [props.globalSearchPage]);

	const makeAndHandleRequest = async (query, page = 1) => {
		setDefaultId(true);
		setLoading(true);
		setInitial({ ...initial, isLoading: true });
		if (!query) {
			query = ref.current.getInput().value;
		}
		let resp;
		if (fetchCycleUsers === true) {
			resp = await props.globalSearchAPIWithTeam(query, page, 6, 1);
		} else {
			resp = await props.searchEmployee(query, page, 6);
		}
		const { entityList, paggingInfo } = resp.data;
		let list = entityList;
		if (props.module === 'feedback' || props.module === 'myGoal' || props.module === 'global') {
			list = entityList && entityList.filter((item) => item.employeeId !== userDetail.employeeId);
			//removing selected employees from the list
			if (list && list.length > 0 && props.formData) {
				list = list.filter(
					(item) => !props.formData.selectedUser.find(({ employeeId }) => item.employeeId === employeeId)
				);
			}
		}
		setLoading(false);
		setSearchTyped(false);
		if (list) {
			const options = list;
			return { options, totalCount: paggingInfo.totalRecords };
		} else {
			return { options: [], totalCount: 0 };
		}
	};

	const getUserName = ({ firstName, lastName }) => {
		if (firstName && lastName) {
			return `${firstName.charAt(0)}${lastName.charAt(0)}`;
		}
		return firstName ? firstName.slice(2) : '';
	};

	const NoRecordFound = ({ text }) => {
		return (
			<div className='search-no-record'>
				<div className='no-record-message'>
					<Typography variant='h2' component='h2'>
						{module === 'weeklycheckin' ? t('findMatch') : t('CommonOOPS')}
					</Typography>
					{module === 'weeklycheckin' ? (
						<Typography variant='h3'>
							{t('donotBeSad')}&#x1F641;, {t('tryAgain')}
						</Typography>
					) : (
						<Typography variant='h3'>{t('globalSearchNoRecord')}</Typography>
					)}

					<Typography>{text}</Typography>
					<AnimatedIcon
						className=''
						width='250'
						type='image/svg+xml'
						alt={t('globalSearchNoRecord')}
						imagePath={noRecordFound}
					/>
				</div>
			</div>
		);
	};

	const _handlePagination = (e, shownResults) => {
		e.preventDefault();
		e.stopPropagation();
		if (initial.options.length > shownResults || initial.options.length === initial.totalCount) {
			return;
		} else {
			props.updatePage(props.globalSearchPage + 1);
			const page = initial.page + 1;
			setInitial({ ...initial, isLoading: true, page });
		}
	};

	const _handleSearch = async (query) => {
		const resp = await makeAndHandleRequest(query);
		setInitial({
			...initial,
			isLoading: false,
			options: resp.options,
			totalCount: resp.totalCount,
		});
	};

	const _handleInputChange = (input) => {
		setSearchTyped(true);
		if (input === '') {
			ref.current.clear();
			setInitial({
				isLoading: false,
				options: [],
				query: null,
				page: 1,
				selected: [],
			});
			//	setDefaultId(0);
		}
		if (props.globalSearchPage > 1) {
			props.updatePage(1);
		}
	};

	const handleInputThrottled = (value) => {
		setSearchTyped(true);
		delayedQuery(value);
	};
	const delayedQuery = useCallback(
		_.debounce((q) => _handleSearch(q), 500),
		[]
	);

	const _handleOnChange = (selected) => {
		props.updatePage(1);

		if (props.module === 'feedback' || props.module === 'myGoal') {
			if (!selected.find((item) => item.employeeId === userDetail.employeeId)) {
				props.onSelectedUser(selected);
			}
			setInitial({ ...initial, selected });
			if (props.module === 'myGoal') {
				try {
					ref.current.blur();
				} catch (err) {}
				ref.current.clear();
				setInitial({
					isLoading: false,
					options: [],
					query: null,
					page: 1,
					selected: [],
				});
			}
		} else if (props.module === 'alignObjective' || props.module === 'organization' || props.module === 'addUser') {
			props.onSelectedUser(selected);
			setInitial({ ...initial, selected });
		} else {
			try {
				ref.current.clear();
				setInitial({
					isLoading: false,
					options: [],
					query: null,
					page: 1,
					selected: [],
				});
			} catch (err) {}
		}
	};

	const handleClickAway = (e) => {
		try {
			if (
				(props.module !== 'feedback' && props.module !== 'organization' && props.module !== 'addUser') ||
				props.module === 'myGoal' ||
				initial.selected.length === 0
			) {
				ref.current.blur();
				ref.current.clear();
				setInitial({
					isLoading: false,
					options: [],
					query: null,
					page: 1,
					selected: [],
				});
			}
		} catch (err) {}
	};

	const changeRoute = (e, type, option) => {
		if (module !== 'global') {
			return false;
		}
		e.preventDefault();
		e.stopPropagation();
		setLocalStorageItem('currentUser', JSON.stringify(option));

		const backUrl = getLocalStorageItem('globalBackUrl') || getLocalStorageItem('backUrl');
		if (backUrl) {
			setLocalStorageItem('backUrl', backUrl);
			removeLocalStorageItem('globalBackUrl');
		}

		try {
			ref.current.blur();
			setInitial({
				isLoading: false,
				options: [],
				query: null,
				page: 1,
				selected: [],
			});
		} catch (err) {}
		if (type === 1) {
			props.resetAlignment();
			props.resetOkr();
			props.updatePrevRoute(props.currentRoute);
			history.push(ALIGNMENT_MAP);
			props.updateRoute(ALIGNMENT_MAP);
			ref.current.clear();
		} else if (type === 2) {
			props.resetOkr();
			props.updatePrevRoute(props.currentRoute);
			history.push(USER_VIEW);
			props.updateRoute(USER_VIEW);
			ref.current.clear();
		}
	};

	return (
		<ClickAwayListener onClickAway={handleClickAway}>
			<div>
				<AsyncTypeahead
					{...initial}
					className={Boolean(customClass) ? customClass : ''}
					id='async-pagination'
					multiple={props.multiple}
					paginate
					ref={ref}
					delay={100}
					minLength={3}
					maxResults={5}
					isLoading={loading}
					onPaginate={_handlePagination}
					onChange={_handleOnChange}
					onSearch={handleInputThrottled}
					onInputChange={_handleInputChange}
					emptyLabel={!searchTyped ? <NoRecordFound text={''} /> : t('apiLoading')}
					placeholder={placeHolderText ? placeHolderText : t('searchPeople')}
					selected={initial.selected}
					labelKey={(option) => `${option.firstName} ${option.lastName}`}
					renderMenuItemChildren={(option, props) => {
						if (option.length === 0) {
							return null;
						}
						return (
							<Fragment>
								<div className='search-result' onClick={(e) => changeRoute(e, 2, option)}>
									<div className='search-user-img'>
										{option.imagePath ? (
											<Avatar alt={`${option.firstName} ${option.lastName}`} src={option.imagePath} />
										) : (
											<Avatar
												style={{
													backgroundColor: getRandomBackgroundColor(option.backGroundColorCode),
													color: getRandomColor(option.colorCode),
												}}
											>
												{getUserName(option)}
											</Avatar>
										)}
									</div>
									<div className='search-user-info'>
										<div className='user-info'>
											<Typography key={option.employeeId}>
												<Highlighter search={props.text}>{`${option.firstName} ${option.lastName}`}</Highlighter>
											</Typography>
											<Typography variant='body2' color='textSecondary'>
												{option.designation}
											</Typography>
										</div>

										{module === 'global' && (
											<div className='search-action'>
												<Button
													className='submitBtn btn-primary'
													color='primary'
													onClick={(e) => changeRoute(e, 2, option)}
												>
													{t('goals')}
												</Button>
											</div>
										)}
										{module === 'weeklycheckin' && (
											<Tooltip title={'Infopro Learning'} arrow>
												<Chip style={{}} label={'Infopro Learning'} />
											</Tooltip>
										)}
									</div>
								</div>
							</Fragment>
						);
					}}
					useCache={false}
				/>
			</div>
		</ClickAwayListener>
	);
};

export default GlobalSearch;
