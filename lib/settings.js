"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ColorPalette = void 0;
exports.getDefaultSettings = getDefaultSettings;
exports.parseSettings = parseSettings;
const enums_1 = require("./enums");
class ColorPalette {
    constructor(host) {
        this.defaultColors = [
            "#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd",
            "#8c564b", "#e377c2", "#7f7f7f", "#bcbd22", "#17becf"
        ];
        this.host = host;
        this.colorPalette = host.colorPalette;
    }
    getColor(index) {
        if (this.colorPalette && this.colorPalette.getColor) {
            const color = this.colorPalette.getColor(index.toString());
            return color ? color.value : this.defaultColors[index % this.defaultColors.length];
        }
        return this.defaultColors[index % this.defaultColors.length];
    }
    getDefaultColors() {
        return [...this.defaultColors];
    }
}
exports.ColorPalette = ColorPalette;
function getDefaultSettings() {
    return {
        chartType: enums_1.ChartType.Column,
        showDataTable: true,
        showDataLabels: false,
        labelFontSize: 12,
        tableFontSize: 10,
        headerFill: "#ffffff",
        zebraShade: "#f8f9fa",
        valueFormat: enums_1.FormatType.Auto,
        trendlineStyle: enums_1.TrendlineStyle.None,
        palette: [
            "#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd",
            "#8c564b", "#e377c2", "#7f7f7f", "#bcbd22", "#17becf"
        ]
    };
}
function parseSettings(dataView) {
    const defaultSettings = getDefaultSettings();
    if (!dataView || !dataView.metadata || !dataView.metadata.objects) {
        return defaultSettings;
    }
    const objects = dataView.metadata.objects;
    return {
        chartType: objects.chartSettings?.chartType || defaultSettings.chartType,
        showDataTable: objects.dataTable?.show !== false,
        showDataLabels: objects.dataLabels?.show === true,
        labelFontSize: (typeof objects.dataLabels?.fontSize === 'number') ? objects.dataLabels.fontSize : defaultSettings.labelFontSize,
        tableFontSize: (typeof objects.dataTable?.fontSize === 'number') ? objects.dataTable.fontSize : defaultSettings.tableFontSize,
        headerFill: (typeof objects.dataTable?.headerFill === 'string') ? objects.dataTable.headerFill : defaultSettings.headerFill,
        zebraShade: (typeof objects.dataTable?.zebraShade === 'string') ? objects.dataTable.zebraShade : defaultSettings.zebraShade,
        valueFormat: objects.formatting?.valueFormat || defaultSettings.valueFormat,
        trendlineStyle: objects.trendline?.style || defaultSettings.trendlineStyle,
        palette: defaultSettings.palette
    };
}
//# sourceMappingURL=settings.js.map