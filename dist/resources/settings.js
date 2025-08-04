"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VisualSettings = exports.TrendlineSettings = exports.ColorPalette = exports.ValueFormat = exports.TableSettings = exports.LabelSettings = exports.ChartSettings = void 0;
const enums_1 = require("./enums");
class ChartSettings {
    constructor() {
        this.chartType = enums_1.ChartType.Column;
        this.showDataTable = true;
        this.showDataLabels = true;
        this.seriesVisibility = {};
    }
}
exports.ChartSettings = ChartSettings;
class LabelSettings {
    constructor() {
        this.fontSize = 12;
        this.fontColor = "#000000";
    }
}
exports.LabelSettings = LabelSettings;
class TableSettings {
    constructor() {
        this.fontSize = 11;
        this.headerFill = "#f5f5f5";
        this.zebraShading = true;
    }
}
exports.TableSettings = TableSettings;
class ValueFormat {
    constructor() {
        this.formatType = enums_1.FormatType.Auto;
        this.decimalPlaces = enums_1.Constants.DEFAULT_DECIMAL_PLACES;
    }
}
exports.ValueFormat = ValueFormat;
class ColorPalette {
    constructor(host) {
        this.colors = enums_1.Constants.DEFAULT_COLORS;
        this.host = null;
        this.host = host || null;
    }
    getColor(index, seriesIdentityKey) {
        // Try to get theme color first if host is available
        if (this.host && this.host.colorPalette && seriesIdentityKey) {
            try {
                const themeColor = this.host.colorPalette.getColor(seriesIdentityKey);
                if (themeColor && themeColor.value) {
                    return themeColor.value;
                }
            }
            catch (e) {
                // Fallback to static palette if theme color fails
            }
        }
        return this.colors[index % this.colors.length];
    }
    setColor(index, color) {
        if (index < this.colors.length) {
            this.colors[index] = color;
        }
    }
    getAllColors() {
        return [...this.colors];
    }
    getColorObject(color) {
        return {
            solid: {
                color: color
            }
        };
    }
}
exports.ColorPalette = ColorPalette;
class TrendlineSettings {
    constructor() {
        this.style = enums_1.TrendlineStyle.Dashed;
        this.color = "#666666";
    }
    getStrokeDashArray() {
        switch (this.style) {
            case enums_1.TrendlineStyle.Dashed:
                return enums_1.Constants.DASH_ARRAY_DASHED;
            case enums_1.TrendlineStyle.Dotted:
                return enums_1.Constants.DASH_ARRAY_DOTTED;
            case enums_1.TrendlineStyle.Solid:
            default:
                return "";
        }
    }
}
exports.TrendlineSettings = TrendlineSettings;
class VisualSettings {
    constructor() {
        this.chartSettings = new ChartSettings();
        this.labelSettings = new LabelSettings();
        this.tableSettings = new TableSettings();
        this.valueFormat = new ValueFormat();
        this.colorPalette = new ColorPalette();
        this.trendlineSettings = new TrendlineSettings();
    }
    static getDefault() {
        return new VisualSettings();
    }
    static parse(dataView) {
        const settings = new VisualSettings();
        if (!dataView || !dataView.metadata || !dataView.metadata.objects) {
            return settings;
        }
        const objects = dataView.metadata.objects;
        // Parse chart settings with type safety
        if (objects.chartSettings) {
            const chartTypeValue = objects.chartSettings.chartType;
            settings.chartSettings.chartType = VisualSettings.parseChartType(chartTypeValue);
            settings.chartSettings.showDataTable = VisualSettings.parseBoolean(objects.chartSettings.showDataTable, true);
            settings.chartSettings.showDataLabels = VisualSettings.parseBoolean(objects.chartSettings.showDataLabels, true);
        }
        // Parse label settings
        if (objects.labelSettings) {
            settings.labelSettings.fontSize = objects.labelSettings.fontSize || 12;
            const fontColorObj = objects.labelSettings.fontColor;
            settings.labelSettings.fontColor = fontColorObj?.solid?.color || "#000000";
        }
        // Parse table settings
        if (objects.tableSettings) {
            settings.tableSettings.fontSize = objects.tableSettings.fontSize || 11;
            const headerFillObj = objects.tableSettings.headerFill;
            settings.tableSettings.headerFill = headerFillObj?.solid?.color || "#f5f5f5";
            settings.tableSettings.zebraShading = objects.tableSettings.zebraShading ?? true;
        }
        // Parse value format with type safety
        if (objects.valueFormat) {
            const formatTypeValue = objects.valueFormat.formatType;
            settings.valueFormat.formatType = VisualSettings.parseFormatType(formatTypeValue);
            settings.valueFormat.decimalPlaces = VisualSettings.parseNumber(objects.valueFormat.decimalPlaces, enums_1.Constants.DEFAULT_DECIMAL_PLACES);
        }
        // Parse trendline settings with type safety
        if (objects.trendlineSettings) {
            const trendlineStyleValue = objects.trendlineSettings.style;
            settings.trendlineSettings.style = VisualSettings.parseTrendlineStyle(trendlineStyleValue);
            const trendColorObj = objects.trendlineSettings.color;
            settings.trendlineSettings.color = trendColorObj?.solid?.color || "#666666";
        }
        // Parse color palette
        if (objects.colorPalette) {
            // Handle dynamic color assignments
            Object.keys(objects.colorPalette).forEach((key, index) => {
                const colorObj = objects.colorPalette[key];
                if (key.startsWith('fill') && colorObj?.solid?.color) {
                    settings.colorPalette.setColor(index, colorObj.solid.color);
                }
            });
        }
        return settings;
    }
    // Type-safe parsing helper methods
    static parseChartType(value) {
        if (typeof value === 'string') {
            switch (value.toLowerCase()) {
                case 'column':
                    return enums_1.ChartType.Column;
                case 'stackedcolumn':
                    return enums_1.ChartType.StackedColumn;
                case 'line':
                    return enums_1.ChartType.Line;
                case 'combo':
                    return enums_1.ChartType.Combo;
                default:
                    return enums_1.ChartType.Column;
            }
        }
        return enums_1.ChartType.Column;
    }
    static parseFormatType(value) {
        if (typeof value === 'string') {
            switch (value.toLowerCase()) {
                case 'auto':
                    return enums_1.FormatType.Auto;
                case 'number':
                    return enums_1.FormatType.Number;
                case 'percentage':
                    return enums_1.FormatType.Percentage;
                default:
                    return enums_1.FormatType.Auto;
            }
        }
        return enums_1.FormatType.Auto;
    }
    static parseTrendlineStyle(value) {
        if (typeof value === 'string') {
            switch (value.toLowerCase()) {
                case 'dashed':
                    return enums_1.TrendlineStyle.Dashed;
                case 'dotted':
                    return enums_1.TrendlineStyle.Dotted;
                case 'solid':
                    return enums_1.TrendlineStyle.Solid;
                default:
                    return enums_1.TrendlineStyle.Dashed;
            }
        }
        return enums_1.TrendlineStyle.Dashed;
    }
    static parseBoolean(value, defaultValue) {
        if (typeof value === 'boolean') {
            return value;
        }
        return defaultValue;
    }
    static parseNumber(value, defaultValue) {
        if (typeof value === 'number' && !isNaN(value)) {
            return value;
        }
        return defaultValue;
    }
}
exports.VisualSettings = VisualSettings;
//# sourceMappingURL=settings.js.map