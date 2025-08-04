import powerbi from "powerbi-visuals-api";
import IVisual = powerbi.extensibility.IVisual;
import VisualConstructorOptions = powerbi.extensibility.visual.VisualConstructorOptions;
import VisualUpdateOptions = powerbi.extensibility.visual.VisualUpdateOptions;
import IVisualHost = powerbi.extensibility.visual.IVisualHost;
import EnumerateVisualObjectInstancesOptions = powerbi.EnumerateVisualObjectInstancesOptions;
import VisualObjectInstanceEnumeration = powerbi.VisualObjectInstanceEnumeration;
import DataView = powerbi.DataView;
import VisualObjectInstance = powerbi.VisualObjectInstance;

import { VisualSettings, ColorPalette, parseSettings, getDefaultSettings } from "./settings";
import { Chart } from "./chart";
import { DataTable } from "./datatable";
import { parseDataView, formatValue, generateSampleData } from "./utils";
import { ChartType, FormatType, Constants } from "./enums";
import { RTLSupport } from "./rtl-support";
import { ErrorHandler } from "./error-handler";

// Create a null selector for object instances
const nullSelector: powerbi.data.Selector = {} as powerbi.data.Selector;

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
            
            // Set default settings
            this.settings = getDefaultSettings();
            
        } catch (error) {
            console.error('Failed to initialize visual:', error);
            // Fallback error display since errorHandler might not be initialized
            const errorDiv = document.createElement('div');
            errorDiv.style.color = 'red';
            errorDiv.style.padding = '20px';
            errorDiv.textContent = `Failed to initialize visual: ${error instanceof Error ? error.message : String(error)}`;
            this.target.appendChild(errorDiv);
        }
    }
    
    public update(options: VisualUpdateOptions): void {
        try {
            this.errorHandler.clearError();
            
            // Enhanced settings parsing with validation
            this.settings = options.dataViews?.[0] ? 
                parseSettings(options.dataViews[0]) : 
                getDefaultSettings();
            
            // Parse data view using utilities
            const dataView = options.dataViews?.[0];
            if (!dataView) {
                const sampleData = generateSampleData();
                this.renderWithData(sampleData, options.viewport);
                console.log("IntegratedDataTableChart Preview Loaded");
                console.log("Sample Data:", sampleData);
                return;
            }
            
            const chartData = parseDataView(dataView, this.colorPalette.getDefaultColors());
            this.renderWithData(chartData, options.viewport);
            
        } catch (error) {
            this.errorHandler.showProcessingError(error as Error);
            ErrorHandler.logError("Update", error as Error);
        }
    }

    private renderWithData(chartData: any, viewport: any): void {
        // Calculate viewport dimensions 
        const chartHeight = Math.max(Constants.DEFAULT_CHART_HEIGHT, viewport.height * 0.6);
        const tableHeight = this.settings.showDataTable ? 
            Math.max(Constants.DEFAULT_TABLE_HEIGHT, viewport.height * 0.4) : 0;
        
        // Update chart with enhanced options
        this.chart.render({
            data: chartData,
            settings: this.settings,
            width: viewport.width,
            height: chartHeight,
            rtlSupport: this.rtlSupport
        });
        
        // Update data table with new alignment system
        if (this.settings.showDataTable) {
            this.dataTable.render({
                data: chartData,
                settings: this.settings,
                width: viewport.width,
                height: tableHeight,
                rtlSupport: this.rtlSupport
            });
        }
    }

    private clear(): void {
        this.chart.destroy();
        this.dataTable.destroy();
    }

    public enumerateObjectInstances(options: EnumerateVisualObjectInstancesOptions): VisualObjectInstanceEnumeration {
        const settings = this.settings || getDefaultSettings();
        const objectInstances: VisualObjectInstance[] = [];

        switch (options.objectName) {
            case "chartSettings":
                objectInstances.push({
                    objectName: "chartSettings",
                    selector: nullSelector,
                    properties: {
                        chartType: settings.chartType,
                        trendlineStyle: settings.trendlineStyle
                    }
                });
                break;

            case "dataLabels":
                objectInstances.push({
                    objectName: "dataLabels",
                    selector: nullSelector,
                    properties: {
                        show: settings.showDataLabels,
                        fontSize: settings.labelFontSize
                    }
                });
                break;

            case "dataTable":
                objectInstances.push({
                    objectName: "dataTable",
                    selector: nullSelector,
                    properties: {
                        show: settings.showDataTable,
                        fontSize: settings.tableFontSize,
                        headerFill: settings.headerFill,
                        zebraShade: settings.zebraShade
                    }
                });
                break;

            case "formatting":
                objectInstances.push({
                    objectName: "formatting",
                    selector: nullSelector,
                    properties: {
                        valueFormat: settings.valueFormat
                    }
                });
                break;
        }

        return objectInstances;
    }

    private injectScopedStyles(): void {
        const existingStyle = document.querySelector(`#${Constants.CSS_PREFIX}-styles`);
        if (existingStyle) return;

        const style = document.createElement('style');
        style.id = `${Constants.CSS_PREFIX}-styles`;
        style.textContent = `
            .${Constants.CSS_PREFIX}-visual-container {
                width: 100%;
                height: 100%;
                font-family: "Segoe UI", Arial, sans-serif;
                position: relative;
                background: #ffffff;
                overflow: hidden;
            }
            
            .${Constants.CSS_PREFIX}-chart-container {
                width: 100%;
                height: 60%;
                overflow: hidden;
                border-bottom: 1px solid #e0e0e0;
                background: #ffffff;
            }
            
            .${Constants.CSS_PREFIX}-table-container {
                width: 100%;
                height: 40%;
                overflow: auto;
                background: #ffffff;
                padding: 8px;
                box-sizing: border-box;
            }
            
            .${Constants.CSS_PREFIX}-data-table {
                width: 100%;
                border-collapse: collapse;
                font-family: "Segoe UI", Arial, sans-serif;
                font-size: 10px;
                background: #ffffff;
                border: 1px solid #e0e0e0;
            }
            
            .${Constants.CSS_PREFIX}-data-table th {
                background-color: #f8f9fa;
                color: #333333;
                font-weight: bold;
                padding: 8px 12px;
                border-bottom: 2px solid #e0e0e0;
                border-right: 1px solid #e0e0e0;
                text-align: left;
            }
            
            .${Constants.CSS_PREFIX}-data-table td {
                padding: 6px 12px;
                border-bottom: 1px solid #e0e0e0;
                border-right: 1px solid #e0e0e0;
                text-align: left;
            }
            
            .${Constants.CSS_PREFIX}-category-cell {
                font-weight: 500;
                background-color: #fafafa;
            }
            
            .${Constants.CSS_PREFIX}-value-cell {
                text-align: right;
                font-variant-numeric: tabular-nums;
            }
            
            .${Constants.CSS_PREFIX}-color-indicator {
                display: inline-block;
                width: 12px;
                height: 12px;
                margin-right: 8px;
                border-radius: 2px;
                vertical-align: middle;
            }
        `;
        document.head.appendChild(style);
    }

    public destroy(): void {
        this.clear();
    }
}