"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntegratedDataTableChart = void 0;
const settings_1 = require("./settings");
const chart_1 = require("./chart");
const datatable_1 = require("./datatable");
const utils_1 = require("./utils");
require("../styles/visual.less");
class IntegratedDataTableChart {
    constructor(options) {
        this.target = options.element;
        this.host = options.host;
        // Create main container structure
        this.target.innerHTML = `
            <div class="visual-container">
                <div class="chart-container" id="chart-container"></div>
                <div class="table-container" id="table-container"></div>
            </div>
        `;
        this.chartContainer = this.target.querySelector("#chart-container");
        this.tableContainer = this.target.querySelector("#table-container");
        // Initialize components
        this.chart = new chart_1.Chart(this.chartContainer);
        this.dataTable = new datatable_1.DataTable(this.tableContainer);
        // Set default settings
        this.settings = settings_1.VisualSettings.getDefault();
    }
    update(options) {
        // Parse settings from format pane
        this.settings = settings_1.VisualSettings.parse(options.dataViews?.[0]) || settings_1.VisualSettings.getDefault();
        if (!options.dataViews?.[0]) {
            this.clear();
            return;
        }
        const dataView = options.dataViews[0];
        const viewport = options.viewport;
        try {
            // Parse the data view
            const chartData = (0, utils_1.parseDataView)(dataView, this.settings);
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
            }
            else {
                this.tableContainer.style.display = 'none';
            }
        }
        catch (error) {
            console.error('Error updating visual:', error);
            this.showError('Failed to render chart. Please check your data configuration.');
        }
    }
    calculateTableHeight(chartData) {
        const baseFontSize = this.settings.tableSettings.fontSize || 12;
        const rowHeight = baseFontSize + 8; // Font size + padding
        const headerHeight = rowHeight + 4; // Extra padding for header
        const numRows = chartData.series.length + 1; // +1 for header
        return headerHeight + (rowHeight * numRows) + 20; // +20 for margins
    }
    clear() {
        this.chart.clear();
        this.dataTable.clear();
    }
    showError(message) {
        this.target.innerHTML = `
            <div class="error-container">
                <div class="error-message">${message}</div>
            </div>
        `;
    }
    enumerateObjectInstances(options) {
        const settings = this.settings || settings_1.VisualSettings.getDefault();
        const instanceEnumeration = [];
        switch (options.objectName) {
            case "chartSettings":
                instanceEnumeration.push({
                    objectName: "chartSettings",
                    selector: null,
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
                    selector: null,
                    properties: {
                        fontSize: settings.labelSettings.fontSize,
                        fontColor: settings.labelSettings.fontColor
                    }
                });
                break;
            case "tableSettings":
                instanceEnumeration.push({
                    objectName: "tableSettings",
                    selector: null,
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
                    selector: null,
                    properties: {
                        formatType: settings.valueFormat.formatType,
                        decimalPlaces: settings.valueFormat.decimalPlaces
                    }
                });
                break;
            case "trendlineSettings":
                instanceEnumeration.push({
                    objectName: "trendlineSettings",
                    selector: null,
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
    destroy() {
        // Cleanup if needed
        this.chart?.destroy();
        this.dataTable?.destroy();
    }
}
exports.IntegratedDataTableChart = IntegratedDataTableChart;
//# sourceMappingURL=visual.js.map