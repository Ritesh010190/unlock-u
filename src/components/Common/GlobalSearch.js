// import React, { useState } from 'react';
// import { AsyncTypeahead } from 'react-bootstrap-typeahead';
// import 'react-bootstrap-typeahead/css/Typeahead.css';

// const PER_PAGE = 5;
// const SEARCH_URI = 'https://api.github.com/search/users';

// const makeAndHandleRequest = (query, page = 1) => {
// 	console.log(query, page);
// 	return fetch(`${SEARCH_URI}?q=${query}+in:login&page=${page}&per_page=5`)
// 		.then((resp) => resp.json())
// 		.then(({ items, total_count }) => {
// 			/* eslint-disable-line camelcase */
// 			const options = items.map((i) => ({
// 				avatar_url: i.avatar_url,
// 				id: i.id,
// 				login: i.login,
// 			}));
// 			return { options, total_count };
// 		});
// };

// export default function Header(props) {
// 	const [searchValue, setSearchValue] = useState({
// 		isLoading: false,
// 		options: [],
// 		query: '',
// 	});

// 	let cache = {};

// 	const handleInputChange = (query) => {
// 		console.log(query);
// 		setSearchValue({ query });
// 	};

// 	const handlePagination = (e, shownResults) => {
// 		const { query } = searchValue;
// 		const cachedQuery = cache[query];

// 		if (cachedQuery.options.length > shownResults || cachedQuery.options.length === cachedQuery.total_count) {
// 			return;
// 		}

// 		setSearchValue({ isLoading: true });

// 		const page = cachedQuery.page + 1;

// 		makeAndHandleRequest(query, page).then((resp) => {
// 			const options = cachedQuery.options.concat(resp.options);
// 			cache[query] = { ...cachedQuery, options, page };
// 			setSearchValue({
// 				isLoading: false,
// 				options,
// 			});
// 		});
// 	};

// 	const handleSearch = (query) => {
// 		console.log('handleSearch', query);
// 		if (cache[query]) {
// 			setSearchValue({ options: cache[query].options });
// 			return;
// 		}

// 		setSearchValue({ isLoading: true });
// 		makeAndHandleRequest(query).then((resp) => {
// 			cache[query] = { ...resp, page: 1 };
// 			setSearchValue({
// 				isLoading: false,
// 				options: resp.options,
// 			});
// 		});
// 	};

// 	return (
// 		<AsyncTypeahead
// 			{...searchValue}
// 			id='async-pagination-example'
// 			labelKey='login'
// 			maxResults={PER_PAGE - 1}
// 			minLength={1}
// 			onInputChange={handleInputChange}
// 			onPaginate={handlePagination}
// 			onSearch={handleSearch}
// 			paginate
// 			placeholder='Search Employee(s)'
// 			renderMenuItemChildren={(option) => (
// 				<div key={option.id}>
// 					<img
// 						alt={option.login}
// 						src={option.avatar_url}
// 						style={{
// 							height: '24px',
// 							marginRight: '10px',
// 							width: '24px',
// 						}}
// 					/>
// 					<span>{option.login}</span>
// 				</div>
// 			)}
// 			useCache={false}
// 		/>
// 	);
// }

import React from 'react';
import { AsyncTypeahead } from 'react-bootstrap-typeahead';

import 'react-bootstrap-typeahead/css/Typeahead.css';

const PER_PAGE = 50;
const SEARCH_URI = 'https://api.github.com/search/users';

async function makeAndHandleRequest(query, page = 1) {
	const resp = await fetch(`${SEARCH_URI}?q=${query}+in:login&page=${page}&per_page=50`);
	const { items, total_count } = await resp.json();
	/* eslint-disable-line camelcase */
	const options = items.map((i) => ({
		avatar_url: i.avatar_url,
		id: i.id,
		login: i.login,
	}));
	return { options, total_count };
}

export default class GlobalSearch extends React.Component {
	state = {
		isLoading: false,
		options: [],
		query: '',
	};

	_cache = {};

	render() {
		console.log(this.state);
		return (
			// <AsyncTypeahead
			// 	labelKey={(option) => `${option.login}`}
			// 	isLoading={this.state.isLoading}
			// 	id='async-pagination-example'
			// 	maxResults={PER_PAGE - 1}
			// 	minLength={2}
			// 	onInputChange={this._handleInputChange}
			// 	onPaginate={this._handlePagination}
			// 	onSearch={this._handleSearch}
			// 	paginate
			// 	placeholder='Search for a Github user...'
			// 	renderMenuItemChildren={(option) => (
			// 		<div key={option.id}>
			// 			<img
			// 				alt={option.login}
			// 				src={option.avatar_url}
			// 				style={{
			// 					height: '24px',
			// 					marginRight: '10px',
			// 					width: '24px',
			// 				}}
			// 			/>
			// 			<span>{option.login}</span>
			// 		</div>
			// 	)}
			// 	useCache={false}
			// />

			<AsyncTypeahead
				isLoading={this.state.isLoading}
				labelKey={(option) => `${option.login}`}
				onSearch={this._handleSearch}
				options={this.state.options}
				renderMenuItemChildren={(option) => (
					<div key={option.id}>
						<img
							alt={option.login}
							src={option.avatar_url}
							style={{
								height: '24px',
								marginRight: '10px',
								width: '24px',
							}}
						/>
						<span>{option.login}</span>
					</div>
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

		// Don't make another request if:
		// - the cached results exceed the shown results
		// - we've already fetched all possible results
		if (cachedQuery.options.length > shownResults || cachedQuery.options.length === cachedQuery.total_count) {
			return;
		}

		this.setState({ isLoading: true });

		const page = cachedQuery.page + 1;

		makeAndHandleRequest(query, page).then((resp) => {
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
		makeAndHandleRequest(query).then((resp) => {
			this._cache[query] = { ...resp, page: 1 };
			this.setState({
				isLoading: false,
				options: resp.options,
			});
		});
	};
}
