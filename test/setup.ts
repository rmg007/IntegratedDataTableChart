// Jest setup file for Power BI custom visual testing

import 'jest-environment-jsdom';

// Mock Power BI API
global.powerbi = {
    extensibility: {
        visual: {
            IVisualHost: jest.fn(),
            VisualConstructorOptions: jest.fn(),
            VisualUpdateOptions: jest.fn()
        }
    },
    DataView: jest.fn(),
    DataViewCategorical: jest.fn(),
    EnumerateVisualObjectInstancesOptions: jest.fn(),
    VisualObjectInstanceEnumeration: jest.fn(),
    VisualObjectInstance: jest.fn(),
    VisualUpdateType: {
        Data: 1,
        Resize: 2,
        ViewMode: 4,
        Style: 8,
        ResizeEnd: 16,
        All: 31
    }
} as any;

// Mock D3
jest.mock('d3', () => ({
    select: jest.fn(() => ({
        append: jest.fn().mockReturnThis(),
        attr: jest.fn().mockReturnThis(),
        selectAll: jest.fn().mockReturnThis(),
        remove: jest.fn().mockReturnThis()
    })),
    scaleBand: jest.fn(() => ({
        domain: jest.fn().mockReturnThis(),
        range: jest.fn().mockReturnThis(),
        padding: jest.fn().mockReturnThis(),
        bandwidth: jest.fn(() => 100)
    })),
    scaleLinear: jest.fn(() => ({
        domain: jest.fn().mockReturnThis(),
        range: jest.fn().mockReturnThis()
    })),
    max: jest.fn(() => 100),
    sum: jest.fn(() => 100),
    line: jest.fn(() => jest.fn()),
    curveLinear: jest.fn(),
    axisBottom: jest.fn(),
    axisLeft: jest.fn()
}));

// Set up DOM environment
Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation(query => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
    })),
});

// Console suppression for cleaner test output
const originalConsoleError = console.error;
const originalConsoleWarn = console.warn;

beforeEach(() => {
    console.error = jest.fn();
    console.warn = jest.fn();
});

afterEach(() => {
    console.error = originalConsoleError;
    console.warn = originalConsoleWarn;
});