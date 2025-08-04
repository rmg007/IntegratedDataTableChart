import { IntegratedDataTableChart } from '../src/visual';
import { parseDataView, generateSampleData } from '../src/utils';
import { getDefaultSettings } from '../src/settings';
import { Constants } from '../src/enums';

describe('IntegratedDataTableChart', () => {
    let visual: IntegratedDataTableChart;
    let mockElement: HTMLElement;
    let mockHost: any;

    beforeEach(() => {
        // Create a mock DOM element
        mockElement = document.createElement('div');
        document.body.appendChild(mockElement);

        // Create a mock host
        mockHost = {
            colorPalette: {
                getColor: jest.fn().mockReturnValue({ value: '#1f77b4' })
            },
            locale: 'en-US'
        };

        // Create visual instance
        const options = {
            element: mockElement,
            host: mockHost
        };

        visual = new IntegratedDataTableChart(options as any);
    });

    afterEach(() => {
        if (mockElement.parentNode) {
            mockElement.parentNode.removeChild(mockElement);
        }
    });

    describe('Initialization', () => {
        test('should create visual container with correct CSS classes', () => {
            const container = mockElement.querySelector(`.${Constants.CSS_PREFIX}-visual-container`);
            expect(container).toBeTruthy();
        });

        test('should create chart and table containers', () => {
            const chartContainer = mockElement.querySelector(`.${Constants.CSS_PREFIX}-chart-container`);
            const tableContainer = mockElement.querySelector(`.${Constants.CSS_PREFIX}-table-container`);
            
            expect(chartContainer).toBeTruthy();
            expect(tableContainer).toBeTruthy();
        });

        test('should inject scoped styles', () => {
            const styleElement = document.querySelector(`#${Constants.CSS_PREFIX}-styles`);
            expect(styleElement).toBeTruthy();
        });
    });

    describe('Data Processing', () => {
        test('should generate sample data when no dataView provided', () => {
            const sampleData = generateSampleData();
            
            expect(sampleData).toBeDefined();
            expect(sampleData.categories).toHaveLength(4);
            expect(sampleData.series).toHaveLength(2);
            expect(sampleData.series[0].name).toBe('Permits Issued');
            expect(sampleData.series[1].name).toBe('Permits Approved');
        });

        test('should parse mock dataView correctly', () => {
            const mockDataView = {
                categorical: {
                    categories: [{
                        values: ['Q1', 'Q2', 'Q3', 'Q4']
                    }],
                    values: [{
                        source: { displayName: 'Sales' },
                        values: [100, 150, 120, 180]
                    }]
                }
            };

            const colors = ['#1f77b4', '#ff7f0e'];
            const result = parseDataView(mockDataView as any, colors);

            expect(result.categories).toEqual(['Q1', 'Q2', 'Q3', 'Q4']);
            expect(result.series).toHaveLength(1);
            expect(result.series[0].name).toBe('Sales');
            expect(result.series[0].values).toEqual([100, 150, 120, 180]);
        });
    });

    describe('Settings', () => {
        test('should have correct default settings', () => {
            const defaultSettings = getDefaultSettings();
            
            expect(defaultSettings.chartType).toBe('Column');
            expect(defaultSettings.showDataTable).toBe(true);
            expect(defaultSettings.showDataLabels).toBe(false);
            expect(defaultSettings.labelFontSize).toBe(12);
            expect(defaultSettings.tableFontSize).toBe(10);
        });

        test('should enumerate object instances for format pane', () => {
            const options = { objectName: 'chartSettings' };
            const instances = visual.enumerateObjectInstances(options as any);
            
            expect(instances).toBeDefined();
            expect(Array.isArray(instances)).toBe(true);
        });
    });

    describe('Update Method', () => {
        test('should handle empty update options gracefully', () => {
            const updateOptions = {
                viewport: { width: 800, height: 600 },
                dataViews: []
            };

            expect(() => {
                visual.update(updateOptions as any);
            }).not.toThrow();
        });

        test('should process update with valid viewport', () => {
            const updateOptions = {
                viewport: { width: 800, height: 600 },
                dataViews: []
            };

            visual.update(updateOptions as any);
            
            // Should not throw and should handle sample data
            expect(mockElement.querySelector(`.${Constants.CSS_PREFIX}-visual-container`)).toBeTruthy();
        });
    });

    describe('Constants', () => {
        test('should have correct constant values', () => {
            expect(Constants.VISUAL_GUID).toBe('IntegratedDataTableChart');
            expect(Constants.CSS_PREFIX).toBe('idtc');
            expect(Constants.DEFAULT_CHART_HEIGHT).toBe(250);
            expect(Constants.DEFAULT_TABLE_HEIGHT).toBe(150);
        });
    });
});