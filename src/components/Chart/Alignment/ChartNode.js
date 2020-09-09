import React, { useState, useRef, Fragment } from 'react';
import PropTypes from 'prop-types';
import LineTo from 'react-lineto';
import './ChartNode.scss';

const propTypes = {
	datasource: PropTypes.object,
	NodeTemplate: PropTypes.elementType,
	draggable: PropTypes.bool,
	collapsible: PropTypes.bool,
	multipleSelect: PropTypes.bool,
	changeHierarchy: PropTypes.func,
	onClickNode: PropTypes.func,
};

const defaultProps = {
	draggable: false,
	collapsible: true,
	multipleSelect: false,
};

const ChartNode = ({
	datasource,
	NodeTemplate,
	draggable,
	collapsible,
	multipleSelect,
	changeHierarchy,
	onClickNode,
	childrenCollapsed,
	getChildOrParent,
	className,
	handleToggle,
	alignResult,
	resetFeedback,
	handleDeleteObjective,
	openAddKeyResult,
	handleChange,
	checked,
	updateObjectiveSlider,
	...props
}) => {
	const node = useRef();
	const [isChildrenCollapsed, setIsChildrenCollapsed] = useState(childrenCollapsed);
	const [topEdgeExpanded, setTopEdgeExpanded] = useState(false);
	const [bottomEdgeExpanded, setBottomEdgeExpanded] = useState(false);

	const nodeClass = ['oc-node', isChildrenCollapsed ? 'isChildrenCollapsed' : '', className]
		.filter((item) => item)
		.join(' ');

	const toggleAncestors = (actionNode) => {
		let node = actionNode.parentNode.closest('li');
		if (!node) return;
		const isAncestorsCollapsed = node.firstChild.classList.contains('hidden');
		if (isAncestorsCollapsed) {
			actionNode.classList.remove('isAncestorsCollapsed');
			node.firstChild.classList.remove('hidden');
		} else {
			const isSiblingsCollapsed = Array.from(actionNode.parentNode.children).some((item) =>
				item.classList.contains('hidden')
			);
			if (!isSiblingsCollapsed) {
				toggleSiblings(actionNode);
			}
			actionNode.classList.add(
				...('isAncestorsCollapsed' + (isSiblingsCollapsed ? '' : ' isSiblingsCollapsed')).split(' ')
			);
			node.firstChild.classList.add('hidden');
			if (node.parentNode.closest('li') && !node.parentNode.closest('li').firstChild.classList.contains('hidden')) {
				toggleAncestors(node);
			}
		}
	};

	const topEdgeClickHandler = (e, item) => {
		e.stopPropagation();
		if (!topEdgeExpanded) {
			if (!item.root) {
				item.root = item.goalObjectiveId;
			}
		} else {
			if (item.root === item.goalObjectiveId && item.isCurrent) {
				item.root = 0;
			}
		}
		getChildOrParent(item, 'parent', topEdgeExpanded);
		setTopEdgeExpanded(!topEdgeExpanded);
	};

	const bottomEdgeClickHandler = (e, item) => {
		e.preventDefault();
		e.stopPropagation();

		getChildOrParent(item, 'children', bottomEdgeExpanded);

		setIsChildrenCollapsed(!isChildrenCollapsed);
		setBottomEdgeExpanded(!bottomEdgeExpanded);
	};

	const toggleSiblings = (actionNode) => {
		let node = actionNode.previousSibling;
		const isSiblingsCollapsed = Array.from(actionNode.parentNode.children).some((item) =>
			item.classList.contains('hidden')
		);
		actionNode.classList.toggle('isSiblingsCollapsed', !isSiblingsCollapsed);
		while (node) {
			if (isSiblingsCollapsed) {
				node.classList.remove('hidden');
			} else {
				node.classList.add('hidden');
			}
			node = node.previousSibling;
		}
		node = actionNode.nextSibling;
		while (node) {
			if (isSiblingsCollapsed) {
				node.classList.remove('hidden');
			} else {
				node.classList.add('hidden');
			}
			node = node.nextSibling;
		}
		const isAncestorsCollapsed = actionNode.parentNode.closest('li').firstChild.classList.contains('hidden');
		if (isAncestorsCollapsed) {
			toggleAncestors(actionNode);
		}
	};

	const clickHandler = (e, item) => {
		if (item.type !== 'kr') {
			const actionNode = e.target.closest('li');
			let node = actionNode?.parentNode;
			if (node && actionNode.firstChild.classList) {
				actionNode.firstChild.classList.add('highlight-node');
				while (node.closest('li')) {
					if (node.closest('li').firstChild) {
						if (node.closest('li').firstChild.className.includes('parent-div')) {
							node.closest('li').firstChild.classList.add('highlight-node');
							node.closest('li').firstChild.nextSibling.classList.add('highlight-node');
						} else {
							node.closest('li').firstChild.classList.add('highlight-node');
						}
						node = node.parentNode;
					}
				}
			}
		}
	};

	const removeHandler = () => {
		const element = document.querySelectorAll('.oc-node.highlight-node');

		const element1 = document.querySelectorAll('.parent-div.highlight-node');
		if (element) {
			// element1.classList.remove('highlight-node');
			element.forEach((el) => {
				el.classList.remove('highlight-node');
			});
			element1.forEach((el) => {
				el.classList.remove('highlight-node');
			});
		}
	};

	console.log(checked.objectiveId, datasource.goalObjectiveId);

	return (
		<Fragment>
			<li
				key={'li_' + node.goalObjectiveId}
				className={datasource.type === 'kr' ? 'kr-li oc-hierarchy' : 'oc-hierarchy'}
			>
				{datasource.parent && datasource.parent.length > 0 && (
					<div
						className={'parent-div parent_' + datasource.rootNode}
						style={{
							display: 'flex',
							flexDirection: 'column-reverse',
							position: 'absolute',
							top: -286 * datasource.parent.length + 'px',
						}}
					>
						{datasource.parent.map((node) => (
							<ul key={'main-div' + node.goalObjectiveId}>
								<ChartNode
									datasource={node}
									NodeTemplate={NodeTemplate}
									id={node.employeeId}
									key={node.id}
									className={'parent_1' + node.goalObjectiveId}
									draggable={draggable}
									collapsible={collapsible}
									multipleSelect={multipleSelect}
									changeHierarchy={changeHierarchy}
									onClickNode={onClickNode}
									handleToggle={handleToggle}
									alignResult={alignResult}
									resetFeedback={resetFeedback}
									handleDeleteObjective={handleDeleteObjective}
									openAddKeyResult={openAddKeyResult}
									handleChange={handleChange}
									checked={checked}
									updateObjectiveSlider={updateObjectiveSlider}
									{...props}
								/>
							</ul>
						))}
					</div>
				)}
				<div
					ref={node}
					id={datasource.id}
					className={
						datasource.hideItem
							? `${nodeClass} hidden`
							: datasource.locateMe
							? `locate-me ${nodeClass}`
							: checked.id === datasource.goalObjectiveId
							? `kr-opened ${nodeClass}`
							: `${nodeClass}`
					}
					draggable={draggable ? 'true' : undefined}
					onClick={(e) => clickHandler(e, datasource)}
					onMouseEnter={(e) => clickHandler(e, datasource)}
					onMouseLeave={removeHandler}
				>
					{NodeTemplate && (
						<NodeTemplate
							nodeData={datasource}
							handleToggle={handleToggle}
							alignResult={alignResult}
							resetFeedback={resetFeedback}
							handleDeleteObjective={handleDeleteObjective}
							openAddKeyResult={openAddKeyResult}
							handleChange={handleChange}
							checked={checked}
							updateObjectiveSlider={updateObjectiveSlider}
							{...props}
						/>
					)}
					{collapsible && datasource.isParent && datasource.isCurrent && (
						<i
							className={`oc-edge verticalEdge topEdge oci ${
								topEdgeExpanded === undefined ? '' : topEdgeExpanded ? 'oci-chevron-expand' : 'oci-chevron-up'
							}`}
							onClick={(e) => topEdgeClickHandler(e, datasource)}
						/>
					)}
					{collapsible && datasource.isChild && (
						<i
							className={`${
								checked.id === datasource.goalObjectiveId
									? 'key-result-expand'
									: bottomEdgeExpanded
									? ' oc-edge verticalEdge bottomEdge oci oci-chevron-expand'
									: ' oc-edge verticalEdge bottomEdge oci oci-chevron-down'
							}`}
							onClick={(e) => bottomEdgeClickHandler(e, datasource)}
						/>
					)}
				</div>
				{datasource.children && datasource.children.length > 0 && (
					<ul
						key={'child_ul' + datasource.goalObjectiveId}
						className={(isChildrenCollapsed || datasource.hideItem) && !checked.isOpen ? 'hidden' : ''}
					>
						{datasource.children.map((node) => (
							<ChartNode
								datasource={node}
								NodeTemplate={NodeTemplate}
								id={node.id}
								key={node.goalObjectiveId}
								draggable={draggable}
								collapsible={collapsible}
								multipleSelect={multipleSelect}
								changeHierarchy={changeHierarchy}
								onClickNode={onClickNode}
								childrenCollapsed={childrenCollapsed}
								getChildOrParent={getChildOrParent}
								handleToggle={handleToggle}
								alignResult={alignResult}
								resetFeedback={resetFeedback}
								handleDeleteObjective={handleDeleteObjective}
								openAddKeyResult={openAddKeyResult}
								handleChange={handleChange}
								checked={checked}
								updateObjectiveSlider={updateObjectiveSlider}
								{...props}
							/>
						))}
					</ul>
				)}
			</li>
		</Fragment>
	);
};

ChartNode.propTypes = propTypes;
ChartNode.defaultProps = defaultProps;

export default ChartNode;
