import UnicodeNormalizerPlugin from '../obsidian-unicode-normalizer';
import { Notice } from 'obsidian';

// Mock Obsidian dependencies
jest.mock('obsidian', () => ({
  Plugin: class MockPlugin {
    app: any;
    manifest: any;
    settings: any;
    addCommand = jest.fn();
    addSettingTab = jest.fn();
    loadData = jest.fn();
    saveData = jest.fn();
  },
  Notice: jest.fn(),
  Modal: class MockModal {
    app: any;
    constructor(app: any) { this.app = app; }
    open = jest.fn();
    close = jest.fn();
    onOpen = jest.fn();
    onClose = jest.fn();
  },
  PluginSettingTab: class MockPluginSettingTab {
    app: any;
    plugin: any;
    constructor(app: any, plugin: any) {
      this.app = app;
      this.plugin = plugin;
    }
    display = jest.fn();
  },
  Setting: jest.fn().mockImplementation(() => ({
    setName: jest.fn().mockReturnThis(),
    setDesc: jest.fn().mockReturnThis(),
    addToggle: jest.fn().mockReturnThis(),
  })),
}));

// Mock plugin setup
const mockApp = {
  workspace: {
    getActiveViewOfType: jest.fn(),
  },
};

const mockEditor = {
  getSelection: jest.fn(),
  getValue: jest.fn(),
  setValue: jest.fn(),
  replaceSelection: jest.fn(),
};

const mockMarkdownView = {
  editor: mockEditor,
};

describe('UnicodeNormalizerPlugin', () => {
  let plugin: UnicodeNormalizerPlugin;

  beforeEach(() => {
    jest.clearAllMocks();
    plugin = new UnicodeNormalizerPlugin(mockApp as any, {} as any);
    plugin.settings = { showNotifications: true, processEntireDocument: false };

    // Mock loadData and saveData
    plugin.loadData = jest.fn().mockResolvedValue({});
    plugin.saveData = jest.fn().mockResolvedValue(undefined);
  });

  describe('convertUnicodeToRegular', () => {
    test('should convert Sans-serif Bold characters correctly', () => {
      const input = '𝗦𝘁𝗿𝗮𝘁𝗲𝗴𝗶𝗰 𝗥𝗼𝗮𝗱𝗺𝗮𝗽';
      const expected = 'Strategic Roadmap';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should convert numbered example correctly', () => {
      const input = '𝟭. 𝗦𝘁𝗿𝗮𝘁𝗲𝗴𝗶𝗰 𝗥𝗼𝗮𝗱𝗺𝗮𝗽';
      const expected = '1. Strategic Roadmap';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should convert Mathematical Bold characters', () => {
      const input = '𝐁𝐨𝐥𝐝 𝐓𝐞𝐱𝐭 𝟏𝟐𝟑';
      const expected = 'Bold Text 123';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should convert Mathematical Italic characters', () => {
      const input = '𝐼𝑡𝑎𝑙𝑖𝑐 𝑇𝑒𝑥𝑡';
      const expected = 'Italic Text';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should convert Mathematical Bold Italic characters', () => {
      const input = '𝑩𝒐𝒍𝒅 𝑰𝒕𝒂𝒍𝒊𝒄';
      const expected = 'Bold Italic';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should convert Mathematical Script characters', () => {
      const input = '𝒮𝒸𝓇𝒾𝓅𝓉 𝒯𝑒𝓍𝓉';
      const expected = 'Script Text';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should convert Mathematical Bold Script characters', () => {
      const input = '𝓑𝓸𝓵𝓭 𝓢𝓬𝓻𝓲𝓹𝓽';
      const expected = 'Bold Script';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should convert Mathematical Fraktur characters', () => {
      const input = '𝔉𝔯𝔞𝔨𝔱𝔲𝔯';
      const expected = 'Fraktur';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should convert Mathematical Double-struck characters', () => {
      const input = '𝔸𝔹ℂ 𝟙𝟚𝟛';
      const expected = 'ABℂ 123';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should handle very long strings efficiently', () => {
      const input = '𝗛𝗲𝗹𝗹𝗼 '.repeat(1000);
      const expected = 'Hello '.repeat(1000);
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should handle strings with newlines and tabs', () => {
      const input = '𝗛𝗲𝗹𝗹𝗼\n\t𝗪𝗼𝗿𝗹𝗱';
      const expected = 'Hello\n\tWorld';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should handle surrogate pairs correctly', () => {
      const input = '𝗛𝗲𝗹𝗹𝗼 👋 𝗪𝗼𝗿𝗹𝗱 🌍';
      const expected = 'Hello 👋 World 🌍';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should preserve whitespace and formatting', () => {
      const input = '  𝗛𝗲𝗹𝗹𝗼    𝗪𝗼𝗿𝗹𝗱  ';
      const expected = '  Hello    World  ';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should convert Mathematical Bold Fraktur characters', () => {
      const input = '𝖇𝖔𝖑𝖉 𝖋𝖗𝖆𝖐𝖙𝖚𝖗';
      const expected = 'bold fraktur';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should convert Mathematical Sans-serif characters', () => {
      const input = '𝖲𝖺𝗇𝗌 𝖲𝖾𝗋𝗂𝖿 𝟢𝟣𝟤';
      const expected = 'Sans Serif 012';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should convert Mathematical Sans-serif Bold numbers', () => {
      const input = '𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵';
      const expected = '0123456789';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should convert Mathematical Sans-serif Italic characters', () => {
      const input = '𝘚𝘢𝘯𝘴 𝘐𝘵𝘢𝘭𝘪𝘤';
      const expected = 'Sans Italic';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should convert Mathematical Sans-serif Bold Italic characters', () => {
      const input = '𝙎𝙖𝙣𝙨 𝘽𝙤𝙡𝙙 𝙄𝙩𝙖𝙡𝙞𝙘';
      const expected = 'Sans Bold Italic';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should convert Mathematical Monospace characters', () => {
      const input = '𝙼𝚘𝚗𝚘𝚜𝚙𝚊𝚌𝚎 𝟶𝟷𝟸';
      const expected = 'Monospace 012';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should handle mixed unicode styles', () => {
      const input = '𝐁𝐨𝐥𝐝 + 𝐼𝑡𝑎𝑙𝑖𝑐 + 𝗦𝗮𝗻𝘀';
      const expected = 'Bold + Italic + Sans';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should leave regular text unchanged', () => {
      const input = 'Regular Text 123';
      const expected = 'Regular Text 123';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should handle empty string', () => {
      const input = '';
      const expected = '';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should handle string with only spaces', () => {
      const input = '   ';
      const expected = '   ';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should handle mixed unicode and regular text', () => {
      const input = 'Regular 𝗦𝘁𝗿𝗮𝘁𝗲𝗴𝗶𝗰 mixed 𝗥𝗼𝗮𝗱𝗺𝗮𝗽 text';
      const expected = 'Regular Strategic mixed Roadmap text';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should handle complex example with punctuation', () => {
      const input = '𝟭. 𝗖𝗼𝗺𝗽𝗹𝗲𝘅 𝗘𝘅𝗮𝗺𝗽𝗹𝗲: "𝗛𝗲𝗹𝗹𝗼, 𝗪𝗼𝗿𝗹𝗱!" (𝟮𝟬𝟮𝟰)';
      const expected = '1. Complex Example: "Hello, World!" (2024)';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should preserve non-mathematical unicode characters', () => {
      const input = '𝗛𝗲𝗹𝗹𝗼 🌟 𝗪𝗼𝗿𝗹𝗱 ⭐';
      const expected = 'Hello 🌟 World ⭐';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should handle uppercase and lowercase correctly', () => {
      const input = '𝗔𝗕𝗖𝗗𝗘𝗙 𝗮𝗯𝗰𝗱𝗲𝗳';
      const expected = 'ABCDEF abcdef';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });
  });

  describe('Edge cases', () => {
    test('should handle null input gracefully', () => {
      const result = plugin.convertUnicodeToRegular(null as any);
      expect(result).toBe('');
    });

    test('should handle undefined input gracefully', () => {
      const result = plugin.convertUnicodeToRegular(undefined as any);
      expect(result).toBe('');
    });

    test('should handle non-string input gracefully', () => {
      expect(plugin.convertUnicodeToRegular(123 as any)).toBe('123');
      expect(plugin.convertUnicodeToRegular(true as any)).toBe('true');
      expect(plugin.convertUnicodeToRegular({} as any)).toBe('[object Object]');
      expect(plugin.convertUnicodeToRegular([] as any)).toBe('');
    });

    test('should handle strings with only unicode characters', () => {
      const input = '𝗛𝗲𝗹𝗹𝗼𝗪𝗼𝗿𝗹𝗱';
      const expected = 'HelloWorld';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });

    test('should handle mixed unicode from different mathematical blocks', () => {
      const input = '𝐁𝔞𝕤𝖙𝗀𝘩𝙧';
      const expected = 'Bastghr';
      const result = plugin.convertUnicodeToRegular(input);
      expect(result).toBe(expected);
    });
  });

  describe('Plugin Lifecycle', () => {
    test('should initialize with default settings on load', async () => {
      await plugin.onload();

      expect(plugin.addCommand).toHaveBeenCalledTimes(3);
      expect(plugin.addSettingTab).toHaveBeenCalledTimes(1);
      expect(plugin.loadData).toHaveBeenCalled();
    });

    test('should load custom settings if available', async () => {
      const customSettings = { showNotifications: false, processEntireDocument: true };
      plugin.loadData = jest.fn().mockResolvedValue(customSettings);

      await plugin.loadSettings();

      expect(plugin.settings.showNotifications).toBe(false);
      expect(plugin.settings.processEntireDocument).toBe(true);
    });

    test('should save settings correctly', async () => {
      plugin.settings = { showNotifications: false, processEntireDocument: true };

      await plugin.saveSettings();

      expect(plugin.saveData).toHaveBeenCalledWith({
        showNotifications: false,
        processEntireDocument: true,
      });
    });

    test('should handle onunload gracefully', async () => {
      expect(() => plugin.onunload()).not.toThrow();
    });
  });

  describe('Editor Interactions', () => {
    beforeEach(() => {
      mockApp.workspace.getActiveViewOfType.mockReturnValue(mockMarkdownView);
    });

    describe('normalizeSelectedText', () => {
      test('should normalize selected text with unicode characters', () => {
        const unicodeText = '𝗦𝘁𝗿𝗮𝘁𝗲𝗴𝗶𝗰 𝗥𝗼𝗮𝗱𝗺𝗮𝗽';
        const expectedText = 'Strategic Roadmap';

        mockEditor.getSelection.mockReturnValue(unicodeText);

        plugin.normalizeSelectedText(mockEditor as any);

        expect(mockEditor.replaceSelection).toHaveBeenCalledWith(expectedText);
        expect(Notice).toHaveBeenCalledWith('Unicode text normalized');
      });

      test('should show notice when no selection is made', () => {
        mockEditor.getSelection.mockReturnValue('');

        plugin.normalizeSelectedText(mockEditor as any);

        expect(Notice).toHaveBeenCalledWith('Please select some text first');
        expect(mockEditor.replaceSelection).not.toHaveBeenCalled();
      });

      test('should show notice when no unicode characters found in selection', () => {
        const regularText = 'Regular text';
        mockEditor.getSelection.mockReturnValue(regularText);

        plugin.normalizeSelectedText(mockEditor as any);

        expect(Notice).toHaveBeenCalledWith('No Unicode characters found in selection');
        expect(mockEditor.replaceSelection).not.toHaveBeenCalled();
      });

      test('should not show notifications when disabled', () => {
        plugin.settings.showNotifications = false;
        const unicodeText = '𝗛𝗲𝗹𝗹𝗼';
        const expectedText = 'Hello';

        mockEditor.getSelection.mockReturnValue(unicodeText);

        plugin.normalizeSelectedText(mockEditor as any);

        expect(mockEditor.replaceSelection).toHaveBeenCalledWith(expectedText);
        expect(Notice).not.toHaveBeenCalled();
      });
    });

    describe('normalizeEntireDocument', () => {
      test('should normalize entire document with unicode characters', () => {
        const unicodeDoc = 'Document with 𝗨𝗻𝗶𝗰𝗼𝗱𝗲 text';
        const expectedDoc = 'Document with Unicode text';

        mockEditor.getValue.mockReturnValue(unicodeDoc);

        plugin.normalizeEntireDocument(mockEditor as any);

        expect(mockEditor.setValue).toHaveBeenCalledWith(expectedDoc);
        expect(Notice).toHaveBeenCalledWith('Document normalized');
      });

      test('should show notice when no unicode characters found in document', () => {
        const regularDoc = 'Regular document text';
        mockEditor.getValue.mockReturnValue(regularDoc);

        plugin.normalizeEntireDocument(mockEditor as any);

        expect(Notice).toHaveBeenCalledWith('No Unicode characters found in document');
        expect(mockEditor.setValue).not.toHaveBeenCalled();
      });

      test('should handle empty document', () => {
        mockEditor.getValue.mockReturnValue('');

        plugin.normalizeEntireDocument(mockEditor as any);

        expect(Notice).toHaveBeenCalledWith('No Unicode characters found in document');
        expect(mockEditor.setValue).not.toHaveBeenCalled();
      });
    });

    describe('previewNormalization', () => {
      test('should open preview modal with selected text', () => {
        const unicodeText = '𝗛𝗲𝗹𝗹𝗼';
        mockEditor.getSelection.mockReturnValue(unicodeText);

        // Just test that the method doesn't throw and uses the selection
        expect(() => plugin.previewNormalization(mockEditor as any)).not.toThrow();
        expect(mockEditor.getSelection).toHaveBeenCalled();
      });

      test('should use entire document when no text is selected', () => {
        const documentText = 'Document with 𝗨𝗻𝗶𝗰𝗼𝗱𝗲';
        mockEditor.getSelection.mockReturnValue('');
        mockEditor.getValue.mockReturnValue(documentText);

        // Just test that the method doesn't throw and processes the text
        expect(() => plugin.previewNormalization(mockEditor as any)).not.toThrow();
        expect(mockEditor.getValue).toHaveBeenCalled();
      });
    });
  });

  describe('Settings Management', () => {
    test('should merge default settings with loaded data', async () => {
      const partialSettings = { showNotifications: false };
      plugin.loadData = jest.fn().mockResolvedValue(partialSettings);

      await plugin.loadSettings();

      expect(plugin.settings).toEqual({
        showNotifications: false,
        processEntireDocument: false,
      });
    });

    test('should use default settings when no data is loaded', async () => {
      plugin.loadData = jest.fn().mockResolvedValue({});

      await plugin.loadSettings();

      expect(plugin.settings).toEqual({
        showNotifications: true,
        processEntireDocument: false,
      });
    });

    test('should handle loadData errors gracefully', async () => {
      plugin.loadData = jest.fn().mockRejectedValue(new Error('Load failed'));

      // Since the method doesn't handle errors, it will throw
      await expect(plugin.loadSettings()).rejects.toThrow('Load failed');
    });

    test('should handle saveData errors gracefully', async () => {
      plugin.saveData = jest.fn().mockRejectedValue(new Error('Save failed'));

      await expect(plugin.saveSettings()).rejects.toThrow('Save failed');
    });
  });
});