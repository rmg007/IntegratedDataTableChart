import { IntegratedDataTableChart } from '../src/visual';
import { VisualSettings, ChartSettings } from '../src/settings';
import { parseDataView, validateChartData } from '../src/utils';
import powerbi from 'powerbi-visuals-api';

// Mock Power BI API
jest.mock('powerbi-visuals-api');

describe('IntegratedDataTableChart', () => {
    let visual: IntegratedDataTableChart;
    let mockHost: jest.Mocked<powerbi.extensibility.visual.IVisualHost>;
    let mockElement: HTMLElement;

    beforeEach(() => {
        // Create mock DOM element
        mockElement = document.createElement('div');
        document.body.appendChild(mockElement);

        // Create mock host
        mockHost = {
            createSelectionManager: jest.fn(),
            colorPalette: {
                getColor: jest.fn().mockReturnValue({ value: '#5B9BD5' })
            },
            locale: 'en-US',
            allowInteractions: true
        } as any;

        // Initialize visual
        const options: powerbi.extensibility.visual.VisualConstructorOptions = {
            element: mockElement,
            host: mockHost
        };

        visual = new IntegratedDataTableChart(options);
    });

    afterEach(() => {
        if (mockElement.parentNode) {
            mockElement.parentNode.removeChild(mockElement);
        }
        visual.destroy();
    });

    describe('Visual Initialization', () => {
        test('should create visual container structure', () => {
            expect(mockElement.querySelector('.visual-container')).toBeTruthy();
            expect(mockElement.querySelector('.chart-container')).toBeTruthy();
            expect(mockElement.querySelector('.table-container')).toBeTruthy();
        });

        test('should initialize with default settings', () => {
            const defaultSettings = VisualSettings.getDefault();
            expect(defaultSettings.chartSettings.chartType).toBe('column');
            expect(defaultSettings.chartSettings.showDataTable).toBe(true);
            expect(defaultSettings.chartSettings.showDataLabels).toBe(true);
        });
    });

    describe('Data Processing', () => {
        test('should handle empty data view', () => {
            const updateOptions: powerbi.extensibility.visual.VisualUpdateOptions = {
                dataViews: [],
                viewport: { width: 800, height: 600 },
                type: powerbi.VisualUpdateType.Data
            };

            expect(() => visual.update(updateOptions)).not.toThrow();
        });

        test('should parse categorical data view correctly', () => {
            const mockDataView: powerbi.DataView = {
                categorical: {
                    categories: [{
                        source: { displayName: 'Category' },
                        values: ['Q1', 'Q2', 'Q3', 'Q4']
                    }],
                    values: {
                        grouped: () => [{
                            name: 'Series 1',
                            values: [{
                                source: { displayName: 'Values' },
                                values: [100, 200, 150, 300]
                            }]
                        }]
                    }
                } as any
            } as powerbi.DataView;

            const settings = VisualSettings.getDefault();
            const chartData = parseDataView(mockDataView, settings);

            expect(chartData).toBeTruthy();
            expect(chartData!.categories).toEqual(['Q1', 'Q2', 'Q3', 'Q4']);
            expect(chartData!.series).toHaveLength(1);
            expect(chartData!.series[0].values).toEqual([100, 200, 150, 300]);
        });

        test('should validate chart data correctly', () => {
            const validData = {
                categories: ['A', 'B', 'C'],
                series: [
                    { name: 'Series 1', values: [1, 2, 3] },
                    { name: 'Series 2', values: [4, 5, 6] }
                ]
            };

            const invalidData = {
                categories: ['A', 'B', 'C'],
                series: [
                    { name: 'Series 1', values: [1, 2] }, // Wrong length
                    { name: 'Series 2', values: [4, 5, 6] }
                ]
            };

            expect(validateChartData(validData)).toBe(true);
            expect(validateChartData(invalidData)).toBe(false);
        });
    });

    describe('Settings Management', () => {
        test('should enumerate chart settings correctly', () => {
            const enumOptions: powerbi.EnumerateVisualObjectInstancesOptions = {
                objectName: 'chartSettings'
            };

            const instances = visual.enumerateObjectInstances(enumOptions) as powerbi.VisualObjectInstance[];
            expect(instances).toHaveLength(1);
            expect(instances[0].objectName).toBe('chartSettings');
            expect(instances[0].properties).toHaveProperty('chartType');
            expect(instances[0].properties).toHaveProperty('showDataTable');
            expect(instances[0].properties).toHaveProperty('showDataLabels');
        });

        test('should parse settings from data view', () => {
            const mockDataView: powerbi.DataView = {
                metadata: {
                    columns: [],
                    objects: {
                        chartSettings: {
                            chartType: 'stackedColumn',
                            showDataTable: false,
                            showDataLabels: true
                        },
                        labelSettings: {
                            fontSize: 14,
                            fontColor: { solid: { color: '#FF0000' } }
                        }
                    }
                }
            } as powerbi.DataView;

            const settings = VisualSettings.parse(mockDataView);
            expect(settings.chartSettings.chartType).toBe('stackedColumn');
            expect(settings.chartSettings.showDataTable).toBe(false);
            expect(settings.labelSettings.fontSize).toBe(14);
            expect(settings.labelSettings.fontColor).toBe('#FF0000');
        });
    });

    describe('Chart Rendering', () => {
        test('should update visual with sample data', () => {
            const sampleDataView: powerbi.DataView = {
                categorical: {
                    categories: [{
                        source: { displayName: 'Year' },
                        values: ['2023', '2024', '2025']
                    }],
                    values: {
                        grouped: () => [{
                            name: 'Permits',
                            values: [{
                                source: { displayName: 'Count' },
                                values: [2492, 2586, 2311]
                            }]
                        }]
                    }
                } as any
            } as powerbi.DataView;

            const updateOptions: powerbi.extensibility.visual.VisualUpdateOptions = {
                dataViews: [sampleDataView],
                viewport: { width: 800, height: 600 },
                type: powerbi.VisualUpdateType.Data
            };

            expect(() => visual.update(updateOptions)).not.toThrow();
            
            // Check that SVG is created
            const svg = mockElement.querySelector('svg');
            expect(svg).toBeTruthy();
            
            // Check that table is created when enabled
            const table = mockElement.querySelector('.data-table');
            expect(table).toBeTruthy();
        });

        test('should hide table when showDataTable is false', () => {
            const sampleDataView: powerbi.DataView = {
                metadata: {
                    columns: [],
                    objects: {
                        chartSettings: {
                            showDataTable: false
                        }
                    }
                },
                categorical: {
                    categories: [{
                        source: { displayName: 'Category' },
                        values: ['A', 'B']
                    }],
                    values: {
                        grouped: () => [{
                            name: 'Series',
                            values: [{
                                source: { displayName: 'Values' },
                                values: [10, 20]
                            }]
                        }]
                    }
                } as any
            } as powerbi.DataView;

            const updateOptions: powerbi.extensibility.visual.VisualUpdateOptions = {
                dataViews: [sampleDataView],
                viewport: { width: 800, height: 600 },
                type: powerbi.VisualUpdateType.Data
            };

            visual.update(updateOptions);
            
            const tableContainer = mockElement.querySelector('.table-container') as HTMLElement;
            expect(tableContainer.style.display).toBe('none');
        });
    });

    describe('Export Testing', () => {
        test('should maintain pixel-perfect alignment for export', () => {
            const exportDataView: powerbi.DataView = {
                categorical: {
                    categories: [{
                        source: { displayName: 'Quarter' },
                        values: ['Q1', 'Q2', 'Q3', 'Q4']
                    }],
                    values: {
                        grouped: () => [
                            {
                                name: '2023',
                                values: [{
                                    source: { displayName: 'Permits' },
                                    values: [659, 617, 521, 695]
                                }]
                            },
                            {
                                name: '2024',
                                values: [{
                                    source: { displayName: 'Permits' },
                                    values: [688, 583, 575, 740]
                                }]
                            }
                        ]
                    }
                } as any
            } as powerbi.DataView;

            const updateOptions: powerbi.extensibility.visual.VisualUpdateOptions = {
                dataViews: [exportDataView],
                viewport: { width: 1000, height: 700 },
                type: powerbi.VisualUpdateType.Data
            };

            visual.update(updateOptions);

            // Verify chart and table exist
            const chartSvg = mockElement.querySelector('svg.chart-svg');
            const dataTable = mockElement.querySelector('.data-table');
            
            expect(chartSvg).toBeTruthy();
            expect(dataTable).toBeTruthy();

            // Check table has correct number of columns (categories + 1 for series names)
            const headerCells = dataTable!.querySelectorAll('thead th');
            expect(headerCells).toHaveLength(5); // 1 + 4 categories

            // Check table has correct number of rows (series + 1 for header)
            const rows = dataTable!.querySelectorAll('tr');
            expect(rows).toHaveLength(3); // 1 header + 2 series

            // Validate data values in table match expected sample data
            const valueCell_2023_Q1 = dataTable!.querySelector('[data-category="Q1"][data-series="2023"]');
            expect(valueCell_2023_Q1?.textContent).toBe('659');

            const valueCell_2024_Q4 = dataTable!.querySelector('[data-category="Q4"][data-series="2024"]');
            expect(valueCell_2024_Q4?.textContent).toBe('740');
        });

        test('should handle percentage format correctly', () => {
            const percentDataView: powerbi.DataView = {
                metadata: {
                    columns: [],
                    objects: {
                        valueFormat: {
                            formatType: 'percent',
                            decimalPlaces: 1
                        }
                    }
                },
                categorical: {
                    categories: [{
                        source: { displayName: 'Day' },
                        values: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
                    }],
                    values: {
                        grouped: () => [{
                            name: 'Distribution',
                            values: [{
                                source: { displayName: 'Percentage' },
                                values: [0.19, 0.23, 0.22, 0.21, 0.15]
                            }]
                        }]
                    }
                } as any
            } as powerbi.DataView;

            const updateOptions: powerbi.extensibility.visual.VisualUpdateOptions = {
                dataViews: [percentDataView],
                viewport: { width: 800, height: 600 },
                type: powerbi.VisualUpdateType.Data
            };

            visual.update(updateOptions);

            const dataTable = mockElement.querySelector('.data-table');
            expect(dataTable).toBeTruthy();

            // Check percentage formatting
            const mondayCell = dataTable!.querySelector('[data-category="Mon"]');
            expect(mondayCell?.textContent).toBe('19.0%');
        });
    });

    describe('Accessibility', () => {
        test('should include proper ARIA labels', () => {
            const updateOptions: powerbi.extensibility.visual.VisualUpdateOptions = {
                dataViews: [{
                    metadata: { columns: [] },
                    categorical: {
                        categories: [{
                            source: { displayName: 'Category' },
                            values: ['A', 'B']
                        }],
                        values: {
                            grouped: () => [{
                                name: 'Series',
                                values: [{
                                    source: { displayName: 'Values' },
                                    values: [10, 20]
                                }]
                            }]
                        }
                    } as any
                }],
                viewport: { width: 800, height: 600 },
                type: powerbi.VisualUpdateType.Data
            };

            visual.update(updateOptions);

            const svg = mockElement.querySelector('svg');
            const table = mockElement.querySelector('.data-table');

            expect(svg?.getAttribute('aria-label')).toBe('Integrated Data Table Chart');
            expect(table?.getAttribute('role')).toBe('table');
            expect(table?.getAttribute('aria-label')).toBe('Chart data table');
        });
    });
});

describe('Capabilities Validation', () => {
    test('should define correct data roles', () => {
        const capabilities = require('../capabilities.json');
        
        expect(capabilities.dataRoles).toHaveLength(3);
        
        const categoryRole = capabilities.dataRoles.find((role: any) => role.name === 'category');
        expect(categoryRole.kind).toBe('Grouping');
        expect(categoryRole.displayName).toBe('Category (Axis)');

        const seriesRole = capabilities.dataRoles.find((role: any) => role.name === 'series');
        expect(seriesRole.kind).toBe('Grouping');
        expect(seriesRole.displayName).toBe('Series (Legend)');

        const valuesRole = capabilities.dataRoles.find((role: any) => role.name === 'values');
        expect(valuesRole.kind).toBe('Measure');
        expect(valuesRole.displayName).toBe('Values');
    });

    test('should define formatting objects correctly', () => {
        const capabilities = require('../capabilities.json');
        
        expect(capabilities.objects).toHaveProperty('chartSettings');
        expect(capabilities.objects).toHaveProperty('labelSettings');
        expect(capabilities.objects).toHaveProperty('tableSettings');
        expect(capabilities.objects).toHaveProperty('valueFormat');
        expect(capabilities.objects).toHaveProperty('colorPalette');
        expect(capabilities.objects).toHaveProperty('trendlineSettings');

        // Check chart type enumeration
        const chartTypeProperty = capabilities.objects.chartSettings.properties.chartType;
        expect(chartTypeProperty.type.enumeration).toHaveLength(4);
        
        const chartTypes = chartTypeProperty.type.enumeration.map((item: any) => item.value);
        expect(chartTypes).toEqual(['column', 'stackedColumn', 'line', 'combo']);
    });
});
