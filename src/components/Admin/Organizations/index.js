/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, Fragment, useRef } from 'react';
import { Typography } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import Tree from '../../ChartD3/index';
import { toTree, find } from '../../../config/utils';
import { OrgnizationImage } from '../../../config/svg/OrganizationSvg';
import OrganizationChart from './OrganizationChart';
import '../../../styles/organization.scss';

export default function Organizations(props) {
	const [organizationList, setOrganizationList] = useState({});

	const treeRef = useRef(null);
	const { enqueueSnackbar } = useSnackbar();
	const {
		getOrgList,
		history,
		fetchOrgCompleted,
		fetchOrgFailed,
		callApi,
		showLoader,
		loaderStatus,
		listOrgResult,
	} = props;
	const [dataFound, setDataFound] = useState(false);
	const [orgData, setOrgData] = useState([]);
	const [translate, setTranslate] = useState({ x: 0, y: 0 });

	useEffect(() => {
		showLoader(true);
		fetchOrganization();
	}, [history.location]);

	useEffect(() => {
		if (callApi) {
			fetchOrganization();
		}
	}, [callApi]);

	useEffect(() => {
		if (orgData && orgData.length > 0) {
			const dimensions = treeRef?.current?.getBoundingClientRect();
			setTranslate({
				x: dimensions && dimensions.width ? dimensions.width / 2 - 150 : 500,
				y: -370,
			});
		}
	}, [orgData]);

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

	const fetchOrganization = (isLoader) => {
		getOrgList()
			.then((response) => {
				if (response.status === 200) {
					showLoader(false);
					props.callAPI(false);
					if (response.data && response.data.entityList) {
						setOrganizationList(response.data.entityList);
						const data = [...response.data.entityList];
						if (data.length === 0) {
							setDataFound(true);
						} else {
							const result = toTree(data);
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

	/* ==== Add Users ====*/
	useEffect(() => {
		props.getMasterData();
	}, [props.history.location]);

	/*===== fetch Designation =========*/
	const [designationList, setDesignationList] = useState(['']);
	const fetchDesignation = async (e) => {
		const { target } = e;
		let resp = await props.getDesignation(`designation=${target.value}`);
		if (resp.data.status === 200) {
			setDesignationList(resp.data.entityList);
		}
	};
	/*===== fetch Designation End ======*/
	/* ==== Add Users ==== */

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
						nodeLabelComponent={{
							render: <OrganizationChart className='edit-chart-wrapper' />,
						}}
						translate={translate}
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
						fetchOrganization={fetchOrganization}
						organizationList={organizationList}
						designationList={designationList}
						listMasterDataResult={props.listMasterDataResult}
						fetchDesignation={fetchDesignation}
						filterSearchValue={filterSearchValue}
						{...props}
						chartType='organization'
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
			<div className='scroll-drag-info'>
				<Typography variant='body2'>Scroll to zoom In/Out</Typography>
				<Typography variant='body2'>Drag to move view Left/Right</Typography>
			</div>
		</Fragment>
	);
}
