import React, { useState } from 'react';
import OrgHeader from './OrgHeader';
import OrganizationList from './OrganizationList';
import CreateOrganization from './CreateOrganization';
import { useRef } from 'react';
import OrganizationMenu from './OrganizationMenu';

export default function Organizations(props) {
	const [drawerProps, setDrawerProps] = useState({ type: 0, header: '' });
	const [open, setOpen] = useState(false);
	const [anchorEl, setAnchorEl] = useState(null);
	const anchorRef = useRef(null);

	const handleToggle = (event) => {
		event.preventDefault();
		event.stopPropagation();
		setAnchorEl(event.currentTarget);
		setOpen((prev) => !prev);
	};

	const openDrawer = (type, header) => {
		setDrawerProps({ createType: type, header });
	};

	const closeSlider = () => {
		setDrawerProps({ createType: 0, header: '' });
	};

	const handleClose = (event) => {
		setAnchorEl(null);
		if (anchorRef.current && anchorRef.current.contains(event.target)) {
			return;
		}
		setOpen(false);
	};

	return (
		<div className='admin-area'>
			<OrgHeader {...props} drawerProps={drawerProps} openDrawer={openDrawer} />
			<OrganizationList {...props} handleToggle={handleToggle} />
			{open && <OrganizationMenu open={open} handleClose={handleClose} anchorEl={anchorEl} />}
			{drawerProps.createType === 1 && <CreateOrganization {...props} {...drawerProps} closeSlider={closeSlider} />}
		</div>
	);
}
