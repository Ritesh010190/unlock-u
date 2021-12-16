import React from 'react';
import {
	HtmlEditor,
	Image,
	Inject,
	IToolbarItems,
	Link,
	NodeSelection,
	QuickToolbar,
	RichTextEditorComponent,
	Toolbar,
	ToolbarSettingsModel,
} from '@syncfusion/ej2-react-richtexteditor';
import { toolbarDefaultSettings, smileys, animals } from './SfEditorEnum';
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations';
import { ButtonPropsModel, DialogComponent } from '@syncfusion/ej2-react-popups';
import { Box } from '@material-ui/core';
import { SampleBase } from './sample-base';

import '../../../../../node_modules/@syncfusion/ej2-base/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-icons/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-buttons/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-splitbuttons/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-inputs/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-lists/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-navigations/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-popups/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-richtexteditor/styles/material.css';

export default class SfEditor extends SampleBase {
	constructor(props) {
		super(props);
		this.selection = new NodeSelection();
		this.dlgButtons = [
			{ buttonModel: { content: 'Insert', isPrimary: true }, click: this.onInsert.bind(this) },
			{ buttonModel: { content: 'Cancel' }, click: this.onCancel },
		];
		this.header = 'Insert Emoticons';
		this.target = this.rteSectionEle;
		this.height = 'auto';
		this.rteSectionEle = null;
		this.rteSectionRef = (element) => {
			this.rteSectionEle = element;
		};
	}
	onCreate() {
		this.customBtn = document.getElementById('custom_tbar');
		this.customBtn.onclick = (e) => {
			e.preventDefault();
			this.rteObj.contentModule.getEditPanel().focus();
			this.dialogObj.element.style.display = '';
			this.range = this.selection.getRange(document);
			this.saveSelection = this.selection.save(this.range, document);
			this.dialogObj.content = this.tabObj.element;
			this.dialogObj.show();
		};
	}
	dialogCreate() {
		this.dialogCtn = this.tabObj.element;
		this.dialogCtn.onclick = (e) => {
			let target = e.target;
			let activeEle = this.dialogObj.element.querySelector('.char_block.e-active');
			if (target.classList.contains('char_block')) {
				target.classList.add('e-active');
				if (activeEle) {
					activeEle.classList.remove('e-active');
				}
			}
		};
	}
	onInsert() {
		let activeEle = this.dialogObj.element.querySelector('.char_block.e-active');
		if (activeEle) {
			if (this.rteObj.formatter.getUndoRedoStack().length === 0) {
				this.rteObj.formatter.saveData();
			}
			this.saveSelection.restore();
			this.rteObj.executeCommand('insertText', activeEle.textContent);
			this.rteObj.formatter.saveData();
			this.rteObj.formatter.enableUndo(this.rteObj);
		}
		this.dialogOverlay();
	}
	dialogOverlay() {
		let activeEle = this.dialogObj.element.querySelector('.char_block.e-active');
		if (activeEle) {
			activeEle.classList.remove('e-active');
		}
		this.dialogObj.hide();
	}
	onOpen() {
		this.tabObj.refresh();
	}
	onCancel() {
		let activeEle = this.element.querySelector('.char_block.e-active');
		if (activeEle) {
			activeEle.classList.remove('e-active');
		}
		this.hide();
	}
	actionCompleteHandler(e) {
		if (e.requestType === 'SourceCode') {
			this.rteObj.getToolbar().querySelector('#custom_tbar').parentElement.classList.add('e-overlay');
		} else if (e.requestType === 'Preview') {
			this.rteObj.getToolbar().querySelector('#custom_tbar').parentElement.classList.remove('e-overlay');
		}
	}
	render() {
		let headerText = [{ text: '&#128578;' }, { text: '&#128053;' }];
		var smileyItems = smileys.map(function (smiley) {
			return (
				<div className='char_block' title={smiley.title} dangerouslySetInnerHTML={{ __html: smiley.content }}></div>
			);
		});
		var animalItems = animals.map(function (animal) {
			return (
				<div className='char_block' title={animal.title} dangerouslySetInnerHTML={{ __html: animal.content }}></div>
			);
		});
		return (
			<div className='control-pane'>
				<div className='control-section e-rte-custom-tbar-section' id='rteCustomTool'>
					<div className='rte-control-section' ref={this.rteSectionRef} id='rteSection'>
						<RichTextEditorComponent
							id='EmotionIconstRTE'
							ref={(scope) => {
								this.rteObj = scope;
							}}
							toolbarSettings={toolbarDefaultSettings}
							actionComplete={this.actionCompleteHandler.bind(this)}
							created={this.onCreate.bind(this)}
						>
							<div style={{ display: 'block;' }}>
								<p style={{ marginRight: '10px' }}>
									The custom command "insert emoticons" is configured as the last item of the toolbar. Click on the
									command and choose the special character you want to include from the popup.
								</p>
							</div>
							<Inject services={[HtmlEditor, Toolbar, Link, Image, QuickToolbar]} />
						</RichTextEditorComponent>
						<DialogComponent
							id='customTbarDlg'
							ref={(scope) => {
								this.dialogObj = scope;
							}}
							buttons={this.dlgButtons}
							overlayClick={this.dialogOverlay.bind(this)}
							header={this.header}
							visible={false}
							showCloseIcon={false}
							width='43%'
							target={'#rteSection'}
							height={this.height}
							open={this.onOpen.bind(this)}
							isModal={true}
						></DialogComponent>
						<div id='tabControl' style={{ display: 'none' }}>
							<TabComponent
								id='defaultTab'
								ref={(tab) => {
									this.tabObj = tab;
								}}
								created={this.dialogCreate.bind(this)}
							>
								<TabItemsDirective>
									<TabItemDirective header={headerText[0]} content='#rteEmoticons-smiley' />
									<TabItemDirective header={headerText[1]} content='#rteEmoticons-animal' />
								</TabItemsDirective>
							</TabComponent>
						</div>
						<div id='rteSpecial_char' style={{ display: 'none' }}>
							<div id='rteEmoticons-smiley'>{smileyItems}</div>

							<div id='rteEmoticons-animal'>{animalItems}</div>
						</div>
					</div>
				</div>
			</div>
		);
	}
}
