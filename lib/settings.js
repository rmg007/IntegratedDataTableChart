"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ColorPalette = exports.VisualSettings = void 0;
exports.getDefaultSettings = getDefaultSettings;
function getDefaultSettings() {
    return {
        chartType: "Column",
        showDataTable: true,
        showDataLabels: false
    };
}
class VisualSettings {
    constructor() {
        this.chartSettings = {
            chartType: "Column",
            showDataTable: true,
            showDataLabels: false,
            seriesVisibility: {}
        };
        this.labelSettings = {
            fontSize: 12,
            fontColor: "#333333"
        };
        this.tableSettings = {
            fontSize: 11,
            headerFill: "#f0f0f0",
            zebraShading: true
        };
        this.valueFormat = {
            formatType: "Auto",
            decimalPlaces: 2
        };
        this.trendlineSettings = {
            style: "solid",
            color: "#ff0000"
        };
        this.colorPalette = {
            getColor: (index) => {
                const colors = ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd'];
                return colors[index % colors.length];
            }
        };
    }
    static getDefault() {
        return new VisualSettings();
    }
    static parse(dataView) {
        return dataView ? new VisualSettings() : null;
    }
}
exports.VisualSettings = VisualSettings;
class ColorPalette {
    constructor(host) {
        this.host = host;
    }
    getColor(index) {
        const colors = ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd'];
        return colors[index % colors.length];
    }
}
exports.ColorPalette = ColorPalette;
//# sourceMappingURL=settings.js.map