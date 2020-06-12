import React, { useState } from 'react';
import { AsyncTypeahead } from 'react-bootstrap-typeahead';
import { Avatar, Typography, Grid } from '@material-ui/core';
import { useHistory } from 'react-router-dom';
import 'react-bootstrap-typeahead/css/Typeahead.css';
import './style.scss';
import noRecordFound from '../../images/search-placeholder.svg';
import { MY_GOAL } from '../../config/app-url';

const GlobalSearch = (props) => {
	const history = useHistory();

	const [initial, setInitial] = useState({
		isLoading: false,
		options: [],
		query: '',
	});

	let _cache = {};

	const makeAndHandleRequest = async (query, page = 1) => {
		setInitial({ ...initial, query });
		const resp = await props.searchEmployee(query, page);
		const { entityList, paggingInfo } = resp.data;
		if (entityList) {
			const options = entityList;
			// .map((i) => ({
			// 				avatar_url: '',
			// 				id: i.employeeId,
			// 				login: `${i.firstName} ${i.lastName}`,
			// 				imagePath: i.imagePath,
			// 			}));
			return { options, total_count: paggingInfo.totalRecords };
		} else {
			return { options: [], total_count: 0 };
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
			<Grid container alignItems='center'>
				<Grid item xs={12} justify={'center'}>
					{'OOPS!'}
				</Grid>
				<Grid item xs={12} justify={'center'}>
					{'No Record Found'}
				</Grid>
				<Grid item xs={12} justify={'center'}>
					{text}
				</Grid>
				<Grid item xs={12} justify={'center'}>
					<img alt={'No Record Found'} src={noRecordFound} />
				</Grid>
			</Grid>
		);
	};

	const _handlePagination = (e, shownResults) => {
		const { query } = initial;
		console.log(initial, query);
		const cachedQuery = _cache[query];
		console.log(cachedQuery);
		if (cachedQuery.options.length > shownResults || cachedQuery.options.length === cachedQuery.total_count) {
			return;
		}

		setInitial({ ...initial, isLoading: true });

		const page = cachedQuery.page + 1;

		makeAndHandleRequest(query, page).then((resp) => {
			const options = cachedQuery.options.concat(resp.options);
			_cache[query] = { ...cachedQuery, options, page };
			setInitial({
				...initial,
				isLoading: false,
				options,
			});
		});
	};

	const _handleSearch = (query) => {
		if (_cache[query]) {
			setInitial({ ...initial, options: _cache[query].options });
			return;
		}

		setInitial({ ...initial, isLoading: true });
		makeAndHandleRequest(query).then((resp) => {
			_cache[query] = { ...resp, page: 1 };
			console.log(_cache[query]);
			setInitial({
				...initial,
				isLoading: false,
				options: resp.options,
			});
		});
	};

	const _handleOnChange = (event) => {
		console.log(props);
		props.updateRoute(MY_GOAL);
		history.push(MY_GOAL);
	};

	return (
		<AsyncTypeahead
			id='async-pagination-example'
			delay={200}
			placeholder='Search Employee(s)'
			isLoading={initial.isLoading}
			labelKey={(option) => `${option.firstName} ${option.lastName}`}
			onSearch={_handleSearch}
			options={initial.options}
			minLength={0}
			maxResults={4}
			paginate
			onPaginate={_handlePagination}
			onChange={_handleOnChange}
			searchText={'Searching...'}
			renderMenuItemChildren={(option, props) => (
				<Grid container alignItems='center'>
					<Grid item>
						{option.imagePath ? <Avatar src={option.imagePath} /> : <Avatar>{getUserName(option)}</Avatar>}
					</Grid>
					<Grid item xs className='user-detail'>
						<span key={option.employeeId}>{`${option.firstName} ${option.lastName}`}</span>
						<Typography variant='body2' color='textSecondary'>
							{option.employeeId}
						</Typography>
					</Grid>
				</Grid>
			)}
			useCache={false}
		/>
	);
};

export default GlobalSearch;
