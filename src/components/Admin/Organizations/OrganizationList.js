/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useEffect, useState, useRef } from 'react';
import { Typography, Card, CardContent, CardHeader, IconButton, Avatar, CardActions } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import OrganizationChart from './OrganizationChart';
import { toTree, find } from '../../../config/utils';
import AlertDialog from '../../Common/Dialog';
import OrgHeader from './OrgHeader';
import { OrgnizationImage } from '../../../config/svg/OrganizationSvg';
import Tree from '../../ChartD3/index';
import { KebabIcon } from '../../../config/svg/GlobalSvg';
import { DeleteIcon } from '../../../config/svg/AdminSvg';
import { getUserName } from '../../../config/utils';
import { OrganizationIcon } from '../../../config/svg/OrganizationSvg';

class NodeLabel extends React.PureComponent {
	render() {
		const { className, nodeData, handleToggle, handleDeleteOrganization } = this.props;
		return (
			<div className={className}>
				<div className='oc-node'>
					<Card className='org-node-card'>
						<div className='card-head-action'>
							<IconButton
								aria-label='settings'
								aria-controls='simple-menu'
								aria-haspopup='true'
								onClick={(e) => handleToggle(e, e.currentTarget, nodeData)}
							>
								<KebabIcon />
							</IconButton>
						</div>
						{nodeData.parentId === 0 ? (
							<CardHeader
								avatar={
									nodeData.orgLogo ? (
										<Avatar alt={nodeData.organisationName} className='' src={nodeData.orgLogo} />
									) : (
										<div className='no-org-image'>
											<OrganizationIcon />
										</div>
									)
								}
								title={<Typography variant='h4'>{nodeData.organisationName}</Typography>}
							/>
						) : (
							<CardHeader title={<Typography variant='h4'>{nodeData.organisationName}</Typography>} />
						)}
						<CardContent>
							{nodeData.headImage ? (
								<Avatar alt={nodeData.organisationHead} src={nodeData.headImage ? nodeData.headImage : null} />
							) : (
								<Avatar>{getUserName({ fullName: nodeData.organisationHead })}</Avatar>
							)}
							<Typography>{nodeData.organisationHead ? nodeData.organisationHead : 'Leader not assigned'}</Typography>
							<Typography variant='body2'>{'Leader'}</Typography>
							<Typography className='org-people-count'>{nodeData.employeeCount}</Typography>
						</CardContent>
						<CardActions>
							<IconButton aria-label='delete' onClick={(e) => handleDeleteOrganization(e, nodeData)}>
								<DeleteIcon />
							</IconButton>
						</CardActions>
					</Card>
				</div>
			</div>
		);
	}
}

export default function OrganizationList(props) {
	const treeRef = useRef(null);
	const { enqueueSnackbar } = useSnackbar();
	const {
		getOrgList,
		history,
		fetchOrgCompleted,
		fetchOrgFailed,
		setDrawerProps,
		callApi,
		showLoader,
		loaderStatus,
		listOrgResult,
	} = props;
	const [dataFound, setDataFound] = useState(false);
	const [orgData, setOrgData] = useState([]);
	const [modalProps, setModalProps] = useState({ open: false, message: '' });
	const [translate, setTranslate] = useState({ x: 0, y: 0 });

	const handleDeleteOrganization = (e, organisation) => {
		e.preventDefault();
		e.stopPropagation();

		let isCancel = false;
		let message = '';
		if (organisation.children && organisation.children.length > 0) {
			isCancel = true;
			message = 'You have child organization, you can not delete this organization. First Delete the child.';
		} else if (organisation.parentId !== 0 && organisation.employeeCount > 0) {
			message = 'If you will delete this Organization, All the users will be moved to parent organization';
		} else if (organisation.parentId === 0 && organisation.employeeCount > 0) {
			isCancel = true;
			message =
				'Go and change the organization of all the user aligned to this organization first otherwise all the user aligned to organization will be deleted on the deletion of this organization.';
		} else {
			message = `Are you sure you want to delete this organization? This action can not be undone!`;
		}

		setModalProps({
			open: true,
			message: message,
			organisation,
			isCancel,
		});
	};

	useEffect(() => {
		showLoader(true);
		fetchOrganization();
	}, [history.location]);

	useEffect(() => {
		if (orgData && orgData.length > 0) {
			const dimensions = treeRef?.current?.getBoundingClientRect();
			setTranslate({
				x: dimensions && dimensions.width ? dimensions.width / 2 - 150 : 500,
				y: -500,
			});
		}
	}, [orgData]);

	useEffect(() => {
		if (callApi) {
			fetchOrganization();
			setDrawerProps({ createType: '', header: '' });
		}
	}, [callApi]);

	const [isSearch, setIsSearch] = useState(false);
	const filterSearchValue = (text) => {
		if (text === '') {
			setIsSearch(false);
			fetchOrganization();
		} else {
			const dataToSearch = listOrgResult ? listOrgResult : [];
			const result = find(dataToSearch, text);
			setIsSearch(true);
			if (result.length === 0) {
				setDataFound(true);
			}

			setOrgData(result);
		}
	};

	const handleCloseModal = async (e, type) => {
		if (type === 1 && !modalProps.isCancel) {
			try {
				const { organisation } = modalProps;
				const data = `organisationId=${organisation.organisationId}`;

				setModalProps({ open: false, message: '' });
				const response = await props.deleteOrganization(data);
				if (response.data.status === 200) {
					fetchOrganization();
					enqueueSnackbar(`Organization deleted successfully`, { variant: 'success', autoHideDuration: 5000 });
				} else {
					enqueueSnackbar(`Problem while deleting Organization`, { variant: 'error', autoHideDuration: 5000 });
				}
			} catch (e) {
				enqueueSnackbar(`Some error occurred`, { variant: 'error', autoHideDuration: 5000 });
			}
		}
		setModalProps({ open: false, message: '' });
	};

	const fetchOrganization = (isLoader) => {
		getOrgList()
			.then((response) => {
				if (response.status === 200) {
					showLoader(false);
					if (response.data && response.data.entityList) {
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

	const containerStyles = {
		width: '100%',
		height: '100vh',
	};
	console.log(orgData);
	return (
		<Fragment>
			<OrgHeader
				{...props}
				drawerProps={props.drawerProps}
				openDrawer={props.openDrawer}
				filterSearchValue={filterSearchValue}
			/>
			{orgData && orgData.length > 0 ? (
				<div style={containerStyles} ref={treeRef}>
					<Tree
						useCollapseData={true}
						data={[{ id: 1, name: 'parent', children: [...orgData] }]}
						allowForeignObjects
						nodeLabelComponent={{
							render: <NodeLabel className='edit-chart-wrapper' />,
							foreignObjectWrapper: {
								// height: 290,
								// width: 290,
								// x: 5,
								// y: -50,
							},
						}}
						translate={translate}
						orientation={'vertical'}
						nodeSvgShape={{
							shape: 'none',
						}}
						nodeSize={{ x: 300, y: 500 }}
						separation={{ siblings: 1.1, nonSiblings: 1.1 }}
						styles={{
							links: {
								stroke: '#39A3FA',
								strokeWidth: 2,
							},
						}}
						transitionDuration={750}
					/>
				</div>
			) : (
				/** <OrganizationChart
									handleDeleteOrganization={handleDeleteOrganization}
									dataSource={orgData}
									closeSlider={props.closeDrawer}
									openDrawer={props.openDrawer}
									isSearch={isSearch}
								/>**/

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
			{modalProps.open && (
				<AlertDialog
					module='organization'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
					isCancel={modalProps.isCancel}
				/>
			)}{' '}
		</Fragment>
	);
}
