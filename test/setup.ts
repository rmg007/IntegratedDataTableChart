// Jest setup file for IntegratedDataTableChart tests

import 'jest-environment-jsdom';

// Mock the Power BI API
global.powerbi = {
    extensibility: {
        visual: {
            IVisualHost: {},
            VisualConstructorOptions: {},
            VisualUpdateOptions: {}
        },
        IVisual: {},
        IColorPalette: {}
    },
    DataView: {},
    DataViewCategorical: {},
    EnumerateVisualObjectInstancesOptions: {},
    VisualObjectInstanceEnumeration: {},
    VisualObjectInstance: {},
    data: {
        Selector: {}
    }
} as any;

// Mock D3
global.d3 = {
    select: jest.fn(),
    scaleLinear: jest.fn(),
    scaleBand: jest.fn(),
    axisBottom: jest.fn(),
    axisLeft: jest.fn(),
    line: jest.fn(),
    max: jest.fn(),
    stack: jest.fn(),
    range: jest.fn(),
    curveLinear: 'linear'
} as any;

// Setup DOM environment
Object.defineProperty(window, 'getComputedStyle', {
    value: () => ({
        direction: 'ltr'
    })
});

// Mock console methods for cleaner test output
global.console = {
    ...console,
    log: jest.fn(),
    error: jest.fn(),
    warn: jest.fn()
};