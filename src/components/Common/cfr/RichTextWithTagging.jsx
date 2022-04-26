import { render } from 'react-dom';
import '../../../styles/editor.scss';
import * as React from 'react';
import { Box } from '@material-ui/core';
import {
	RichTextEditorComponent,
	HtmlEditor,
	Inject,
	Toolbar,
	QuickToolbar,
	Image,
	Link,
} from '@syncfusion/ej2-react-richtexteditor';
import { SampleBase } from './sample-base';
import Tribute from 'tributejs';
import { toolbarTaggingSettings, smileys, animals } from '../../Admin/CommonComponent/SfEditor/SfEditorEnum';

export class RichTextWithTagging extends SampleBase {
	onCreate() {
		var tribute = new Tribute({
			values: (text, cb) => {
				this.remoteSearch(text, (users) => cb(users));
			},
			lookup: 'name',
			selectTemplate: function (item) {
				return (
					'<span class="tagged-name" contenteditable="false" id= "user-id-' +
					item.original.key +
					'">@' +
					item.original.value +
					'</span>'
				);
			},
			menuItemTemplate: function (item) {
				return (
					'<div class="avatar-default"><img src="https://unlockokrblobcdndev.azureedge.net/e648628f-f65c-40cc-8a28-c601daf26a89/ProfileImage/18529316-c242-4e7c-9e03-aa7a2ecaf0ca.jpg" /></div><div class="search-user-info">' +
					item.string +
					'<p class="email-text">smrita.gupta@infoprolearning.com</p></div>'
				);
			},
		});
		tribute.attach(this.rteObj.inputElement);
	}

	remoteSearch = async (text, cb) => {
		if (text.length > 3) {
			let resp;
			resp = await this.props.globalSearchAPIWithTeam(text, 1, 15, 0);
			let entityList = resp.data.entityList;
			if (entityList) {
				entityList = entityList.map((data) => {
					return {
						...data,
						key: data.employeeId,
						name: data.firstName + ' ' + data.lastName,
						value: data.firstName + data.lastName,
					};
				});
				cb(entityList);
			} else {
				cb([]);
			}
			console.log(entityList);
		}
	};

	actionBeginEvent(args) {
		if (args.requestType === 'EnterAction') {
			args.cancel = true;
		}
	}

	render() {
		return (
			<Box className='cfr-editior-pane'>
				<Box className='cfr-control-section' id='rteImage'>
					<RichTextEditorComponent
						id='defaultRTE'
						ref={(richtexteditor) => {
							this.rteObj = richtexteditor;
						}}
						toolbarSettings={toolbarTaggingSettings}
						placeholder={'+ ' + this.props.placeholderText}
						created={this.onCreate.bind(this)}
						actionBegin={this.actionBeginEvent.bind(this)}
					>
						<Inject services={[HtmlEditor, Toolbar, Link, Image, QuickToolbar]} />
					</RichTextEditorComponent>
				</Box>
			</Box>
		);
	}
}
