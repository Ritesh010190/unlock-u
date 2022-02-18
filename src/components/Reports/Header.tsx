import { Box } from '@material-ui/core';
import React, { useEffect, useState } from 'react';
import { HeaderTabs } from './HeaderTabs';

export const Header: React.FC<any> = (props) => {
	const { tabSelected } = props;
	const [anchorEl, setAnchorEl] = useState(null);
	const [open, setOpen] = useState<boolean>(false);

	useEffect(() => {
		if (tabSelected) {
			setAnchorEl(null);
			setOpen(false);
		}
	}, [tabSelected]);

	return (
		<Box className='page-subheader'>
			<Box className='page-subheader-inner'>
				<HeaderTabs tabSelected={props.tabSelected} handleTabChange={props.handleTabChange} {...props} />
			</Box>
		</Box>
	);
};
