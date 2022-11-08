import React from 'react';
import ReactDOM from 'react-dom';
import d3 from 'd3';
// import { wrapText, helpers, covertImageToBase64 } from '../utils';
import wrapText from '../utils/wrapText';
import { getCursorForNode, getTextForTitle } from '../utils/helpers';
import covertImageToBase64 from '../utils/covertImageToBase64';
import renderLines from './renderLines';
import exportOrgChartImage from './exportOrgChartImage';
import exportOrgChartPdf from './exportOrgChartPdf';
import onClick from './onClick';
import { iconLink, profileLink } from './components/iconLink';
import supervisorIcon from './components/supervisorIcon';
import profileIcon from '../../assets/profileIcon.svg';
import teamIcon from '../../assets/teamIcon.svg';
import userIcon from '../../assets/userIcon.svg';
import plusIcon from '../../assets/plusIcon.svg';
import { ChatTile } from '../ChatTile';
import { id } from 'date-fns/locale';

const CHART_NODE_CLASS = 'org-chart-node';
const PERSON_LINK_CLASS = 'org-chart-person-link';
const PERSON_NAME_CLASS = 'org-chart-person-name';
const PERSON_TITLE_CLASS = 'org-chart-person-title';
const PERSON_HIGHLIGHT = 'org-chart-person-highlight';
const PERSON_REPORTS_CLASS = 'org-chart-person-reports';

export default function render(config) {
	const {
		svgroot,
		svg,
		tree,
		animationDuration,
		nodeWidth,
		nodeHeight,
		nodePaddingX,
		nodePaddingY,
		nodeBorderRadius,
		backgroundColor,
		nameColor,
		titleColor,
		reportsColor,
		borderColor,
		avatarWidth,
		lineDepthY,
		treeData,
		sourceNode,
		onPersonLinkClick,
		loadImage,
		downloadImageId,
		downloadPdfId,
		elemWidth,
		margin,
		onConfigChange,
		handleViewOrganization,
		isOrgChart,
	} = config;

	// Compute the new tree layout.
	const nodes = tree.nodes(treeData).reverse();
	const links = tree.links(nodes);
	config.links = links;
	config.nodes = nodes;

	// Normalize for fixed-depth.
	nodes.forEach(function (d) {
		d.y = d.depth * lineDepthY;
	});

	// Update the nodes
	const node = svg.selectAll('g.' + CHART_NODE_CLASS).data(
		nodes.filter((d) => d.id),
		(d) => d.id
	);

	const parentNode = sourceNode || treeData;

	svg.selectAll('#supervisorIcon').remove();

	supervisorIcon({
		svg: svg,
		config,
		treeData,
		x: 70,
		y: -24,
	});

	// Enter any new nodes at the parent's previous position.
	const nodeEnter = node
		.enter()
		.insert('g')
		.attr('class', CHART_NODE_CLASS)
		.attr('transform', `translate(${parentNode.x0}, ${parentNode.y0})`);
	// .on('click', onClick(config));

	// Person Card Shadow
	nodeEnter
		.append('rect')
		.attr('width', nodeWidth)
		.attr('height', nodeHeight)
		.attr('fill', backgroundColor)
		.attr('stroke', borderColor)
		.attr('stroke-width', '2')
		.attr('rx', nodeBorderRadius)
		.attr('ry', nodeBorderRadius)
		.attr('fill-opacity', 0.05)
		.attr('stroke-opacity', 1);
	//.attr('filter', 'url(#boxShadow)');

	// Person Card Container
	nodeEnter
		.append('rect')
		.attr('class', (d) => (d.isHighlight ? `${PERSON_HIGHLIGHT} box` : 'box'))
		.attr('width', nodeWidth)
		.attr('height', nodeHeight)
		.attr('id', (d) => d.id)
		.attr('fill', backgroundColor)
		.attr('stroke', borderColor)
		.attr('rx', nodeBorderRadius)
		.attr('ry', nodeBorderRadius)
		.style('cursor', getCursorForNode);

	// console.log('node ==> ', node, tree, nodes);

	nodeEnter.append('g').attr('id', (d) => (d.id ? `my-custom-chart_${d.id}` : 'my-custom-class'));

	const namePos = {
		x: nodeWidth / 2,
		y: nodePaddingY * 1.8 + avatarWidth,
	};

	const avatarPos = {
		x: nodeWidth / 2 - avatarWidth / 2,
		y: nodePaddingY / 2,
	};

	nodes.forEach(function (d) {
		document.getElementById(`my-custom-chart_${d.id}`) &&
			ReactDOM.render(
				<ChatTile
					nodeWidth={nodeWidth}
					nodeHeight={nodeHeight}
					record={d}
					handleViewOrganization={handleViewOrganization}
					isOrgChart={isOrgChart}
				/>,
				document.getElementById(`my-custom-chart_${d.id}`)
			);
	});

	// nodeEnter.append();

	// Person's Name
	// nodeEnter
	// 	.append('text')
	// 	.attr('class', PERSON_NAME_CLASS + ' unedited')
	// 	.attr('x', namePos.x)
	// 	.attr('y', namePos.y)
	// 	.attr('dy', '.2em')
	// 	.style('cursor', 'pointer')
	// 	.style('fill', nameColor)
	// 	.style('font-size', 14)
	// 	.text((d) => d.person.name);
	// // .on('click', onParentClick(config))
	/*
	// Person's Name
	nodeEnter
		.append('text')
		.attr('class', PERSON_NAME_CLASS + ' unedited')
		.attr('x', nodeWidth / 2)
		.attr('y', avatarPos.y + 20)
		.attr('dy', '.2em')
		.style('cursor', 'pointer')
		.style('fill', nameColor)
		.style('font-size', 14)
		.style('font-weight', 700)
		.text((d) => d.teamName);
	// .on('click', onParentClick(config))

	// Person's Title
	nodeEnter
		.append('text')
		.attr('class', PERSON_TITLE_CLASS + ' unedited')
		.attr('x', nodeWidth / 2)
		.attr('y', namePos.y)
		.attr('dy', '0.1em')
		.style('font-size', 14)
		.style('cursor', 'pointer')
		.style('fill', titleColor)
		.text((d) => d.teamHeadName);

	nodeEnter
		.append('image')
		.attr('width', 18)
		.attr('height', 18)
		.attr('x', nodeWidth / 2 - 65)
		.attr('y', namePos.y - 10)
		.attr('stroke', borderColor)
		.attr('href', profileIcon)
		.attr('src', profileIcon);

	nodeEnter
		.append('text')
		.attr('class', PERSON_TITLE_CLASS + ' unedited')
		.attr('x', 60)
		.attr('y', namePos.y + 30)
		.attr('dy', '0.1em')
		.style('font-size', 14)
		.style('cursor', 'pointer')
		.style('fill', titleColor)
		.text((d) => (d.childTeamsCount ? `${d.childTeamsCount} Teams` : `No Teams`));

	nodeEnter
		.append('image')
		.attr('width', 18)
		.attr('height', 18)
		.attr('x', 20)
		.attr('y', namePos.y + 15)
		.attr('stroke', borderColor)
		.attr('href', teamIcon)
		.attr('src', teamIcon);

	nodeEnter
		.append('text')
		.attr('class', PERSON_TITLE_CLASS + ' unedited')
		.attr('x', nodeWidth - 40)
		.attr('y', namePos.y + 30)
		.attr('dy', '0.1em')
		.style('font-size', 14)
		.style('cursor', 'pointer')
		.style('fill', titleColor)
		.text((d) => (d.employeeCount ? `${d.employeeCount} Members` : `No Members`));

	nodeEnter
		.append('image')
		.attr('width', 18)
		.attr('height', 18)
		.attr('x', nodeWidth - 90)
		.attr('y', namePos.y + 15)
		.attr('stroke', borderColor)
		.attr('href', userIcon)
		.attr('src', userIcon);

	// Person's Reports
	// nodeEnter
	// 	.append('text')
	// 	.attr('class', PERSON_REPORTS_CLASS)
	// 	.attr('x', nodeWidth / 2 - 5)
	// 	.attr('y', namePos.y + nodePaddingY + heightForTitle)
	// 	.attr('dy', '.9em')
	// 	.style('font-size', 14)
	// 	.style('font-weight', 400)
	// 	.style('cursor', 'pointer')
	// 	.style('fill', reportsColor)
	// 	.text(getTextForTitle)
	// 	.on('click', onClick(config));

	// Person's Avatar
	// nodeEnter
	// 	.append('image')
	// 	.attr('id', (d) => `image-${d.id}`)
	// 	// .attr('width', avatarWidth)
	// 	// .attr('height', avatarWidth)
	// 	// .attr('x', avatarPos.x)
	// 	// .attr('y', avatarPos.y)
	// 	.style('background-color', 'blue')
	// 	.attr('width', 30)
	// 	.attr('height', 30)
	// 	.attr('x', nodeWidth / 2 - 15)
	// 	.attr('y', namePos.y + nodePaddingY + heightForTitle)
	// 	.attr('stroke', borderColor)
	// 	.attr('s', (d) => {
	// 		const ss =
	// 			d.hasChild && d.expandCollapseImage
	// 				? d.expandCollapseImage
	// 				: loadImage(d).then((res) => {
	// 						covertImageToBase64(res, function (dataUrl) {
	// 							d3.select(`#image-${d.id}`).attr('src', dataUrl);
	// 							d.expandCollapseImage = dataUrl;
	// 						});
	// 						// d.hasImage = true;
	// 						return d.expandCollapseImage;
	// 				  });
	// 	})
	// 	.attr('src', (d) => d.expandCollapseImage)
	// 	.style('cursor', 'pointer')
	// 	.attr('href', (d) => d.expandCollapseImage)
	// 	.on('click', onClick(config));
	// // .attr('clip-path', 'url(#avatarClip)');
*/
	const heightForTitle = 10; // getHeightForText(d.person.title)
	nodeEnter
		.append('image')
		.attr('width', 18)
		.attr('height', 18)
		.attr('id', (d) => 'expandImg_' + d.id)
		.attr('x', nodeWidth / 2 - 9)
		.attr('y', namePos.y + nodePaddingY - heightForTitle)
		.attr('stroke', borderColor)
		.attr('href', plusIcon)
		.attr('src', plusIcon)
		.style('cursor', 'pointer')
		.style('display', (d) => (d?.hasChild ? '' : 'none'))
		.on('click', onClick(config));

	// Person's Link
	// const nodeLink = nodeEnter
	// 	.append('a')
	// 	.attr('id', (d) => `expand_collapse_${d.id}`)
	// 	.attr('class', PERSON_LINK_CLASS)
	// 	.attr('display', (d) => (d?.hasChild ? '' : 'none'))
	// 	.on('click', onClick(config));

	// iconLink({
	// 	svg: nodeLink,
	// 	x: nodeWidth / 2 - 5,
	// 	y: namePos.y + nodePaddingY + heightForTitle,
	// 	// x: nodeWidth - 20,
	// 	// y: 8,
	// });

	// Transition nodes to their new position.
	const nodeUpdate = node
		.transition()
		.duration(animationDuration)
		.attr('transform', (d) => `translate(${d.x},${d.y})`);

	nodeUpdate.select('rect.box').attr('fill', backgroundColor).attr('stroke', borderColor);

	// Transition exiting nodes to the parent's new position.
	const nodeExit = node
		.exit()
		.transition()
		.duration(animationDuration)
		.attr('transform', (d) => `translate(${parentNode.x},${parentNode.y})`)
		.remove();

	// Update the links
	const link = svg.selectAll('path.link').data(links, (d) => d.target.id);

	// Wrap the title texts
	const wrapWidth = 124;
	svg.selectAll('text.unedited.' + PERSON_NAME_CLASS).call(wrapText, wrapWidth);
	svg.selectAll('text.unedited.' + PERSON_TITLE_CLASS).call(wrapText, wrapWidth);

	// Render lines connecting nodes
	renderLines(config);

	// Stash the old positions for transition.
	nodes.forEach(function (d) {
		d.x0 = d.x;
		d.y0 = d.y;
	});

	let nodeLeftX = -70;
	let nodeRightX = 70;
	let nodeY = 200;
	nodes.map((d) => {
		nodeLeftX = d.x < nodeLeftX ? d.x : nodeLeftX;
		nodeRightX = d.x > nodeRightX ? d.x : nodeRightX;
		nodeY = d.y > nodeY ? d.y : nodeY;
	});

	config.nodeRightX = nodeRightX;
	config.nodeY = nodeY;
	config.nodeLeftX = nodeLeftX * -1;

	d3.select(downloadImageId).on('click', function () {
		exportOrgChartImage(config);
	});

	d3.select(downloadPdfId).on('click', function () {
		exportOrgChartPdf(config);
	});
	onConfigChange(config);
}
// module.exports = render;
