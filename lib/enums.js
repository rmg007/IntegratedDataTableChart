"use strict";
/**
 * TypeScript enums for IntegratedDataTableChart
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Constants = exports.TrendlineStyle = exports.FormatType = exports.ChartType = void 0;
var ChartType;
(function (ChartType) {
    ChartType["Column"] = "column";
    ChartType["StackedColumn"] = "stackedColumn";
    ChartType["Line"] = "line";
    ChartType["Combo"] = "combo";
})(ChartType || (exports.ChartType = ChartType = {}));
var FormatType;
(function (FormatType) {
    FormatType["Auto"] = "auto";
    FormatType["Number"] = "number";
    FormatType["Percentage"] = "percentage";
})(FormatType || (exports.FormatType = FormatType = {}));
var TrendlineStyle;
(function (TrendlineStyle) {
    TrendlineStyle["Dashed"] = "dashed";
    TrendlineStyle["Dotted"] = "dotted";
    TrendlineStyle["Solid"] = "solid";
})(TrendlineStyle || (exports.TrendlineStyle = TrendlineStyle = {}));
/**
 * Constants for magic numbers and configuration
 */
class Constants {
}
exports.Constants = Constants;
// Chart dimensions
Constants.MIN_CHART_HEIGHT = 150;
Constants.MIN_CHART_WIDTH = 200;
Constants.CHART_PADDING = 40;
// Styling constants
Constants.DASH_ARRAY_DASHED = "4,3";
Constants.DASH_ARRAY_DOTTED = "2,2";
Constants.LINE_STROKE_WIDTH = 2;
Constants.TRENDLINE_OPACITY = 0.7;
// Data processing
Constants.MAX_CATEGORIES = 30000;
Constants.PERCENT_SCALE_MAX = 1.0;
Constants.DEFAULT_DECIMAL_PLACES = 2;
// CSS class prefixes
Constants.CSS_PREFIX = "idt";
Constants.VISUAL_GUID = "integrated-data-table-chart";
// Color palette fallbacks
Constants.DEFAULT_COLORS = [
    "#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd",
    "#8c564b", "#e377c2", "#7f7f7f", "#bcbd22", "#17becf"
];
//# sourceMappingURL=enums.js.map