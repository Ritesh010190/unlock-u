import React, { Fragment, useState, useEffect } from 'react';
import { Button, Typography, InputBase } from '@material-ui/core';
import { JsonToExcel } from 'react-json-excel';
import { AddRole } from './AddRole';
import { AssignRole } from './AssignRole';
import { EditRole } from './EditRole';
import { AddIconSvg, SearchIcon } from '../../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';

export default function MyRoleHead(props) {
	const { openDrawer, handleDrawerClose, drawer, handleSearch, roleList } = props;
	const { t } = useTranslation();

	const [searchValue, setSearchValue] = useState('');
	const handleChange = (e) => {
		handleSearch(e.target.value);
		setSearchValue(e.target.value);
	};
	const searchClicked = (e) => {
		if (e.key === 'Enter') {
			setSearchValue('');
		}
	};
	/*============ Download User List ================*/
	const className = 'download-btn',
		filename = 'RoleList',
		fields = {
			roleName: 'Role Name',
			roleDescription: 'Role Description',
			status: 'Status',
			totalAssignedUsers: 'Total Assigned Users',
		},
		style = {
			padding: '5px',
		},
		text = '';
	/*============ Download User List End ============*/
	const [scrolled, setScrolled] = useState(false);

	const handleScroll = () => {
		const offset = window.scrollY;
		if (offset > 0) {
			setScrolled(true);
		} else {
			setScrolled(false);
		}
	};
	useEffect(() => {
		window.addEventListener('scroll', handleScroll);
	});

	let x = ['navbar'];
	if (scrolled) {
		x.push('scrolled');
	}
	return (
		<div className={x.join(' ')}>
			<div className='global-header'>
				<div className='global-head-info'>
					<Fragment>
						<div className='global-head-title'>
							<Typography variant='h2'>{t('roles')}</Typography>
						</div>
						<div className='global-head-link'></div>
					</Fragment>
				</div>
				<div className='role-head-action'>
					<div className='global-head-action'>
						<div className='search-btn'>
							<div className='search-icon'>
								<SearchIcon />
							</div>
							<InputBase
								placeholder='Search…'
								value={searchValue}
								onChange={(e) => handleChange(e)}
								onKeyDown={(e) => searchClicked(e)}
								inputProps={{ 'aria-label': 'search' }}
							/>
						</div>
						{/* {roleList && roleList.length > 0 && (
							<JsonToExcel
								data={roleList}
								className={className}
								filename={filename}
								fields={fields}
								style={style}
								text={text}
							/>
						)} */}
						<Button className='add-btn' color='primary' onClick={(e) => openDrawer(e, 'createRole')}>
							<AddIconSvg />
						</Button>
					</div>
				</div>
			</div>

			{drawer.createRole && (
				<AddRole
					fetchRoles={props.fetchRoles}
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					open={drawer.createRole}
					{...props}
				/>
			)}

			{drawer.assignRole && (
				<AssignRole
					handleDrawerClose={handleDrawerClose}
					roleDetail={props.roleDetail}
					openDrawer={openDrawer}
					open={drawer.assignRole}
					{...props}
				/>
			)}

			{drawer.editRole && (
				<EditRole
					roleDetail={props.roleDetail}
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					open={drawer.editRole}
					{...props}
				/>
			)}
		</div>
	);
}
