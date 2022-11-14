import React, { useState, useEffect } from 'react';
import { Box, FormLabel, makeStyles } from '@material-ui/core';
import * as ClassicEditor from 'ckeditor5-custom-build';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import { getRandomBackgroundColor, getUserName, getRandomColor } from '../../../config/utils';
const toolbarTaggingSettings = [
	'bold',
	'italic',
	'strikethrough',
	'underline',
	'bulletedList',
	'numberedList',
	'insertTable',
	'link',
	'uploadImage',
];
function MentionCustomization(editor) {
	// The upcast converter will convert view <a class="mention" href="" data-user-id="">
	// elements to the model 'mention' text attribute.
	editor.conversion.for('upcast').elementToAttribute({
		view: {
			name: 'a',
			key: 'data-mention',
			classes: 'mention',
			attributes: {
				href: true,
				'data-user-id': true,
			},
		},
		model: {
			key: 'mention',
			value: (viewItem) => {
				// The mention feature expects that the mention attribute value
				// in the model is a plain object with a set of additional attributes.
				// In order to create a proper object use the toMentionAttribute() helper method:
				const mentionAttribute = editor.plugins.get('Mention').toMentionAttribute(viewItem, {
					// Add any other properties that you need.
					link: viewItem.getAttribute('href'),
					userId: viewItem.getAttribute('data-user-id'),
				});
				return mentionAttribute;
			},
		},
		converterPriority: 'high',
	});

	// Downcast the model 'mention' text attribute to a view <a> element.
	editor.conversion.for('downcast').attributeToElement({
		model: 'mention',
		view: (modelAttributeValue, { writer }) => {
			// Do not convert empty attributes (lack of value means no mention).
			if (!modelAttributeValue) {
				return;
			}

			return writer.createAttributeElement(
				'a',
				{
					class: 'mention',
					'data-mention': modelAttributeValue.id,
					'data-user-id': modelAttributeValue.userId,
				},
				{
					// Make mention attribute to be wrapped by other attribute elements.
					priority: 20,
					// Prevent merging mentions together.
					id: modelAttributeValue.uid,
				}
			);
		},
		converterPriority: 'high',
	});
}

function customItemRenderer(item) {
	const itemElement = document.createElement('span');
	itemElement.classList.add('custom-item');
	itemElement.id = `mention-list-item-id-${item.userId}`;
	itemElement.textContent = '';

	let imageHtml = document.createElement('div');
	imageHtml.classList.add('avatar-default');
	if (item.imagePath) {
		const img = document.createElement('img');
		img.src = item.imagePath;
		imageHtml.appendChild(img);
	} else {
		imageHtml.style.backgroundColor = getRandomBackgroundColor(item.backGroundColorCode);
		imageHtml.style.color = getRandomColor(item.colorCode);
		imageHtml.textContent = getUserName(item);
	}

	itemElement.appendChild(imageHtml);

	const userWrap = document.createElement('div');
	userWrap.classList.add('search-user-info');

	const usernameElement = document.createElement('p');
	usernameElement.textContent = `${item.name} `;

	const usernameDes = document.createElement('span');
	usernameDes.classList.add('email-text');
	usernameDes.textContent = `${item.emailId} `;

	userWrap.appendChild(usernameElement);
	userWrap.appendChild(usernameDes);

	itemElement.appendChild(userWrap);
	return itemElement;
}
/*
1. remove extra toolbar items 
2. flag base tagging
3. pick field label from this.props.
4. write editor on change event to capture data
5. add specific id
*/
export default class CkEditor extends React.Component {
	constructor(props) {
		super(props);
	}
	getFeedItems = async (text) => {
		let resp = await this.props.globalSearchAPIWithTeam(text, 1, 15, 1);
		let entityList = resp.data.entityList;
		if (entityList) {
			entityList = entityList.map((data) => {
				return {
					...data,
					id: '@' + data.firstName + '' + data.lastName,
					userId: data.employeeId + '',
					name: data.firstName + ' ' + data.lastName,
					value: data.firstName + ' ' + data.lastName,
				};
			});
		}
		return entityList;
	};

	render() {
		return (
			<Box>
				<FormLabel>{this.props.placeholder}</FormLabel>
				{
					<CKEditor
						id={this.props.id}
						editor={ClassicEditor}
						onError={(a) => {
							console.trace();
							console.log('Error', a);
						}}
						onChange={(event, editor) => {
							const data = editor.getData();
							//setValue(data);
							this.props.handleEditorChange(data);
						}}
						data={this.props.value}
						config={{
							removePlugins: ['Title', 'ImageUpload', 'MediaEmbed', 'BlockQuote', 'Table', 'TableToolbar', 'Indent'],
							extraPlugins: [MentionCustomization],
							mention: {
								feeds: [
									{
										marker: '@',
										feed: this.getFeedItems,
										itemRenderer: customItemRenderer,
										dropdownLimit: 10,
										minimumCharacters: 3,
									},
								],
							},
						}}
						onBlur={(event, editor) => {
							this.props.handleBlur && this.props.handleBlur();
						}}
					/>
				}
			</Box>
		);
	}
}
