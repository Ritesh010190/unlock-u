import React from 'react';
import { AsyncTypeahead } from 'react-bootstrap-typeahead';
import { Avatar, Typography, Grid } from '@material-ui/core';
import 'react-bootstrap-typeahead/css/Typeahead.css';
import './style.scss';

export default class GlobalSearch extends React.Component {
	state = {
		isLoading: false,
		options: [],
		query: '',
	};

	_cache = {};

	async makeAndHandleRequest(query, page = 1) {
		const resp = await this.props.searchEmployee(query);
		const { entityList, total_count } = resp.data;
		const options = entityList.map((i) => ({
			avatar_url: '',
			id: i.employeeId,
			login: `${i.firstName} ${i.lastName}`,
			email: i.emailId,
		}));
		return { options, total_count };
	}

	getUserName = (userObj) => {
		const user = userObj.split(' ');
		if (user && user[0] && user[1]) {
			return `${user[0].charAt(0)}${user[1].charAt(0)}`;
		}
		return user && user[0] ? user[0].slice(2) : '';
	};

	render() {
		return (
			<AsyncTypeahead
				id='async-pagination-example'
				placeholder='Search Employee(s)'
				isLoading={this.state.isLoading}
				labelKey={(option) => `${option.login}`}
				onSearch={this._handleSearch}
				options={this.state.options}
				renderMenuItemChildren={(option) => (
					<Grid container alignItems='center'>
						<Grid item>
							<Avatar>{this.getUserName(option.login)}</Avatar>
						</Grid>
						<Grid item xs className='user-detail'>
							<span key={option.id}>{option.login}</span>
							<Typography variant='body2' color='textSecondary'>
								{option.email}
							</Typography>
						</Grid>
					</Grid>
				)}
			/>
		);
	}

	_handleInputChange = (query) => {
		this.setState({ query });
	};

	_handlePagination = (e, shownResults) => {
		const { query } = this.state;
		const cachedQuery = this._cache[query];
		if (cachedQuery.options.length > shownResults || cachedQuery.options.length === cachedQuery.total_count) {
			return;
		}

		this.setState({ isLoading: true });

		const page = cachedQuery.page + 1;

		this.makeAndHandleRequest(query, page).then((resp) => {
			const options = cachedQuery.options.concat(resp.options);
			this._cache[query] = { ...cachedQuery, options, page };
			this.setState({
				isLoading: false,
				options,
			});
		});
	};

	_handleSearch = (query) => {
		console.log(query, '-------------');
		if (this._cache[query]) {
			this.setState({ options: this._cache[query].options });
			return;
		}

		this.setState({ isLoading: true });
		this.makeAndHandleRequest(query).then((resp) => {
			this._cache[query] = { ...resp, page: 1 };
			this.setState({
				isLoading: false,
				options: resp.options,
			});
		});
	};
}
