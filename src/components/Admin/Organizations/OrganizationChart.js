import React from 'react';
import { Typography, Card, CardContent, CardHeader, IconButton, Avatar, CardActions } from '@material-ui/core';
// import { KebabIcon } from '../../../config/svg/GlobalSvg';
import { KebabIcon } from '../../../config/svgnew/CommonSvg';
import { DeleteIcon } from '../../../config/svg/AdminSvg';
import Chart from '../../Chart/Organization';
import { getUserName } from '../../../config/utils';
import { OrganizationIcon } from '../../../config/svg/OrganizationSvg';

const OrganizationChart = (props) => {
	const { dataSource, handleDeleteOrganization, isSearch } = props;

	const MyNode = ({ nodeData, handleToggle }) => {
		return (
			<div>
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
		);
	};

	return (
		<div className='edit-chart-wrapper'>
			<Chart
				datasource={dataSource}
				multipleSelect={false}
				NodeTemplate={MyNode}
				isChildrenCollapsed={!isSearch}
				pan={true}
				zoom={true}
				closeSlider={props.closeDrawer}
				openDrawer={props.openDrawer}
			/>
		</div>
	);
};

export default OrganizationChart;
