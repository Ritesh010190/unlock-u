import React, { useRef, Fragment, useState, useEffect } from 'react';
import {
	Box,
	Checkbox,
	ClickAwayListener,
	List,
	ListItem,
	Popper,
	TextField,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { BorderCheckboxIcon, CheckedIcon } from '../Admin/svg/formElementIcons';

export const ListTooltip: React.FC<any> = (props) => {
	const { objName, description, alignmentMapDescription = false, currentUser } = props;

	const [anchorEl, setAnchorEl] = React.useState(null);
	const open = Boolean(anchorEl);
	const divRef = useRef<any>(null);
	const divToolRef = useRef<any>(null);
	const [allowTooltip, setAllowTooltip] = useState(false);
	const [scaleValue, setScaleValue] = useState<any>(1);
	useEffect(() => {
		if (!allowTooltip && divRef.current.scrollHeight > divRef.current.offsetHeight) {
			setAllowTooltip(true);
		} else {
			if (description) {
				const className = 'description-arrow';
				const elem = document.createElement('span');
				elem.className = className;
				elem.innerHTML = 'arrow';
				elem.onclick = function (event: any) {
					setAnchorEl(anchorEl ? null : event.currentTarget);
				};
				if (divToolRef?.current?.childElementCount === 0) {
					divToolRef?.current?.appendChild(elem);
				}
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [description, objName]);

	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		if (props.diagramInstance) {
			setScaleValue(scaleValue ? props.diagramInstance.scrollSettings.currentZoom : 1);
		}
	};
	const handleClose = () => {
		setAnchorEl(null);
	};
	const scaleStyle = {
		transform: `scale(${scaleValue})`,
	};
	return (
		<Fragment>
			{alignmentMapDescription ? (
				<Fragment>
					{objName.length > props.characterCount ? (
						<Typography variant='h4' className={`cursorTitle ${props.titleClassName}`} ref={divRef}>
							<Tooltip arrow title={objName}>
								<span>{objName.substring(0, props.characterCount)}...</span>
							</Tooltip>
							{description && (
								<Tooltip title={'Description'} arrow className={'descriptiontool'}>
									<span className='description-arrow' onClick={handleClick}></span>
								</Tooltip>
							)}
						</Typography>
					) : (
						<Typography variant='h4' className={props.titleClassName} ref={divRef}>
							{objName}
							{description && (
								<Tooltip title={'Description'} arrow>
									<span className='description-arrow' onClick={handleClick}></span>
								</Tooltip>
							)}
						</Typography>
					)}
					<Popper
						className='okr-description-popup alignmentmap-description-popup'
						open={open}
						anchorEl={anchorEl}
						placement='bottom-start'
						modifiers={{
							preventOverflow: {
								enabled: false,
								boundariesElement: window,
							},
							applyStyle: {
								enabled: true,
								gpuAcceleration: false,
							},
						}}
						style={scaleStyle}
					>
						<ClickAwayListener onClickAway={handleClose}>
							<Box className='textarea-expand' dangerouslySetInnerHTML={{ __html: description }}></Box>
						</ClickAwayListener>
					</Popper>
				</Fragment>
			) : (
				<Fragment>
					{allowTooltip ? (
						<Fragment>
							<Tooltip title={objName} arrow>
								<Typography variant='h4' className='withTooltip' ref={divRef}>
									{objName}
								</Typography>
							</Tooltip>
							{description && (
								<Fragment>
									<Tooltip title={'Tasks'} arrow>
										<span onClick={handleClick} className='description-arrow description-arrow-tooltip'>
											arrow
										</span>
									</Tooltip>
									<Popper className='okr-description-popup' open={open} anchorEl={anchorEl} placement='bottom-start'>
										<ClickAwayListener onClickAway={handleClose}>
											{/* <Box className='textarea-expand' dangerouslySetInnerHTML={{ __html: description }}></Box> */}
											<List className='task-lists tasks-expand'>
												<ListItem className='completed-task'>
													<Box className='task-box'>
														<Checkbox
															className='task-checkbox'
															icon={<BorderCheckboxIcon />}
															checkedIcon={<CheckedIcon />}
															aria-label='Task Checkbox'
															checked
														/>
														<TextField value={`Add a description to this List, and see it appear above the tasks`} />
													</Box>
												</ListItem>
												<ListItem className='completed-task'>
													<Box className='task-box'>
														<Checkbox
															className='task-checkbox'
															icon={<BorderCheckboxIcon />}
															checkedIcon={<CheckedIcon />}
															aria-label='Task Checkbox'
															checked
														/>
														<TextField value={`Try Dark Mode`} />
													</Box>
												</ListItem>
												<ListItem>
													<Box className='task-box'>
														<Checkbox
															className='task-checkbox'
															icon={<BorderCheckboxIcon />}
															checkedIcon={<CheckedIcon />}
															aria-label='Task Checkbox'
														/>
														<TextField
															value={`Quickly jump to a Space/Folder/List or View by hitting 'k' and typing the first few letters`}
														/>
													</Box>
												</ListItem>
												<ListItem>
													<Box className='task-box'>
														<Checkbox
															className='task-checkbox'
															icon={<BorderCheckboxIcon />}
															checkedIcon={<CheckedIcon />}
															aria-label='Task Checkbox'
														/>
														<TextField value={`Create a reminder, then look at it in your inbox`} />
													</Box>
												</ListItem>
												<ListItem className='completed-task'>
													<Box className='task-box'>
														<Checkbox
															className='task-checkbox'
															icon={<BorderCheckboxIcon />}
															checkedIcon={<CheckedIcon />}
															aria-label='Task Checkbox'
															checked
														/>
														<TextField value={`Check to see if you have any notifications`} />
													</Box>
												</ListItem>
											</List>
										</ClickAwayListener>
									</Popper>
								</Fragment>
							)}
						</Fragment>
					) : (
						<Fragment>
							<Typography variant='h4' className='withoutTooltip' ref={divRef}>
								<Fragment>
									{objName}
									{description && (
										<Tooltip title={'Tasks'} arrow>
											<span ref={divToolRef} className='des-without-tooltip'></span>
										</Tooltip>
									)}
								</Fragment>
							</Typography>
							{description && (
								<Popper className='okr-description-popup' open={open} anchorEl={anchorEl} placement='bottom-start'>
									<ClickAwayListener onClickAway={handleClose}>
										{/* <Box className='textarea-expand' dangerouslySetInnerHTML={{ __html: description }}></Box> */}
										<List className='task-lists tasks-expand'>
											<ListItem className='completed-task'>
												<Box className='task-box'>
													<Checkbox
														className='task-checkbox'
														icon={<BorderCheckboxIcon />}
														checkedIcon={<CheckedIcon />}
														aria-label='Task Checkbox'
														checked
													/>
													<TextField value={`Add a description to this List, and see it appear above the tasks`} />
												</Box>
											</ListItem>
											<ListItem className='completed-task'>
												<Box className='task-box'>
													<Checkbox
														className='task-checkbox'
														icon={<BorderCheckboxIcon />}
														checkedIcon={<CheckedIcon />}
														aria-label='Task Checkbox'
														checked
													/>
													<TextField value={`Try Dark Mode`} />
												</Box>
											</ListItem>
											<ListItem>
												<Box className='task-box'>
													<Checkbox
														className='task-checkbox'
														icon={<BorderCheckboxIcon />}
														checkedIcon={<CheckedIcon />}
														aria-label='Task Checkbox'
													/>
													<TextField
														value={`Quickly jump to a Space/Folder/List or View by hitting 'k' and typing the first few letters`}
													/>
												</Box>
											</ListItem>
											<ListItem>
												<Box className='task-box'>
													<Checkbox
														className='task-checkbox'
														icon={<BorderCheckboxIcon />}
														checkedIcon={<CheckedIcon />}
														aria-label='Task Checkbox'
													/>
													<TextField value={`Create a reminder, then look at it in your inbox`} />
												</Box>
											</ListItem>
											<ListItem className='completed-task'>
												<Box className='task-box'>
													<Checkbox
														className='task-checkbox'
														icon={<BorderCheckboxIcon />}
														checkedIcon={<CheckedIcon />}
														aria-label='Task Checkbox'
														checked
													/>
													<TextField value={`Check to see if you have any notifications`} />
												</Box>
											</ListItem>
										</List>
									</ClickAwayListener>
								</Popper>
							)}
						</Fragment>
					)}
				</Fragment>
			)}
		</Fragment>
	);
};
