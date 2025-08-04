"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VisualSettings = exports.TrendlineSettings = exports.ColorPalette = exports.ValueFormat = exports.TableSettings = exports.LabelSettings = exports.ChartSettings = void 0;
class ChartSettings {
    constructor() {
        this.chartType = "column";
        this.showDataTable = true;
        this.showDataLabels = true;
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
        this.formatType = "auto";
        this.decimalPlaces = 0;
    }
}
exports.ValueFormat = ValueFormat;
class ColorPalette {
    constructor() {
        this.colors = [
            "#5B9BD5", "#70AD47", "#FFC000", "#FF6B35", "#A5A5A5",
            "#4472C4", "#E7E6E6", "#264478", "#636363", "#997300"
        ];
    }
    getColor(index) {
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
}
exports.ColorPalette = ColorPalette;
class TrendlineSettings {
    constructor() {
        this.style = "none";
        this.color = "#636363";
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
        // Parse chart settings
        if (objects.chartSettings) {
            settings.chartSettings.chartType = objects.chartSettings.chartType || "column";
            settings.chartSettings.showDataTable = objects.chartSettings.showDataTable ?? true;
            settings.chartSettings.showDataLabels = objects.chartSettings.showDataLabels ?? true;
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
        // Parse value format
        if (objects.valueFormat) {
            settings.valueFormat.formatType = objects.valueFormat.formatType || "auto";
            settings.valueFormat.decimalPlaces = objects.valueFormat.decimalPlaces || 0;
        }
        // Parse trendline settings
        if (objects.trendlineSettings) {
            settings.trendlineSettings.style = objects.trendlineSettings.style || "none";
            const trendColorObj = objects.trendlineSettings.color;
            settings.trendlineSettings.color = trendColorObj?.solid?.color || "#636363";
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
}
exports.VisualSettings = VisualSettings;
//# sourceMappingURL=settings.js.map