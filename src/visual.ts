import powerbi from "powerbi-visuals-api";
import IVisual = powerbi.extensibility.IVisual;
import VisualConstructorOptions = powerbi.extensibility.visual.VisualConstructorOptions;
import VisualUpdateOptions = powerbi.extensibility.visual.VisualUpdateOptions;
import IVisualHost = powerbi.extensibility.visual.IVisualHost;
import EnumerateVisualObjectInstancesOptions = powerbi.EnumerateVisualObjectInstancesOptions;
import VisualObjectInstanceEnumeration = powerbi.VisualObjectInstanceEnumeration;
import DataView = powerbi.DataView;
import VisualObjectInstance = powerbi.VisualObjectInstance;
import Selector = powerbi.data.Selector;

import { VisualSettings, ColorPalette } from "./settings";
import { Chart } from "./chart";
import { DataTable } from "./datatable";
import { parseDataView, formatValue } from "./utils";
import { ChartType, FormatType, Constants } from "./enums";
import { RTLSupport } from "./rtl-support";
import { ErrorHandler } from "./error-handler";

// import "../styles/visual.less"; // Styles are injected programmatically

export class IntegratedDataTableChart implements IVisual {
    private target!: HTMLElement;
    private host!: IVisualHost;
    private settings!: VisualSettings;
    private chart!: Chart;
    private dataTable!: DataTable;
    private chartContainer!: HTMLDivElement;
    private tableContainer!: HTMLDivElement;
    private colorPalette!: ColorPalette;
    private rtlSupport!: RTLSupport;
    private errorHandler!: ErrorHandler;
    private visualGuid!: string;
    
    constructor(options: VisualConstructorOptions) {
        try {
            this.target = options.element;
            this.host = options.host;
            this.visualGuid = Constants.VISUAL_GUID + '-' + Date.now().toString(36);
            
            // Initialize support utilities
            this.colorPalette = new ColorPalette(this.host);
            this.rtlSupport = new RTLSupport(this.host);
            this.errorHandler = new ErrorHandler(this.target);
            
            // Inject scoped styles
            this.injectScopedStyles();
            
            // Create main container structure with scoped CSS classes (secure DOM creation)
            const mainDiv = document.createElement('div');
            mainDiv.className = `${Constants.CSS_PREFIX}-visual-container`;
            mainDiv.id = this.visualGuid;
            
            const chartDiv = document.createElement('div');
            chartDiv.className = `${Constants.CSS_PREFIX}-chart-container`;
            chartDiv.id = 'chart-container';
            
            const tableDiv = document.createElement('div');
            tableDiv.className = `${Constants.CSS_PREFIX}-table-container`;
            tableDiv.id = 'table-container';
            
            mainDiv.appendChild(chartDiv);
            mainDiv.appendChild(tableDiv);
            this.target.appendChild(mainDiv);
            
            const mainContainer = this.target.querySelector(`#${this.visualGuid}`) as HTMLDivElement;
            this.rtlSupport.applyRTLToContainer(mainContainer);
            
            this.chartContainer = this.target.querySelector("#chart-container") as HTMLDivElement;
            this.tableContainer = this.target.querySelector("#table-container") as HTMLDivElement;
            
            // Initialize components
            this.chart = new Chart(this.chartContainer);
            this.dataTable = new DataTable(this.tableContainer);
            
        } catch (error) {
            console.error('Failed to initialize visual:', error);
            // Fallback error display since errorHandler might not be initialized
            const errorDiv = document.createElement('div');
            errorDiv.style.color = 'red';
            errorDiv.style.padding = '20px';
            errorDiv.textContent = `Failed to initialize visual: ${error instanceof Error ? error.message : String(error)}`;
            this.target.appendChild(errorDiv);
        }
        
        // Set default settings
        this.settings = VisualSettings.getDefault();
    }

    public update(options: VisualUpdateOptions) {
        // Parse settings from format pane
        this.settings = VisualSettings.parse(options.dataViews?.[0]) || VisualSettings.getDefault();
        
        if (!options.dataViews?.[0]) {
            this.clear();
            return;
        }

        const dataView = options.dataViews[0];
        const viewport = options.viewport;
        
        try {
            // Parse the data view
            const chartData = parseDataView(dataView, this.settings);
            
            if (!chartData || chartData.categories.length === 0) {
                this.clear();
                return;
            }

            // Calculate layout dimensions
            const tableHeight = this.settings.chartSettings.showDataTable ? 
                this.calculateTableHeight(chartData) : 0;
            const chartHeight = viewport.height - tableHeight - 20; // 20px margin

            // Update chart
            this.chart.update({
                data: chartData,
                settings: this.settings,
                width: viewport.width,
                height: Math.max(chartHeight, 200), // Minimum chart height
                host: this.host
            });

            // Update data table if enabled
            if (this.settings.chartSettings.showDataTable) {
                // Use consistent colors with the chart (matching your image colors)
                const colors = ['#0f4c81', '#ff8c00', '#107c10', '#00bcf2']; // Dark blue, Orange, Green, Light blue
                
                this.dataTable.update({
                    data: chartData,
                    settings: this.settings.tableSettings || {},
                    colors: colors,
                    isRTL: false // TODO: Add RTL detection
                });
                this.tableContainer.style.display = 'block';
            } else {
                this.tableContainer.style.display = 'none';
            }

        } catch (error) {
            console.error('Error updating visual:', error);
            this.errorHandler?.showError('Failed to render chart. Please check your data configuration.', error instanceof Error ? error.message : String(error));
        }
    }

    private calculateTableHeight(chartData: any): number {
        const baseFontSize = this.settings.tableSettings.fontSize || 12;
        const rowHeight = baseFontSize + 8; // Font size + padding
        const headerHeight = rowHeight + 4; // Extra padding for header
        const numRows = chartData.series.length + 1; // +1 for header
        return headerHeight + (rowHeight * numRows) + 20; // +20 for margins
    }

    private clear() {
        this.chart.clear();
        this.dataTable.clear();
    }



    public enumerateObjectInstances(options: EnumerateVisualObjectInstancesOptions): VisualObjectInstanceEnumeration {
        const settings = this.settings || VisualSettings.getDefault();
        const instanceEnumeration: VisualObjectInstance[] = [];

        switch (options.objectName) {
            case "chartSettings":
                instanceEnumeration.push({
                    objectName: "chartSettings",
                    selector: null as any,
                    properties: {
                        chartType: settings.chartSettings.chartType,
                        showDataTable: settings.chartSettings.showDataTable,
                        showDataLabels: settings.chartSettings.showDataLabels
                    }
                });
                
                // Add series visibility toggles for each data series
                if (this.chart && this.chart.getSeriesCount() > 1) {
                    for (let i = 0; i < this.chart.getSeriesCount(); i++) {
                        instanceEnumeration.push({
                            objectName: "seriesVisibility",
                            displayName: `Series ${i + 1} Visibility`,
                            selector: null as any,
                            properties: {
                                [`series${i}`]: settings.chartSettings.seriesVisibility[`series${i}`] ?? true
                            }
                        });
                    }
                }
                break;

            case "labelSettings":
                instanceEnumeration.push({
                    objectName: "labelSettings",
                    selector: null as any,
                    properties: {
                        fontSize: settings.labelSettings.fontSize,
                        fontColor: settings.labelSettings.fontColor
                    }
                });
                break;

            case "tableSettings":
                instanceEnumeration.push({
                    objectName: "tableSettings",
                    selector: null as any,
                    properties: {
                        fontSize: settings.tableSettings.fontSize,
                        headerFill: settings.tableSettings.headerFill,
                        zebraShading: settings.tableSettings.zebraShading
                    }
                });
                break;

            case "valueFormat":
                instanceEnumeration.push({
                    objectName: "valueFormat",
                    selector: null as any,
                    properties: {
                        formatType: settings.valueFormat.formatType,
                        decimalPlaces: settings.valueFormat.decimalPlaces
                    }
                });
                break;

            case "trendlineSettings":
                instanceEnumeration.push({
                    objectName: "trendlineSettings",
                    selector: null as any,
                    properties: {
                        style: settings.trendlineSettings.style,
                        color: settings.trendlineSettings.color
                    }
                });
                break;

            case "colorPalette":
                // Dynamic color palette based on data series
                if (this.chart && this.chart.getSeriesCount() > 0) {
                    for (let i = 0; i < this.chart.getSeriesCount(); i++) {
                        instanceEnumeration.push({
                            objectName: "colorPalette",
                            displayName: `Series ${i + 1}`,
                            selector: {
                                metadata: `series${i}`
                            },
                            properties: {
                                fill: settings.colorPalette.getColor(i)
                            }
                        });
                    }
                }
                break;
        }

        return instanceEnumeration;
    }

    private injectScopedStyles(): void {
        // Check if styles are already injected
        const existingStyles = document.getElementById('idt-scoped-styles');
        if (existingStyles) return;

        const styleSheet = document.createElement('style');
        styleSheet.id = 'idt-scoped-styles';
        styleSheet.textContent = `
            .${Constants.CSS_PREFIX}-visual-container {
                font-family: 'Segoe UI', Arial, sans-serif;
                width: 100%;
                height: 100%;
                overflow: hidden;
                position: relative;
                background-color: #ffffff;
            }

            .${Constants.CSS_PREFIX}-chart-container {
                width: 100%;
                position: relative;
            }

            .${Constants.CSS_PREFIX}-table-container {
                width: 100%;
                margin-top: 10px;
                position: relative;
            }

            .${Constants.CSS_PREFIX}-visual-container .data-table {
                border-collapse: collapse;
                width: 100%;
                font-family: 'Segoe UI', Arial, sans-serif;
                background-color: #ffffff;
            }

            .${Constants.CSS_PREFIX}-visual-container.rtl-layout {
                direction: rtl;
            }

            .${Constants.CSS_PREFIX}-visual-container .trendline {
                stroke-width: ${Constants.LINE_STROKE_WIDTH}px;
                fill: none;
                opacity: ${Constants.TRENDLINE_OPACITY};
            }

            @media (prefers-contrast: high) {
                .${Constants.CSS_PREFIX}-visual-container {
                    background-color: #000000;
                    color: #ffffff;
                }
            }
        `;
        
        document.head.appendChild(styleSheet);
    }

    public showError(message: string, details?: string): void {
        this.errorHandler?.showError(message, details);
    }

    public clearError(): void {
        this.errorHandler?.clearError();
    }

    public destroy(): void {
        // Cleanup if needed
        this.chart?.destroy();
        this.dataTable?.destroy();
        this.errorHandler?.clearError();
        
        // Remove scoped styles if this is the last instance
        const scopedStyles = document.getElementById('idt-scoped-styles');
        if (scopedStyles) {
            scopedStyles.remove();
        }
    }
}
