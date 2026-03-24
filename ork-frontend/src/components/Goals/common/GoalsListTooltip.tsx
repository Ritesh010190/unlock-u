import React, { useRef, Fragment, useState, useEffect } from 'react';
import DOMPurify from 'dompurify';
import { NativeTooltip, NativePopper } from '../utils/NativeMui';
import { useClickAway } from '../hooks/useClickAway';
import { useSnackbar } from 'notistack';

export const ListTooltip: React.FC<any> = (props) => {
	const {
		showTasks,
		taskCompleted,
		getTasks,
		objName,
		description,
		alignmentMapDescription = false,
		okr,
		type,
		kr,
		tasks,
	} = props;
	const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);
	const open = Boolean(anchorEl);
	const divRef = useRef<any>(null);
	const divToolRef = useRef<any>(null);
	const [allowTooltip, setAllowTooltip] = useState(false);
	const [openTask, setOpenTask] = useState<any>(false);
	const [scaleValue, setScaleValue] = useState<any>(1);
	const [allTasks, setAllTasks] = React.useState<any>([]);
	const [isTaskUpdated, setIsTaskUpdated] = React.useState<boolean>(false);
	const { enqueueSnackbar } = useSnackbar();

	const getAllTask = () => {
		let data = '';
		if (type === 1) data = `goalId=${okr.goalObjectiveId}&goalTypeId=${type}`;
		else if (type === 2) data = `goalId=${kr.goalKeyId}&goalTypeId=${type}`;
		getTasks(data);
	};

	React.useEffect(() => {
		if (tasks && tasks.length && anchorEl) {
			let allTaskCopy = [...tasks];
			let addKeyList = allTaskCopy.map((item: any) => ({ ...item, history: item.taskName }));
			setAllTasks(addKeyList);
		}
	}, [tasks]);

	React.useEffect(() => {
		if (anchorEl === null) {
			props.resetTasks && props.resetTasks();
			setAllTasks([]);
			setOpenTask(false);
		}
	}, [anchorEl]);

	useEffect(() => {
		if (openTask) getAllTask();
	}, [openTask]);

	const handleClickUser = () => setOpenTask(true);

	useEffect(() => {
		if (!allowTooltip && divRef.current && divRef.current.scrollHeight > divRef.current.offsetHeight) {
			setAllowTooltip(true);
		}
		if (showTasks) {
			const className = 'description-arrow';
			const elem = document.createElement('span');
			elem.className = className;
			elem.innerHTML = 'arrow';
			elem.onclick = function (event: any) {
				handleClickUser();
				setAnchorEl(anchorEl ? null : event.currentTarget);
			};
			if (divToolRef?.current?.childElementCount === 0) {
				divToolRef?.current?.appendChild(elem);
			}
		}
	}, [objName, showTasks]);

	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		if (props.diagramInstance) {
			setScaleValue(scaleValue ? props.diagramInstance.scrollSettings.currentZoom : 1);
		}
	};

	const handleClose = () => {
		if (isTaskUpdated) {
			props.fetchOkr();
			setAnchorEl(null);
			setIsTaskUpdated(false);
		} else {
			setAnchorEl(null);
		}
	};

	const clickAwayRef = useClickAway<HTMLDivElement>(handleClose);
	const scaleStyle = { transform: `scale(${scaleValue})` };

	return (
		<Fragment>
			{alignmentMapDescription ? (
				<Fragment>
					{objName.length > props.characterCount ? (
						<h4 className={`cursorTitle ${props.titleClassName}`} ref={divRef}>
							<NativeTooltip arrow title={objName}>
								<span>{objName.substring(0, props.characterCount)}...</span>
							</NativeTooltip>
							{description && (
								<NativeTooltip title={'Description'} arrow>
									<span className='description-arrow' onClick={handleClick}></span>
								</NativeTooltip>
							)}
						</h4>
					) : (
						<h4 className={props.titleClassName} ref={divRef}>
							{objName}
							{description && (
								<NativeTooltip title={'Description'} arrow>
									<span className='description-arrow' onClick={handleClick}></span>
								</NativeTooltip>
							)}
						</h4>
					)}
					<NativePopper
						className='okr-description-popup alignmentmap-description-popup'
						open={open}
						anchorEl={anchorEl}
						placement='bottom-start'
					>
						<div ref={clickAwayRef} style={scaleStyle}>
							<div className='textarea-expand' dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(description) }}></div>
						</div>
					</NativePopper>
				</Fragment>
			) : (
				<Fragment>
					{allowTooltip ? (
						<h4 className='with-tooltip' ref={divRef}>
							<NativeTooltip title={objName} arrow classes={{ popper: 'tooltip-layout5' }}>
								<span className='obj-tooltip-txt'>{objName}</span>
							</NativeTooltip>
						</h4>
					) : (
						<h4 className='without-tooltip' ref={divRef}>
							{objName}
						</h4>
					)}
				</Fragment>
			)}
		</Fragment>
	);
};
