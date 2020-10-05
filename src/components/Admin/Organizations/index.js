/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, Fragment, useRef } from 'react';
import { Typography } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import Tree from '../../ChartD3/index';
import { toTree, find } from '../../../config/utils';
import { OrgnizationImage } from '../../../config/svg/OrganizationSvg';
import '../../../styles/organization.scss';

export default function Organizations(props) {
	const treeRef = useRef(null);
	const { enqueueSnackbar } = useSnackbar();
	const { getOrgList, history, fetchOrgFailed, showLoader, loaderStatus, listOrgResult, fetchOrgCompleted } = props;
	const [dataFound, setDataFound] = useState(false);
	const [orgData, setOrgData] = useState([]);
	const [organizationList, setOrganizationList] = useState([]);

	useEffect(() => {
		console.log('--->0');

		showLoader(true);
		props.getMasterData();
		fetchOrganization();
	}, [history.location]);

	const [isSearch, setIsSearch] = useState(false);
	const filterSearchValue = (text) => {
		setIsSearch(true);
		if (text === '') {
			fetchOrganization();
		} else {
			const dataToSearch = listOrgResult ? listOrgResult : [];
			const result = find(dataToSearch, text);

			if (result.length === 0) {
				setDataFound(true);
			}

			setOrgData(result);
		}
	};

	const fetchOrganization = (currentItem) => {
		getOrgList()
			.then((response) => {
				if (response.status === 200) {
					showLoader(false);
					// props.callAPI(false);
					if (response.data && response.data.entityList) {
						setOrganizationList(response.data.entityList);
						const data = response.data.entityList;
						if (data.length === 0) {
							setDataFound(true);
						} else {
							let result = toTree(data, currentItem);

							currentItem && Tree.collapseNode(currentItem, false);
							fetchOrgCompleted(result);
							setOrgData(result);
						}
					} else {
						fetchOrgFailed('error');
					}
				} else {
					setDataFound(true);
					showLoader(false);
				}
			})
			.catch((error) => {
				setDataFound(true);
				showLoader(false);
				fetchOrgFailed(error);
			});
	};
	/* ==== Add Users ==== */
	// console.log(orgData, '----come');
	return (
		<Fragment>
			{(orgData && orgData.length > 0) || isSearch ? (
				<div
					style={{
						width: '100%',
						height: '100vh',
					}}
					ref={treeRef}
				>
					<Tree
						useCollapseData={true}
						data={[{ id: 1, name: 'parent', children: [...orgData] }]}
						allowForeignObjects
						orientation={'vertical'}
						nodeSvgShape={{
							shape: 'none',
						}}
						nodeSize={{ x: 308, y: 500 }}
						separation={{ siblings: 1.1, nonSiblings: 1.1 }}
						styles={{
							links: {
								stroke: '#39A3FA',
								strokeWidth: 2,
							},
						}}
						enqueueSnackbar={enqueueSnackbar}
						deleteOrganization={props.deleteOrganization}
						listMasterDataResult={props.listMasterDataResult}
						filterSearchValue={filterSearchValue}
						chartType='organization'
						callApi={props.callApi}
						fetchOrganization={fetchOrganization}
						organizationList={organizationList}
						{...props}
					/>
				</div>
			) : (
				!loaderStatus &&
				dataFound && (
					<div className='inner-wrapper' id='custom-scroll'>
						<div className='welcome-content'>
							<div align='center'>
								<OrgnizationImage />
								<Typography variant='h2'>
									Itaque earum rerum hic tenetur a sapiente delectus, <br />
									ut aut reiciendis voluptatibus maiores alias.
								</Typography>
								<Typography>Aut perferendis doloribus asperiores repellat.</Typography>
							</div>
						</div>
					</div>
				)
			)}
			{orgData && orgData.length > 0 && (
				<div className='scroll-drag-info'>
					<Typography variant='body2'>Scroll to zoom In/Out</Typography>
					<Typography variant='body2'>Drag to move view Left/Right</Typography>
				</div>
			)}
		</Fragment>
	);
}
