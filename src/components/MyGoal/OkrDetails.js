import React, { useState, Fragment } from 'react';
import { List, ListItem, Button, Typography, Collapse, ListItemText } from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import { useTranslation } from 'react-i18next';

export default function OkrDetails(props) {
	const [checked, setChecked] = useState(false);
	const { t } = useTranslation();

	const handleChange = (e) => {
		//e.stopPropagation();
		setChecked((prev) => !prev);
	};

	return (
		<Fragment>
			<div className='okr-objective'>
				<Typography variant='body2' component='span'>
					{props.type === 2 ? '' : ''}
				</Typography>
				<Typography>{props.okr.okrObjective}</Typography>
			</div>
			<div className='okr-keys'>
				<Fragment>
					<Button
						variant='contained'
						className={checked ? 'btn3 btn-collapsed' : 'btn3'}
						onClick={(e) => handleChange(e)}
					>
						{`${props.okr.okrDetailsList && props.okr.okrDetailsList.length} ${t('keyResults')}`} <RightArrowIcon />
					</Button>
					<Collapse in={checked}>
						<List>
							{props.okr.okrDetailsList &&
								props.okr.okrDetailsList.map((item) => (
									<ListItem key={`krDesc${item.keyId}`}>
										<ListItemText primary={item.keyDesc} />
									</ListItem>
								))}
						</List>
					</Collapse>
				</Fragment>
			</div>
		</Fragment>
	);
}
