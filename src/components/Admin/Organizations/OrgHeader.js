import React, { Fragment, useState, useEffect } from 'react';
import { Button, Typography, InputBase } from '@material-ui/core';
import { AddIconSvg, SearchIcon } from '../../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';
import { checkPermission } from '../../../config/rolePermission';
import { createTeams } from '../AdminConstant';

export default function OrgHeader(props) {
	const { filterSearchValue, getPermissionResult } = props;
	const { t } = useTranslation();
	const [searchValue, setSearchValue] = useState('');
	const handleChange = (e) => {
		filterSearchValue(e.target.value);
		setSearchValue(e.target.value);
	};

	const searchClicked = (e) => {
		// if (e.key === 'Enter') {
		// 	setSearchValue('');
		// }
	};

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
							<Typography variant='h2'>{t('organizationLabels')}</Typography>
						</div>
					</Fragment>
				</div>
				<div className='global-head-action'>
					<div className='search-btn'>
						<div className='search-icon'>
							<SearchIcon />
						</div>
						<InputBase
							placeholder={`${t('OrgHeaderSearch')}...`}
							value={searchValue}
							onChange={(e) => handleChange(e)}
							onKeyDown={(e) => searchClicked(e)}
							inputProps={{ 'aria-label': t('OrgHeaderSearch') }}
						/>
					</div>
					{checkPermission(getPermissionResult.employeePermissions, createTeams) ? (
						<Button
							className='add-btn'
							color='primary'
							onClick={() => props.openDrawer('addOrg', t('createOrganization'))}
						>
							<AddIconSvg />
						</Button>
					) : (
						<></>
					)}
				</div>
			</div>
		</div>
	);
}
