import React from 'react';
import ReactDOM from 'react-dom';
import { useFloating, offset, flip, shift, arrow as arrowMiddleware, autoUpdate } from '@floating-ui/react-dom';
import { cn } from './cn';

/**
 * Native replacements for MUI form controls.
 * Styled with Tailwind utility classes scoped under #goals-root.
 */

interface NativeCheckboxProps {
	checked?: boolean;
	indeterminate?: boolean;
	icon?: React.ReactNode;
	checkedIcon?: React.ReactNode;
	indeterminateIcon?: React.ReactNode;
	onChange?: (e: any) => void;
	onClick?: (e: any) => void;
	disabled?: boolean;
	color?: string;
	id?: string;
	name?: string;
	'aria-label'?: string;
	className?: string;
	inputProps?: Record<string, any>;
	edge?: string;
	size?: string;
}

export const NativeCheckbox: React.FC<NativeCheckboxProps> = (props) => {
	const {
		checked = false,
		indeterminate = false,
		icon,
		checkedIcon,
		indeterminateIcon,
		onChange,
		onClick,
		disabled,
		id,
		name,
		className = '',
	} = props;

	const ariaLabel = props['aria-label'] || (props.inputProps && props.inputProps['aria-label']);

	const handleClick = (e: any) => {
		if (disabled) return;
		if (onClick) onClick(e);
		if (onChange) onChange(e);
	};

	const renderIcon = () => {
		if (indeterminate && indeterminateIcon) return indeterminateIcon;
		if (checked && checkedIcon) return checkedIcon;
		if (icon) return icon;
		return null;
	};

	return (
		<span
			className={cn(
				'inline-flex items-center p-[9px] relative',
				checked && 'okr-checked',
				indeterminate && 'okr-indeterminate',
				disabled ? 'opacity-50 pointer-events-none cursor-default' : 'cursor-pointer',
				className
			)}
			role='checkbox'
			aria-checked={indeterminate ? 'mixed' : checked}
			aria-label={ariaLabel}
			id={id}
			onClick={handleClick}
		>
			<input
				type='checkbox'
				checked={checked}
				onChange={() => {}}
				disabled={disabled}
				name={name}
				className='absolute opacity-0 w-full h-full top-0 left-0 m-0 p-0 cursor-[inherit]'
				tabIndex={-1}
			/>
			<span className='inline-flex'>{renderIcon()}</span>
		</span>
	);
};

interface NativeSwitchProps {
	checked?: boolean;
	onChange?: (e: any) => void;
	onClick?: (e: any) => void;
	name?: string;
	disabled?: boolean;
	className?: string;
	inputProps?: Record<string, any>;
}

export const NativeSwitch: React.FC<NativeSwitchProps> = ({
	checked = false,
	onChange,
	onClick,
	name,
	disabled,
	className = '',
}) => {
	const handleChange = (e: any) => {
		if (onChange) onChange(e);
		if (onClick) onClick(e);
	};
	return (
		<span
			className={cn(
				'relative inline-flex w-[58px] h-[38px] overflow-hidden p-3 box-border shrink-0 align-middle',
				className
			)}
		>
			<span
				className={cn(
					'absolute top-0 left-0 p-[9px] transition-[left] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]',
					checked && 'okr-checked'
				)}
				style={checked ? { left: 20 } : undefined}
			>
				<input
					type='checkbox'
					checked={checked}
					onChange={handleChange}
					name={name}
					disabled={disabled}
					className='absolute opacity-0 w-full h-full top-0 left-0 m-0 p-0 cursor-pointer'
				/>
				<span className='w-5 h-5 rounded-full bg-current shadow-[0px_2px_1px_-1px_rgba(0,0,0,0.2),0px_1px_1px_0px_rgba(0,0,0,0.14),0px_1px_3px_0px_rgba(0,0,0,0.12)]' />
			</span>
			<span
				className='absolute inset-0 rounded-[7px] -z-10 transition-[opacity,background-color] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]'
				style={{
					opacity: checked ? 1 : 0.38,
					backgroundColor: checked ? undefined : '#000',
				}}
			/>
		</span>
	);
};

interface NativeSliderProps {
	value?: number;
	min?: number;
	max?: number;
	disabled?: boolean;
	className?: string;
	id?: string;
	'aria-label'?: string;
	valueLabelDisplay?: string;
	marks?: boolean;
	onChange?: (e: any, value: number) => void;
}

export const NativeSlider: React.FC<NativeSliderProps> = (props) => {
	const { value = 0, min = 0, max = 100, disabled, className = '', id } = props;
	const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;
	return (
		<span
			className={cn(
				'relative block w-full',
				disabled && 'opacity-50 pointer-events-none',
				className
			)}
			id={id}
			role='slider'
			aria-valuemin={min}
			aria-valuemax={max}
			aria-valuenow={value}
		>
			<span className='block absolute w-full h-[6px] rounded-[6px] bg-okr-not-started' />
			<span className='block absolute h-[6px] rounded-[6px]' style={{ width: `${pct}%` }} />
			<span
				className={cn(
					'absolute w-[14px] h-[14px] rounded-full bg-white border border-okr-input-field -translate-x-1/2',
					disabled && 'opacity-50'
				)}
				style={{ left: `${pct}%` }}
			/>
		</span>
	);
};

interface NativeFormControlLabelProps {
	control: React.ReactElement;
	label?: React.ReactNode;
	className?: string;
	disabled?: boolean;
	labelPlacement?: 'end' | 'start' | 'top' | 'bottom';
}

export const NativeFormControlLabel: React.FC<NativeFormControlLabelProps> = ({
	control,
	label,
	className = '',
	disabled,
}) => {
	return (
		<label
			className={cn(
				'inline-flex items-center cursor-pointer align-middle',
				disabled && 'opacity-50 pointer-events-none',
				className
			)}
		>
			{control}
			<span className='text-okr-base'>{label}</span>
		</label>
	);
};

interface NativeCollapseProps {
	in?: boolean;
	timeout?: string | number;
	unmountOnExit?: boolean;
	className?: string;
	children?: React.ReactNode;
}

export const NativeCollapse: React.FC<NativeCollapseProps> = ({
	in: isOpen = false,
	className = '',
	children,
	unmountOnExit,
	timeout = 300,
}) => {
	const contentRef = React.useRef<HTMLDivElement>(null);
	const [height, setHeight] = React.useState<string | number>(isOpen ? 'auto' : 0);
	const [mounted, setMounted] = React.useState(isOpen);
	const duration = typeof timeout === 'string' ? 300 : typeof timeout === 'number' ? timeout : 300;

	React.useEffect(() => {
		if (isOpen) {
			setMounted(true);
			requestAnimationFrame(() => {
				if (contentRef.current) {
					setHeight(contentRef.current.scrollHeight);
					setTimeout(() => setHeight('auto'), duration);
				}
			});
		} else {
			if (contentRef.current) {
				setHeight(contentRef.current.scrollHeight);
				requestAnimationFrame(() => {
					setHeight(0);
					if (unmountOnExit) {
						setTimeout(() => setMounted(false), duration);
					}
				});
			}
		}
	}, [isOpen, duration, unmountOnExit]);

	if (unmountOnExit && !mounted && !isOpen) return null;

	return (
		<div
			className={cn(className)}
			style={{
				height,
				overflow: height === 'auto' ? 'visible' : 'hidden',
				transition: `height ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
			}}
		>
			<div ref={contentRef}>
				<div>{children}</div>
			</div>
		</div>
	);
};

interface NativeChipProps {
	label?: React.ReactNode;
	className?: string;
	style?: React.CSSProperties;
	id?: string;
	onDelete?: (e: any) => void;
	deleteIcon?: React.ReactNode;
	avatar?: React.ReactNode;
	icon?: React.ReactNode;
	variant?: 'default' | 'outlined';
	size?: 'small' | 'medium';
	clickable?: boolean;
	onClick?: (e: any) => void;
}

export const NativeChip: React.FC<NativeChipProps> = ({
	label,
	className = '',
	style,
	id,
	onDelete,
	deleteIcon,
	avatar,
	icon,
	size,
	onClick,
}) => {
	return (
		<div
			className={cn(
				'inline-flex items-center h-8 rounded-2xl text-okr-base bg-okr-bg-form',
				size === 'small' && 'h-6 text-okr-h6',
				className
			)}
			style={style}
			id={id}
			onClick={onClick}
		>
			{avatar && <span className='w-6 h-6 mr-[-4px] ml-1'>{avatar}</span>}
			{icon && <span className='ml-1 mr-[-6px]'>{icon}</span>}
			<span className='px-3'>{label}</span>
			{onDelete && (
				<span className='ml-1 mr-1 cursor-pointer' onClick={onDelete}>
					{deleteIcon || (
						<svg viewBox='0 0 24 24' width='18' height='18' fill='currentColor'>
							<path d='M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z' />
						</svg>
					)}
				</span>
			)}
		</div>
	);
};

interface NativePopperProps {
	open: boolean;
	anchorEl?: HTMLElement | null;
	placement?: string;
	className?: string;
	transition?: boolean;
	children: any;
	role?: string;
	disablePortal?: boolean;
}

export const NativePopper: React.FC<NativePopperProps> = ({
	open,
	anchorEl,
	placement = 'bottom',
	className = '',
	transition,
	children,
	role,
}) => {
	const { refs, floatingStyles } = useFloating({
		placement: placement as any,
		middleware: [offset(4), flip(), shift({ padding: 5 })],
		whileElementsMounted: autoUpdate,
	});

	React.useEffect(() => {
		if (anchorEl) refs.setReference(anchorEl);
	}, [anchorEl, refs]);

	if (!open) return null;
	const transitionProps = { in: open };
	const content = transition ? children({ TransitionProps: transitionProps }) : children;
	return ReactDOM.createPortal(
		<div
			ref={refs.setFloating}
			className={cn(className)}
			role={role}
			style={{ ...floatingStyles, zIndex: 1300 }}
		>
			{content}
		</div>,
		document.body
	);
};

interface NativeGrowProps {
	in?: boolean;
	children: React.ReactNode;
	style?: React.CSSProperties;
	timeout?: number | { enter?: number; exit?: number };
	[key: string]: any;
}

export const NativeGrow: React.FC<NativeGrowProps> = ({ children, ...rest }) => {
	return <>{children}</>;
};

interface NativePaperProps {
	className?: string;
	children?: React.ReactNode;
}

export const NativePaper: React.FC<NativePaperProps> = ({ className = '', children }) => {
	return <div className={cn('bg-white rounded shadow-md', className)}>{children}</div>;
};

interface NativeTabsProps {
	value?: any;
	onChange?: (event: any, newValue: any) => void;
	className?: string;
	'aria-label'?: string;
	variant?: 'standard' | 'scrollable' | 'fullWidth';
	scrollButtons?: 'auto' | 'on' | 'off';
	indicatorColor?: string;
	textColor?: string;
	children?: React.ReactNode;
}

export const NativeTabs: React.FC<NativeTabsProps> = (props) => {
	const { value, onChange, className = '', variant, children } = props;
	const ariaLabel = props['aria-label'];
	const indicatorRef = React.useRef<HTMLSpanElement>(null);
	const containerRef = React.useRef<HTMLDivElement>(null);
	const scrollerRef = React.useRef<HTMLDivElement>(null);
	const isScrollable = variant === 'scrollable';

	const updateIndicator = React.useCallback(() => {
		if (!containerRef.current || !indicatorRef.current) return;
		const selected = containerRef.current.querySelector('.Mui-selected') as HTMLElement;
		if (selected) {
			indicatorRef.current.style.width = `${selected.offsetWidth}px`;
			indicatorRef.current.style.left = `${selected.offsetLeft}px`;
		}
	}, []);

	React.useEffect(() => {
		updateIndicator();
	}, [value, updateIndicator]);

	React.useEffect(() => {
		if (!containerRef.current) return;
		const ro = new ResizeObserver(() => updateIndicator());
		ro.observe(containerRef.current);
		return () => ro.disconnect();
	}, [updateIndicator]);

	const handleScroll = (dir: number) => {
		if (scrollerRef.current) {
			scrollerRef.current.scrollBy({ left: dir * 200, behavior: 'smooth' });
		}
	};

	const clonedChildren = React.Children.map(children, (child: any) => {
		if (!child || !child.props) return child;
		const tabValue = child.props.value;
		const isSelected = tabValue === value;
		return React.cloneElement(child, {
			_selected: isSelected,
			_onChange: onChange,
		});
	});

	return (
		<div
			className={cn(
				'relative',
				isScrollable ? 'MuiTabs-scrollable' : 'MuiTabs-fixed',
				className
			)}
			aria-label={ariaLabel}
			ref={containerRef}
		>
			{isScrollable && (
				<button
					className='inline-flex items-center justify-center w-10 cursor-pointer border-0 bg-transparent'
					onClick={() => handleScroll(-1)}
					type='button'
					aria-label='Scroll left'
				>
					<svg viewBox='0 0 24 24' width='24' height='24' fill='currentColor'>
						<path d='M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z' />
					</svg>
				</button>
			)}
			<div
				className={cn(isScrollable ? 'overflow-auto' : 'overflow-hidden')}
				ref={scrollerRef}
				style={{ scrollbarWidth: 'none' }}
			>
				<div className='flex' role='tablist'>
					{clonedChildren}
				</div>
				<span
					className='absolute bottom-0 h-[3px] bg-okr-primary transition-all duration-300'
					ref={indicatorRef}
				/>
			</div>
			{isScrollable && (
				<button
					className='inline-flex items-center justify-center w-10 cursor-pointer border-0 bg-transparent'
					onClick={() => handleScroll(1)}
					type='button'
					aria-label='Scroll right'
				>
					<svg viewBox='0 0 24 24' width='24' height='24' fill='currentColor'>
						<path d='M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z' />
					</svg>
				</button>
			)}
		</div>
	);
};

interface NativeTabProps {
	value?: any;
	label?: React.ReactNode;
	icon?: React.ReactNode;
	disabled?: boolean;
	className?: string;
	id?: string;
	'aria-controls'?: string;
	onClick?: (e: any) => void;
	_selected?: boolean;
	_onChange?: (event: any, value: any) => void;
}

export const NativeTab: React.FC<NativeTabProps> = (props) => {
	const { value, label, icon, disabled, className = '', id, _selected, _onChange, onClick } = props;
	const ariaControls = props['aria-controls'];

	const handleClick = (e: any) => {
		if (disabled) return;
		if (_onChange) _onChange(e, value);
		if (onClick) onClick(e);
	};

	return (
		<button
			className={cn(
				'inline-flex items-center justify-center border-0 bg-transparent px-4 py-2 min-w-0',
				_selected ? 'Mui-selected text-okr-primary font-bold okr-tab-selected cursor-pointer' : 'cursor-pointer',
				disabled && 'opacity-50 pointer-events-none cursor-default',
				className
			)}
			role='tab'
			aria-selected={_selected}
			aria-controls={ariaControls}
			id={id}
			disabled={disabled}
			onClick={handleClick}
			type='button'
		>
			<span className='flex flex-col items-center w-full'>
				{icon}
				{label}
			</span>
		</button>
	);
};

interface NativeTablePaginationProps {
	component?: string;
	className?: string;
	count: number;
	page: number;
	onPageChange: (event: any, newPage: number) => void;
	rowsPerPage: number;
	rowsPerPageOptions?: number[];
}

export const NativeTablePagination: React.FC<NativeTablePaginationProps> = ({
	className = '',
	count,
	page,
	onPageChange,
	rowsPerPage,
}) => {
	const totalPages = Math.ceil(count / rowsPerPage);
	return (
		<div className={cn(className)}>
			<div className='flex items-center justify-end min-h-[52px] px-2'>
				<div className='flex-1' />
				<p className='text-okr-base'>
					{`${page * rowsPerPage + 1}-${Math.min((page + 1) * rowsPerPage, count)} of ${count}`}
				</p>
				<div className='flex items-center ml-5'>
					<button
						className='inline-flex items-center justify-center p-3 cursor-pointer border-0 bg-transparent rounded-full hover:bg-black/5 disabled:opacity-30'
						disabled={page === 0}
						onClick={(e) => onPageChange(e, page - 1)}
						type='button'
						aria-label='Previous page'
					>
						<svg viewBox='0 0 24 24' width='24' height='24' fill='currentColor'>
							<path d='M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z' />
						</svg>
					</button>
					<button
						className='inline-flex items-center justify-center p-3 cursor-pointer border-0 bg-transparent rounded-full hover:bg-black/5 disabled:opacity-30'
						disabled={page >= totalPages - 1}
						onClick={(e) => onPageChange(e, page + 1)}
						type='button'
						aria-label='Next page'
					>
						<svg viewBox='0 0 24 24' width='24' height='24' fill='currentColor'>
							<path d='M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z' />
						</svg>
					</button>
				</div>
			</div>
		</div>
	);
};

interface NativeSkeletonProps {
	variant?: 'text' | 'rect' | 'circle';
	width?: string | number;
	height?: string | number;
	animation?: false | 'pulse' | 'wave';
	className?: string;
	children?: React.ReactNode;
}

export const NativeSkeleton: React.FC<NativeSkeletonProps> = ({
	variant = 'text',
	width,
	height,
	className = '',
	children,
}) => {
	const variantClass = variant === 'circle' ? 'rounded-full' : 'rounded';
	return (
		<span
			className={cn('bg-gray-200 animate-pulse block', variantClass, className)}
			style={{ width, height }}
		>
			{children}
		</span>
	);
};

interface NativeAvatarGroupProps {
	max?: number;
	className?: string;
	children?: React.ReactNode;
}

export const NativeAvatarGroup: React.FC<NativeAvatarGroupProps> = ({ className = '', children }) => {
	return <div className={cn('flex -space-x-2', className)}>{children}</div>;
};

interface NativeTooltipProps {
	title: React.ReactNode;
	arrow?: boolean;
	placement?: string;
	children: React.ReactElement;
	classes?: { popper?: string; tooltip?: string };
	'aria-label'?: string;
	enterDelay?: number;
	leaveDelay?: number;
	open?: boolean;
}

export const NativeTooltip: React.FC<NativeTooltipProps> = ({
	title,
	arrow: showArrow,
	placement = 'bottom',
	children,
	classes,
	enterDelay = 0,
	leaveDelay = 0,
}) => {
	const [show, setShow] = React.useState(false);
	const enterTimer = React.useRef<any>(null);
	const leaveTimer = React.useRef<any>(null);
	const arrowRef = React.useRef<HTMLSpanElement>(null);

	const middleware = [offset(8), flip(), shift({ padding: 5 })];
	if (showArrow) middleware.push(arrowMiddleware({ element: arrowRef }));

	const {
		refs,
		floatingStyles,
		placement: actualPlacement,
		middlewareData,
	} = useFloating({
		placement: placement as any,
		middleware,
		whileElementsMounted: autoUpdate,
	});

	const handleEnter = () => {
		clearTimeout(leaveTimer.current);
		if (enterDelay > 0) {
			enterTimer.current = setTimeout(() => setShow(true), enterDelay);
		} else {
			setShow(true);
		}
	};

	const handleLeave = () => {
		clearTimeout(enterTimer.current);
		if (leaveDelay > 0) {
			leaveTimer.current = setTimeout(() => setShow(false), leaveDelay);
		} else {
			setShow(false);
		}
	};

	React.useEffect(() => {
		return () => {
			clearTimeout(enterTimer.current);
			clearTimeout(leaveTimer.current);
		};
	}, []);

	if (!title && title !== 0) return children;

	const child = React.Children.only(children);
	const triggerProps: any = {
		ref: refs.setReference,
		onMouseEnter: (e: any) => {
			handleEnter();
			if (child.props.onMouseEnter) child.props.onMouseEnter(e);
		},
		onMouseLeave: (e: any) => {
			handleLeave();
			if (child.props.onMouseLeave) child.props.onMouseLeave(e);
		},
	};

	return (
		<>
			{React.cloneElement(child, triggerProps)}
			{show &&
				ReactDOM.createPortal(
					<div
						ref={refs.setFloating}
						className={cn(classes?.popper || '')}
						role='tooltip'
						x-placement={actualPlacement}
						data-has-arrow={showArrow ? 'true' : undefined}
						style={{ ...floatingStyles, zIndex: 99999, pointerEvents: 'none' }}
					>
						<div
							className={cn(
								'bg-okr-dark text-white text-okr-h6 font-bold leading-okr-5 py-1.5 px-2.5 rounded max-w-[166px] shadow-md',
								classes?.tooltip || ''
							)}
						>
							{title}
							{showArrow && (
								<span
									ref={arrowRef}
									data-tooltip-arrow='true'
									style={{
										position: 'absolute',
										width: 8,
										height: 8,
										background: 'inherit',
										transform: 'rotate(45deg)',
										left: middlewareData.arrow?.x != null ? middlewareData.arrow.x : '',
										top: middlewareData.arrow?.y != null ? middlewareData.arrow.y : '',
										...(actualPlacement.startsWith('top') ? { bottom: -4 } : {}),
										...(actualPlacement.startsWith('bottom') ? { top: -4 } : {}),
										...(actualPlacement.startsWith('left') ? { right: -4 } : {}),
										...(actualPlacement.startsWith('right') ? { left: -4 } : {}),
									}}
								/>
							)}
						</div>
					</div>,
					document.body
				)}
		</>
	);
};
