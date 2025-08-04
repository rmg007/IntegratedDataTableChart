"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntegratedDataTableChart = void 0;
const settings_1 = require("./settings");
const chart_1 = require("./chart");
const datatable_1 = require("./datatable");
const utils_1 = require("./utils");
const enums_1 = require("./enums");
const rtl_support_1 = require("./rtl-support");
const error_handler_1 = require("./error-handler");
// import "../styles/visual.less"; // Styles are injected programmatically
class IntegratedDataTableChart {
    constructor(options) {
        try {
            this.target = options.element;
            this.host = options.host;
            this.visualGuid = enums_1.Constants.VISUAL_GUID + '-' + Date.now().toString(36);
            // Initialize support utilities
            this.colorPalette = new settings_1.ColorPalette(this.host);
            this.rtlSupport = new rtl_support_1.RTLSupport(this.host);
            this.errorHandler = new error_handler_1.ErrorHandler(this.target);
            // Inject scoped styles
            this.injectScopedStyles();
            // Create main container structure with scoped CSS classes (secure DOM creation)
            const mainDiv = document.createElement('div');
            mainDiv.className = `${enums_1.Constants.CSS_PREFIX}-visual-container`;
            mainDiv.id = this.visualGuid;
            const chartDiv = document.createElement('div');
            chartDiv.className = `${enums_1.Constants.CSS_PREFIX}-chart-container`;
            chartDiv.id = 'chart-container';
            const tableDiv = document.createElement('div');
            tableDiv.className = `${enums_1.Constants.CSS_PREFIX}-table-container`;
            tableDiv.id = 'table-container';
            mainDiv.appendChild(chartDiv);
            mainDiv.appendChild(tableDiv);
            this.target.appendChild(mainDiv);
            const mainContainer = this.target.querySelector(`#${this.visualGuid}`);
            this.rtlSupport.applyRTLToContainer(mainContainer);
            this.chartContainer = this.target.querySelector("#chart-container");
            this.tableContainer = this.target.querySelector("#table-container");
            // Initialize components
            this.chart = new chart_1.Chart(this.chartContainer);
            this.dataTable = new datatable_1.DataTable(this.tableContainer);
        }
        catch (error) {
            console.error('Failed to initialize visual:', error);
            // Fallback error display since errorHandler might not be initialized
            const errorDiv = document.createElement('div');
            errorDiv.style.color = 'red';
            errorDiv.style.padding = '20px';
            errorDiv.textContent = `Failed to initialize visual: ${error instanceof Error ? error.message : String(error)}`;
            this.target.appendChild(errorDiv);
        }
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
                // Use consistent colors with the chart (matching your image colors)
                const colors = ['#0f4c81', '#ff8c00', '#107c10', '#00bcf2']; // Dark blue, Orange, Green, Light blue
                this.dataTable.update({
                    data: chartData,
                    settings: this.settings.tableSettings || {},
                    colors: colors,
                    isRTL: false // TODO: Add RTL detection
                });
                this.tableContainer.style.display = 'block';
            }
            else {
                this.tableContainer.style.display = 'none';
            }
        }
        catch (error) {
            console.error('Error updating visual:', error);
            this.errorHandler?.showError('Failed to render chart. Please check your data configuration.', error instanceof Error ? error.message : String(error));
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
                // Add series visibility toggles for each data series
                if (this.chart && this.chart.getSeriesCount() > 1) {
                    for (let i = 0; i < this.chart.getSeriesCount(); i++) {
                        instanceEnumeration.push({
                            objectName: "seriesVisibility",
                            displayName: `Series ${i + 1} Visibility`,
                            selector: null,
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
    injectScopedStyles() {
        // Check if styles are already injected
        const existingStyles = document.getElementById('idt-scoped-styles');
        if (existingStyles)
            return;
        const styleSheet = document.createElement('style');
        styleSheet.id = 'idt-scoped-styles';
        styleSheet.textContent = `
            .${enums_1.Constants.CSS_PREFIX}-visual-container {
                font-family: 'Segoe UI', Arial, sans-serif;
                width: 100%;
                height: 100%;
                overflow: hidden;
                position: relative;
                background-color: #ffffff;
            }

            .${enums_1.Constants.CSS_PREFIX}-chart-container {
                width: 100%;
                position: relative;
            }

            .${enums_1.Constants.CSS_PREFIX}-table-container {
                width: 100%;
                margin-top: 10px;
                position: relative;
            }

            .${enums_1.Constants.CSS_PREFIX}-visual-container .data-table {
                border-collapse: collapse;
                width: 100%;
                font-family: 'Segoe UI', Arial, sans-serif;
                background-color: #ffffff;
            }

            .${enums_1.Constants.CSS_PREFIX}-visual-container.rtl-layout {
                direction: rtl;
            }

            .${enums_1.Constants.CSS_PREFIX}-visual-container .trendline {
                stroke-width: ${enums_1.Constants.LINE_STROKE_WIDTH}px;
                fill: none;
                opacity: ${enums_1.Constants.TRENDLINE_OPACITY};
            }

            @media (prefers-contrast: high) {
                .${enums_1.Constants.CSS_PREFIX}-visual-container {
                    background-color: #000000;
                    color: #ffffff;
                }
            }
        `;
        document.head.appendChild(styleSheet);
    }
    showError(message, details) {
        this.errorHandler?.showError(message, details);
    }
    clearError() {
        this.errorHandler?.clearError();
    }
    destroy() {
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
exports.IntegratedDataTableChart = IntegratedDataTableChart;
//# sourceMappingURL=visual.js.map