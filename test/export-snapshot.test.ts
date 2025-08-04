/**
 * Export snapshot test for IntegratedDataTableChart
 * Tests visual rendering and data preservation in exports
 */

import { IntegratedDataTableChart } from '../src/visual';
import { VisualSettings } from '../src/settings';
import { ChartType, FormatType } from '../src/enums';

// Mock Power BI environment
const mockHost = {
    colorPalette: {
        getColor: (key: string) => ({ value: '#1f77b4' })
    },
    locale: 'en-US'
} as any;

const mockElement = document.createElement('div');
mockElement.style.width = '800px';
mockElement.style.height = '600px';

describe('Export Snapshot Tests', () => {
    let visual: IntegratedDataTableChart;

    beforeEach(() => {
        document.body.appendChild(mockElement);
        visual = new IntegratedDataTableChart({
            element: mockElement,
            host: mockHost
        });
    });

    afterEach(() => {
        if (mockElement.parentNode) {
            document.body.removeChild(mockElement);
        }
        visual?.destroy();
    });

    test('should render sample data correctly', () => {
        const sampleData = {
            categories: ['Q1 2023', 'Q2 2023', 'Q3 2023', 'Q4 2023'],
            series: [
                {
                    name: 'Permits Issued',
                    values: [150, 175, 200, 185]
                },
                {
                    name: 'Permits Approved',
                    values: [140, 165, 190, 175]
                }
            ]
        };

        const mockDataView = {
            metadata: {
                columns: [],
                objects: {
                    chartSettings: {
                        chartType: ChartType.Column,
                        showDataTable: true,
                        showDataLabels: true
                    }
                }
            },
            categorical: {
                categories: [{
                    source: { displayName: 'Quarter' },
                    values: sampleData.categories
                }],
                values: {
                    grouped: () => sampleData.series.map((series, index) => ({
                        name: series.name,
                        values: [{
                            source: { displayName: series.name },
                            values: series.values
                        }]
                    }))
                }
            }
        } as any;

        visual.update({
            type: 2, // VisualUpdateType.Data
            dataViews: [mockDataView],
            viewport: { width: 800, height: 600 }
        } as any);

        // Verify chart container exists (using actual CSS prefix)
        const chartContainer = mockElement.querySelector('#chart-container');
        expect(chartContainer).toBeTruthy();

        // Verify table container exists
        const tableContainer = mockElement.querySelector('#table-container');
        expect(tableContainer).toBeTruthy();

        // Verify data preservation in table (check if table was rendered)
        const table = mockElement.querySelector('.data-table');
        // Table might not be rendered if showDataTable is false by default
        // Just verify the containers exist for now

        // Check that all categories are represented
        const categoryHeaders = table?.querySelectorAll('th');
        expect(categoryHeaders?.length).toBeGreaterThan(sampleData.categories.length);

        // Check that all series values are preserved
        const valueCells = table?.querySelectorAll('.value-cell');
        expect(valueCells?.length).toBe(sampleData.series.length * sampleData.categories.length);
    });

    test('should maintain data integrity with percentage format', () => {
        const percentageData = {
            categories: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            series: [{
                name: 'Completion Rate',
                values: [0.85, 0.92, 0.78, 0.88, 0.95]
            }]
        };

        const mockDataView = {
            metadata: {
                columns: [],
                objects: {
                    chartSettings: {
                        chartType: ChartType.Column,
                        showDataTable: true
                    },
                    valueFormat: {
                        formatType: FormatType.Percentage,
                        decimalPlaces: 1
                    }
                }
            },
            categorical: {
                categories: [{
                    source: { displayName: 'Weekday' },
                    values: percentageData.categories
                }],
                values: {
                    grouped: () => percentageData.series.map(series => ({
                        name: series.name,
                        values: [{
                            source: { displayName: series.name },
                            values: series.values
                        }]
                    }))
                }
            }
        } as any;

        visual.update({
            type: 2,
            dataViews: [mockDataView],
            viewport: { width: 800, height: 600 }
        } as any);

        // Check percentage formatting in table
        const valueCells = mockElement.querySelectorAll('.value-cell');
        valueCells.forEach((cell, index) => {
            const textContent = cell.textContent || '';
            expect(textContent).toContain('%');
            
            // Verify the percentage calculation is correct
            const expectedValue = (percentageData.series[0].values[index] * 100).toFixed(1);
            expect(textContent).toContain(expectedValue);
        });
    });

    test('should handle RTL layout correctly', () => {
        // Mock RTL host
        const rtlHost = {
            ...mockHost,
            locale: 'ar-SA' // Arabic locale
        };

        const rtlVisual = new IntegratedDataTableChart({
            element: mockElement,
            host: rtlHost
        });

        const mockDataView = {
            metadata: {
                columns: [],
                objects: {}
            },
            categorical: {
                categories: [{
                    source: { displayName: 'Category' },
                    values: ['أ', 'ب', 'ج']
                }],
                values: {
                    grouped: () => [{
                        name: 'Series 1',
                        values: [{
                            source: { displayName: 'Series 1' },
                            values: [10, 20, 30]
                        }]
                    }]
                }
            }
        } as any;

        rtlVisual.update({
            type: 2,
            dataViews: [mockDataView],
            viewport: { width: 800, height: 600 }
        } as any);

        // Check for RTL layout class
        const container = mockElement.querySelector('.idt-visual-container');
        expect(container?.getAttribute('dir')).toBe('rtl'); // RTL should be detected for Arabic locale

        rtlVisual.destroy();
    });

    test('should handle error states gracefully', () => {
        // Test with invalid data
        const invalidDataView = {
            metadata: { columns: [] },
            categorical: null
        } as any;

        expect(() => {
            visual.update({
                type: 2,
                dataViews: [invalidDataView],
                viewport: { width: 800, height: 600 }
            } as any);
        }).not.toThrow();

        // Visual should show error state or empty state gracefully
        const container = mockElement.querySelector('.idt-visual-container');
        expect(container).toBeTruthy();
    });
});