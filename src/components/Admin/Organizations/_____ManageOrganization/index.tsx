import { Box, Typography } from '@material-ui/core';
import React, { Fragment, useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getManageOrgList } from '../../../../action/organization';

export default function ManageOrganization(props) {
	const [pageIndex, setPageIndex] = useState<number>(0);
	const [pageSize, setPageSize] = useState<number>(10);
	const [sortOrder, setSortOrder] = useState<string>('ASC');
	const [sortingColumn, setSortingColumn] = useState<string>('');
	const [searchTextArray, setSearchTextArray] = useState<any>(['']);
	/**
	 * Used hooks to dispatch action and et data from redux state
	 */
	const dispatch = useDispatch();
	const { manageOrgSuccess, manageOrgResult, manageOrgPending } = useSelector(
		(state: any) => state.organizationReducer
	);

	/**
	 * intial state of payload
	 */
	const payload = {
		pageIndex: pageIndex,
		pageSize: pageSize,
		sortingText: sortingColumn,
		order: sortOrder,
		finder: searchTextArray,
	};

	useEffect(() => {
		//if (props.manageOrgSuccess) {
		//props.getManageOrgList(payload);
		dispatch(getManageOrgList(payload));
		//}
	}, []);

	console.log('test', manageOrgSuccess, manageOrgResult, manageOrgPending);
	return manageOrgSuccess ? <Typography>ss</Typography> : '';
};
