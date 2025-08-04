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

import { VisualSettings } from "./settings";
import { Chart } from "./chart";
import { DataTable } from "./datatable";
import { parseDataView, formatValue } from "./utils";

import "../styles/visual.less";

export class IntegratedDataTableChart implements IVisual {
    private target: HTMLElement;
    private host: IVisualHost;
    private settings: VisualSettings;
    private chart: Chart;
    private dataTable: DataTable;
    private chartContainer: HTMLDivElement;
    private tableContainer: HTMLDivElement;
    
    constructor(options: VisualConstructorOptions) {
        this.target = options.element;
        this.host = options.host;
        
        // Create main container structure
        this.target.innerHTML = `
            <div class="visual-container">
                <div class="chart-container" id="chart-container"></div>
                <div class="table-container" id="table-container"></div>
            </div>
        `;
        
        this.chartContainer = this.target.querySelector("#chart-container") as HTMLDivElement;
        this.tableContainer = this.target.querySelector("#table-container") as HTMLDivElement;
        
        // Initialize components
        this.chart = new Chart(this.chartContainer);
        this.dataTable = new DataTable(this.tableContainer);
        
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
                this.dataTable.update({
                    data: chartData,
                    settings: this.settings,
                    width: viewport.width,
                    chartWidth: this.chart.getChartWidth(),
                    chartMargins: this.chart.getMargins()
                });
                this.tableContainer.style.display = 'block';
            } else {
                this.tableContainer.style.display = 'none';
            }

        } catch (error) {
            console.error('Error updating visual:', error);
            this.showError('Failed to render chart. Please check your data configuration.');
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

    private showError(message: string) {
        this.target.innerHTML = `
            <div class="error-container">
                <div class="error-message">${message}</div>
            </div>
        `;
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

    public destroy(): void {
        // Cleanup if needed
        this.chart?.destroy();
        this.dataTable?.destroy();
    }
}
