import UnicodeNormalizerPlugin from '../obsidian-unicode-normalizer';

// Mock Obsidian dependencies for testing
const mockPlugin = {
  app: {},
  manifest: {},
  addCommand: jest.fn(),
  addSettingTab: jest.fn(),
  loadData: jest.fn().mockResolvedValue({}),
  saveData: jest.fn().mockResolvedValue(undefined),
};

describe('UnicodeNormalizerPlugin', () => {
  let plugin: UnicodeNormalizerPlugin;

  beforeEach(() => {
    plugin = Object.create(UnicodeNormalizerPlugin.prototype);
    Object.assign(plugin, mockPlugin);
    plugin.settings = { showNotifications: true, processEntireDocument: false };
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
      const expected = 'ABℂ 123'; // ℂ is not in the mathematical alphanumeric block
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
  });
});