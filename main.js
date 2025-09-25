"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const obsidian_1 = require("obsidian");
const DEFAULT_SETTINGS = {
    showNotifications: true,
    processEntireDocument: false
};
class UnicodeNormalizerPlugin extends obsidian_1.Plugin {
    constructor() {
        super(...arguments);
        this.settings = DEFAULT_SETTINGS;
    }
    async onload() {
        await this.loadSettings();
        // Add command for normalizing selected text
        this.addCommand({
            id: 'normalize-selected-text',
            name: 'Normalize selected Unicode text',
            editorCallback: (editor) => {
                this.normalizeSelectedText(editor);
            }
        });
        // Add command for normalizing entire document
        this.addCommand({
            id: 'normalize-entire-document',
            name: 'Normalize entire document',
            editorCallback: (editor) => {
                this.normalizeEntireDocument(editor);
            }
        });
        // Add command for normalizing and showing preview
        this.addCommand({
            id: 'preview-normalization',
            name: 'Preview Unicode normalization',
            editorCallback: (editor) => {
                this.previewNormalization(editor);
            }
        });
        // Add settings tab
        this.addSettingTab(new UnicodeNormalizerSettingTab(this.app, this));
    }
    async onunload() {
        // Cleanup code here if needed
    }
    normalizeSelectedText(editor) {
        const selection = editor.getSelection();
        if (!selection) {
            new obsidian_1.Notice('Please select some text first');
            return;
        }
        const normalized = this.convertUnicodeToRegular(selection);
        if (normalized !== selection) {
            editor.replaceSelection(normalized);
            if (this.settings.showNotifications) {
                new obsidian_1.Notice('Unicode text normalized');
            }
        }
        else {
            if (this.settings.showNotifications) {
                new obsidian_1.Notice('No Unicode characters found in selection');
            }
        }
    }
    normalizeEntireDocument(editor) {
        const content = editor.getValue();
        const normalized = this.convertUnicodeToRegular(content);
        if (normalized !== content) {
            editor.setValue(normalized);
            if (this.settings.showNotifications) {
                new obsidian_1.Notice('Document normalized');
            }
        }
        else {
            if (this.settings.showNotifications) {
                new obsidian_1.Notice('No Unicode characters found in document');
            }
        }
    }
    previewNormalization(editor) {
        const selection = editor.getSelection() || editor.getValue();
        const normalized = this.convertUnicodeToRegular(selection);
        new UnicodePreviewModal(this.app, selection, normalized).open();
    }
    convertUnicodeToRegular(text) {
        if (!text)
            return text || '';
        return text.replace(/[\uD835][\uDC00-\uDFFF]/g, (char) => {
            const code = char.codePointAt(0);
            if (!code)
                return char;
            // Mathematical Alphanumeric Symbols block
            // Each style has 26 uppercase + 26 lowercase letters + 10 digits
            // Bold (𝐀-𝐳, 𝟎-𝟗)
            if (code >= 0x1D400 && code <= 0x1D419)
                return String.fromCharCode(code - 0x1D400 + 0x41); // A-Z
            if (code >= 0x1D41A && code <= 0x1D433)
                return String.fromCharCode(code - 0x1D41A + 0x61); // a-z
            if (code >= 0x1D7CE && code <= 0x1D7D7)
                return String.fromCharCode(code - 0x1D7CE + 0x30); // 0-9
            // Italic (𝐴-𝑧)
            if (code >= 0x1D434 && code <= 0x1D44D)
                return String.fromCharCode(code - 0x1D434 + 0x41); // A-Z
            if (code >= 0x1D44E && code <= 0x1D467)
                return String.fromCharCode(code - 0x1D44E + 0x61); // a-z
            // Bold Italic (𝑨-𝒛)
            if (code >= 0x1D468 && code <= 0x1D481)
                return String.fromCharCode(code - 0x1D468 + 0x41); // A-Z
            if (code >= 0x1D482 && code <= 0x1D49B)
                return String.fromCharCode(code - 0x1D482 + 0x61); // a-z
            // Script (𝒜-𝓏)
            if (code >= 0x1D49C && code <= 0x1D4B5)
                return String.fromCharCode(code - 0x1D49C + 0x41); // A-Z
            if (code >= 0x1D4B6 && code <= 0x1D4CF)
                return String.fromCharCode(code - 0x1D4B6 + 0x61); // a-z
            // Bold Script (𝓐-𝔃)
            if (code >= 0x1D4D0 && code <= 0x1D4E9)
                return String.fromCharCode(code - 0x1D4D0 + 0x41); // A-Z
            if (code >= 0x1D4EA && code <= 0x1D503)
                return String.fromCharCode(code - 0x1D4EA + 0x61); // a-z
            // Fraktur (𝔄-𝔷)
            if (code >= 0x1D504 && code <= 0x1D51D)
                return String.fromCharCode(code - 0x1D504 + 0x41); // A-Z
            if (code >= 0x1D51E && code <= 0x1D537)
                return String.fromCharCode(code - 0x1D51E + 0x61); // a-z
            // Double-struck (𝔸-𝕫, 𝟘-𝟡)
            if (code >= 0x1D538 && code <= 0x1D551)
                return String.fromCharCode(code - 0x1D538 + 0x41); // A-Z
            if (code >= 0x1D552 && code <= 0x1D56B)
                return String.fromCharCode(code - 0x1D552 + 0x61); // a-z
            if (code >= 0x1D7D8 && code <= 0x1D7E1)
                return String.fromCharCode(code - 0x1D7D8 + 0x30); // 0-9
            // Bold Fraktur (𝖆-𝖟)
            if (code >= 0x1D56C && code <= 0x1D585)
                return String.fromCharCode(code - 0x1D56C + 0x41); // A-Z
            if (code >= 0x1D586 && code <= 0x1D59F)
                return String.fromCharCode(code - 0x1D586 + 0x61); // a-z
            // Sans-serif (𝖠-𝗓, 𝟢-𝟫)
            if (code >= 0x1D5A0 && code <= 0x1D5B9)
                return String.fromCharCode(code - 0x1D5A0 + 0x41); // A-Z
            if (code >= 0x1D5BA && code <= 0x1D5D3)
                return String.fromCharCode(code - 0x1D5BA + 0x61); // a-z
            if (code >= 0x1D7E2 && code <= 0x1D7EB)
                return String.fromCharCode(code - 0x1D7E2 + 0x30); // 0-9
            // Sans-serif Bold (𝗔-𝘇, 𝟬-𝟵) - This is what the user's example uses
            if (code >= 0x1D5D4 && code <= 0x1D5ED)
                return String.fromCharCode(code - 0x1D5D4 + 0x41); // A-Z
            if (code >= 0x1D5EE && code <= 0x1D607)
                return String.fromCharCode(code - 0x1D5EE + 0x61); // a-z
            if (code >= 0x1D7EC && code <= 0x1D7F5)
                return String.fromCharCode(code - 0x1D7EC + 0x30); // 0-9
            // Sans-serif Italic (𝘈-𝘻)
            if (code >= 0x1D608 && code <= 0x1D621)
                return String.fromCharCode(code - 0x1D608 + 0x41); // A-Z
            if (code >= 0x1D622 && code <= 0x1D63B)
                return String.fromCharCode(code - 0x1D622 + 0x61); // a-z
            // Sans-serif Bold Italic (𝘼-𝙕, 𝙖-𝙯)
            if (code >= 0x1D63C && code <= 0x1D655)
                return String.fromCharCode(code - 0x1D63C + 0x41); // A-Z
            if (code >= 0x1D656 && code <= 0x1D66F)
                return String.fromCharCode(code - 0x1D656 + 0x61); // a-z
            // Monospace (𝙰-𝚉, 𝚊-𝚣, 𝟶-𝟿)
            if (code >= 0x1D670 && code <= 0x1D689)
                return String.fromCharCode(code - 0x1D670 + 0x41); // A-Z
            if (code >= 0x1D68A && code <= 0x1D6A3)
                return String.fromCharCode(code - 0x1D68A + 0x61); // a-z
            if (code >= 0x1D7F6 && code <= 0x1D7FF)
                return String.fromCharCode(code - 0x1D7F6 + 0x30); // 0-9
            // If no match found, return original character
            return char;
        });
    }
    async loadSettings() {
        this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
    }
    async saveSettings() {
        await this.saveData(this.settings);
    }
}
exports.default = UnicodeNormalizerPlugin;
class UnicodePreviewModal extends obsidian_1.Modal {
    constructor(app, originalText, normalizedText) {
        super(app);
        this.originalText = originalText;
        this.normalizedText = normalizedText;
    }
    onOpen() {
        const { contentEl } = this;
        contentEl.createEl("h2", { text: "Unicode Normalization Preview" });
        contentEl.createEl("h3", { text: "Original:" });
        const originalDiv = contentEl.createEl("div", {
            text: this.originalText,
            cls: "unicode-preview-original"
        });
        originalDiv.style.cssText = "padding: 10px; border: 1px solid var(--background-modifier-border); margin-bottom: 10px; font-family: monospace;";
        contentEl.createEl("h3", { text: "Normalized:" });
        const normalizedDiv = contentEl.createEl("div", {
            text: this.normalizedText,
            cls: "unicode-preview-normalized"
        });
        normalizedDiv.style.cssText = "padding: 10px; border: 1px solid var(--background-modifier-border); margin-bottom: 20px; font-family: monospace;";
        const buttonContainer = contentEl.createEl("div");
        buttonContainer.style.cssText = "display: flex; gap: 10px; justify-content: flex-end;";
        const applyButton = buttonContainer.createEl("button", { text: "Apply Changes" });
        applyButton.onclick = () => {
            const activeView = this.app.workspace.getActiveViewOfType(obsidian_1.MarkdownView);
            if (activeView) {
                const editor = activeView.editor;
                const selection = editor.getSelection();
                if (selection) {
                    editor.replaceSelection(this.normalizedText);
                }
                else {
                    editor.setValue(this.normalizedText);
                }
            }
            this.close();
        };
        const cancelButton = buttonContainer.createEl("button", { text: "Cancel" });
        cancelButton.onclick = () => this.close();
    }
    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
class UnicodeNormalizerSettingTab extends obsidian_1.PluginSettingTab {
    constructor(app, plugin) {
        super(app, plugin);
        this.plugin = plugin;
    }
    display() {
        const { containerEl } = this;
        containerEl.empty();
        containerEl.createEl('h2', { text: 'Unicode Text Normalizer Settings' });
        new obsidian_1.Setting(containerEl)
            .setName('Show notifications')
            .setDesc('Display notifications when text is normalized')
            .addToggle(toggle => toggle
            .setValue(this.plugin.settings.showNotifications)
            .onChange(async (value) => {
            this.plugin.settings.showNotifications = value;
            await this.plugin.saveSettings();
        }));
        containerEl.createEl('h3', { text: 'Supported Unicode Styles' });
        const supportedList = containerEl.createEl('ul');
        const styles = [
            'Mathematical Bold (𝐀𝐛𝐜)',
            'Mathematical Italic (𝐴𝑏𝑐)',
            'Mathematical Bold Italic (𝑨𝒃𝒄)',
            'Mathematical Script (𝒜𝒷𝒸)',
            'Mathematical Bold Script (𝓐𝓫𝓬)',
            'Mathematical Fraktur (𝔄𝔟𝔠)',
            'Mathematical Double-struck (𝔸𝕓𝕔)',
            'Mathematical Bold Fraktur (𝖆𝖇𝖈)',
            'Mathematical Sans-serif (𝖠𝖻𝖼)',
            'Mathematical Sans-serif Bold (𝗔𝗯𝗰) ← Your example',
            'Mathematical Sans-serif Italic (𝘈𝘣𝘤)',
            'Mathematical Sans-serif Bold Italic (𝘼𝙗𝙘)',
            'Mathematical Monospace (𝙰𝚋𝚌)'
        ];
        styles.forEach(style => {
            supportedList.createEl('li', { text: style });
        });
    }
}
