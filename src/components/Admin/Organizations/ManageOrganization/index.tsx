import { Box, Typography } from '@material-ui/core';
import React, { Fragment, useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getManageOrgList } from '../../../../action/organization';

export const ManageOrganization: React.FC<any> = (props) => {
	const [pageIndex, setPageIndex] = useState<number>(0);
	const [pageSize, setPageSize] = useState<number>(10);
	const [sortOrder, setSortOrder] = useState<string>('ASC');
	const [sortingColumn, setSortingColumn] = useState<string>('');
	const [searchTextArray, setSearchTextArray] = useState<any>(['']);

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
		props.getManageOrgList(payload);
		//}
	}, []);

	console.log(props.manageOrgSuccess);
	return <Typography>ss</Typography>;
};
