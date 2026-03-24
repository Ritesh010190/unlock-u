import React, { Fragment, useCallback, useState, useRef } from 'react';
import {
	NativeCheckbox as Checkbox,
	NativeSwitch as Switch,
	NativeFormControlLabel as FormControlLabel,
	NativePopper as Popper,
	NativeGrow as Grow,
	NativePaper as Paper,
} from '../utils/NativeMui';
import { CancelIcon } from '../assets/icons/Action';
import { FilterIcon } from '../assets/icons/CommonSvg';
import { BorderCheckboxIcon, CheckedIcon } from '../assets/icons/formElementIcons';
import { useClickAway } from '../hooks/useClickAway';

export const GoalOkrFilter: React.FC<any> = (props) => {
	const { t } = props;
	const [openFilter, setOpenFilter] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [viewName, setviewName] = useState('okrView');

	const handleToggleFilter = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpenFilter((prev) => !prev);
	};

	const handleClose = (event: any) => {
		setAnchorEl(null);
		setOpenFilter(false);
	};

	const onClickAway = useCallback((e: MouseEvent | TouchEvent) => handleClose(e), []);
	const clickAwayRef = useClickAway<HTMLDivElement>(onClickAway);

	return (
		<Fragment>
			<button
				type='button'
				onClick={handleToggleFilter}
				className='btn-circle-white'
				color='primary'
				id='okr-filter-btn'
			>
				<FilterIcon />
			</button>
			<div >
				<ul>
					{props.filterCondition &&
						props.filterCondition.type &&
						props.filterCondition.type
							.filter((item: any) => item.checked)
							.map((item: any) => (
								<li key={`typeC${item.id}`} className='py-[0.3em] pr-[0.75em] pl-[0.875em] bg-white w-auto rounded-[40px] overflow-hidden ml-2 flex items-center'>
									<span>{item.objectiveName}</span>
									<button
										type='button'
										className='cancel-btn'
										onClick={(e) => props.uncheckFilterCondition('type', item)}
									>
										<CancelIcon />
									</button>
								</li>
							))}
					{props.filterCondition &&
						props.filterCondition.score &&
						props.filterCondition.score
							.filter((item: any) => item.checked)
							.map((item: any) => (
								<li key={`progressC${item.id}`} className='py-[0.3em] pr-[0.75em] pl-[0.875em] bg-white w-auto rounded-[40px] overflow-hidden ml-2 flex items-center'>
									<span>{item.statusName}</span>
									<button
										type='button'
										className='cancel-btn'
										onClick={(e) => props.uncheckFilterCondition('score', item)}
									>
										<CancelIcon />
									</button>
								</li>
							))}

					{((props.filterCondition &&
						props.filterCondition.score &&
						props.filterCondition.score.filter((item: any) => item.checked).length > 0) ||
						(props.filterCondition &&
							props.filterCondition.type &&
							props.filterCondition.type.filter((item: any) => item.checked).length > 0)) && (
						<li className='px-[1em] flex items-center'>
							<button type='button' onClick={() => props.clearAllFilter()}>
								{t('clearAll')}
							</button>
						</li>
					)}
				</ul>
			</div>
			<Popper
				className='w-[208px] mt-2 z-[9] alignmentmap-filter-list'
				open={openFilter}
				anchorEl={anchorEl}
				transition
				placement='bottom-start'
			>
				{({ TransitionProps }: any) => (
					<Grow {...TransitionProps}>
						<Paper>
							<div ref={clickAwayRef}>
								{props.filterCondition.type && props.filterCondition.type.length > 0 && (
									<div className='okr-type-filter'>
										<p>{t('byTypeLabel')}:</p>
										<ul>
											{props.okrMasterData.okrTypes.map((item: any) => (
												<li key={`typeChk${item.id}`} className='px-[1.125em] border-b border-okr-input-field/20 hover:bg-okr-hover'>
													<FormControlLabel
														control={
															<Checkbox
																icon={<BorderCheckboxIcon />}
																checkedIcon={<CheckedIcon />}
																id={`type${item.id}`}
																checked={item.checked ? true : false}
																color='primary'
																onClick={(e) => props.filterList(e, 'type', item)}
															/>
														}
														label={item.statusName}
													/>
												</li>
											))}
										</ul>
									</div>
								)}
								<div className='okr-progress-filter'>
									<p>{t('byProgressLabel')}:</p>
									<ul>
										{props.filterCondition.score.map((item: any) => (
											<li key={`progressChk${item.id}`} className={`${item.code} px-[1.125em] border-b border-okr-input-field/20 hover:bg-okr-hover`}>
												<FormControlLabel
													control={
														<Checkbox
															icon={<BorderCheckboxIcon />}
															checkedIcon={<CheckedIcon />}
															id={`score${item.id}`}
															checked={item.checked}
															color='primary'
															onClick={(e) => props.filterList(e, 'score', item)}
														/>
													}
													label={item.statusName}
												/>
												<span className='color-circle' style={{ backgroundColor: `#${item.color}` }}></span>
											</li>
										))}
									</ul>
									{/* {Show this option only for okr view} */}
									{viewName && viewName === 'okrView' && (
										<div className='private-public-filter'>
											<ul>
												<li>
													<p>{t('viewPrivateOkrs')}</p>
													<Switch name='checkedB' checked={true} onChange={(e) => props.filterList(e, 'score', {})} />
												</li>
											</ul>
										</div>
									)}
								</div>
							</div>
						</Paper>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
};
