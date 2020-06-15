import React, { useState } from 'react';
import { AsyncTypeahead } from 'react-bootstrap-typeahead';
import { Avatar, Typography, Grid, ClickAwayListener } from '@material-ui/core';
import { useHistory } from 'react-router-dom';
import 'react-bootstrap-typeahead/css/Typeahead.css';
import noRecordFound from '../../images/search-placeholder.svg';
import { MY_GOAL } from '../../config/app-url';
import '../../styles/globalSearch.scss';

const GlobalSearch = (props) => {
	console.log(props, '----------->');
	const history = useHistory();
	const ref = React.createRef();
	const [initial, setInitial] = useState({
		isLoading: false,
		options: [],
		query: '',
		page: 1,
	});

	const makeAndHandleRequest = async (query, page = 1) => {
		console.log(initial, '-------');
		setInitial({ ...initial, isLoading: true });

		if (!query) {
			query = ref.current.getInput().value;
		}
		const resp = await props.searchEmployee(query, page);
		const { entityList, paggingInfo } = resp.data;
		if (entityList) {
			const options = entityList;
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

			<Grid container alignItems='center' justify={'center'}>
				<Grid item xs={12}>
					{'OOPS!'}
				</Grid>
				<Grid item xs={12}>
					{'No Record Found'}
				</Grid>
				<Grid item xs={12}>
					{text}
				</Grid>
				<Grid item xs={12}>
					<img alt={'No Record Found'} src={noRecordFound} />
				</Grid>
			</Grid>
		);
	};

	const _handlePagination = (e, shownResults) => {
		const { query } = initial;
		console.log(initial, ref.current.getInput().value);
		if (initial.options.length > shownResults || initial.options.length === initial.totalCount) {
			return;
		}

		const page = initial.page + 1;
		setInitial({ ...initial, isLoading: true, page });

		makeAndHandleRequest(query, page).then((resp) => {
			const options = initial.options.concat(resp.options);
			setInitial({
				...initial,
				isLoading: false,
				options,
			});
		});
	};

	const _handleSearch = async (query) => {
		console.log(query);
		const resp = await makeAndHandleRequest(query);
		setInitial({
			...initial,
			isLoading: false,
			options: resp.options,
		});
	};

	const _handleOnChange = (event) => {
		console.log(props);
		props.updateRoute(MY_GOAL);
		history.push(MY_GOAL);
	};

	const handleClickAway = (e) => {
		ref.current.clear();
	};

	return (
		<ClickAwayListener onClickAway={handleClickAway}>
			<AsyncTypeahead
				id='async-pagination-example'
				paginate
				ref={ref}
				delay={500}
				minLength={0}
				maxResults={4}
				onPaginate={_handlePagination}
				onChange={_handleOnChange}
				onSearch={_handleSearch}
				placeholder='Search Employee(s)'
				isLoading={initial.isLoading}
				options={initial.options}
				emptyLabel={<NoRecordFound text={''} />}
				promptText={<NoRecordFound text={'It seems you need to type'} />}
				labelKey={(option) => `${option.firstName} ${option.lastName}`}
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
		</ClickAwayListener>
	);
};

export default GlobalSearch;
