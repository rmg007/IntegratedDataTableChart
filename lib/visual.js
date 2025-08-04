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
// Create a null selector for object instances
const nullSelector = {};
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
            // Set default settings
            this.settings = (0, settings_1.getDefaultSettings)();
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
    }
    update(options) {
        try {
            this.errorHandler.clearError();
            // Enhanced settings parsing with validation
            this.settings = options.dataViews?.[0] ?
                (0, settings_1.parseSettings)(options.dataViews[0]) :
                (0, settings_1.getDefaultSettings)();
            // Parse data view using utilities
            const dataView = options.dataViews?.[0];
            if (!dataView) {
                const sampleData = (0, utils_1.generateSampleData)();
                this.renderWithData(sampleData, options.viewport);
                console.log("IntegratedDataTableChart Preview Loaded");
                console.log("Sample Data:", sampleData);
                return;
            }
            const chartData = (0, utils_1.parseDataView)(dataView, this.colorPalette.getDefaultColors());
            this.renderWithData(chartData, options.viewport);
        }
        catch (error) {
            this.errorHandler.showProcessingError(error);
            error_handler_1.ErrorHandler.logError("Update", error);
        }
    }
    renderWithData(chartData, viewport) {
        // Calculate viewport dimensions 
        const chartHeight = Math.max(enums_1.Constants.DEFAULT_CHART_HEIGHT, viewport.height * 0.6);
        const tableHeight = this.settings.showDataTable ?
            Math.max(enums_1.Constants.DEFAULT_TABLE_HEIGHT, viewport.height * 0.4) : 0;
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
    clear() {
        this.chart.destroy();
        this.dataTable.destroy();
    }
    enumerateObjectInstances(options) {
        const settings = this.settings || (0, settings_1.getDefaultSettings)();
        const objectInstances = [];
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
    injectScopedStyles() {
        const existingStyle = document.querySelector(`#${enums_1.Constants.CSS_PREFIX}-styles`);
        if (existingStyle)
            return;
        const style = document.createElement('style');
        style.id = `${enums_1.Constants.CSS_PREFIX}-styles`;
        style.textContent = `
            .${enums_1.Constants.CSS_PREFIX}-visual-container {
                width: 100%;
                height: 100%;
                font-family: "Segoe UI", Arial, sans-serif;
                position: relative;
                background: #ffffff;
                overflow: hidden;
            }
            
            .${enums_1.Constants.CSS_PREFIX}-chart-container {
                width: 100%;
                height: 60%;
                overflow: hidden;
                border-bottom: 1px solid #e0e0e0;
                background: #ffffff;
            }
            
            .${enums_1.Constants.CSS_PREFIX}-table-container {
                width: 100%;
                height: 40%;
                overflow: auto;
                background: #ffffff;
                padding: 8px;
                box-sizing: border-box;
            }
            
            .${enums_1.Constants.CSS_PREFIX}-data-table {
                width: 100%;
                border-collapse: collapse;
                font-family: "Segoe UI", Arial, sans-serif;
                font-size: 10px;
                background: #ffffff;
                border: 1px solid #e0e0e0;
            }
            
            .${enums_1.Constants.CSS_PREFIX}-data-table th {
                background-color: #f8f9fa;
                color: #333333;
                font-weight: bold;
                padding: 8px 12px;
                border-bottom: 2px solid #e0e0e0;
                border-right: 1px solid #e0e0e0;
                text-align: left;
            }
            
            .${enums_1.Constants.CSS_PREFIX}-data-table td {
                padding: 6px 12px;
                border-bottom: 1px solid #e0e0e0;
                border-right: 1px solid #e0e0e0;
                text-align: left;
            }
            
            .${enums_1.Constants.CSS_PREFIX}-category-cell {
                font-weight: 500;
                background-color: #fafafa;
            }
            
            .${enums_1.Constants.CSS_PREFIX}-value-cell {
                text-align: right;
                font-variant-numeric: tabular-nums;
            }
            
            .${enums_1.Constants.CSS_PREFIX}-color-indicator {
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
    destroy() {
        this.clear();
    }
}
exports.IntegratedDataTableChart = IntegratedDataTableChart;
//# sourceMappingURL=visual.js.map