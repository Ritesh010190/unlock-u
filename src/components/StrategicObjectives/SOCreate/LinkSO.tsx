import React, { Fragment, useEffect, useState } from 'react';
import { Box } from '@material-ui/core';
import { SOObjectiveList } from './SOObjectiveList';

export const LinkSO: React.FC<any> = (props: any) => {
	return (
		<Fragment>
			<SOObjectiveList {...props} />
		</Fragment>
	);
};
