"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Constants = exports.TrendlineStyle = exports.FormatType = exports.ChartType = void 0;
var ChartType;
(function (ChartType) {
    ChartType["Column"] = "Column";
    ChartType["StackedColumn"] = "StackedColumn";
    ChartType["Line"] = "Line";
    ChartType["Combo"] = "Combo";
})(ChartType || (exports.ChartType = ChartType = {}));
var FormatType;
(function (FormatType) {
    FormatType["Auto"] = "auto";
    FormatType["Number"] = "number";
    FormatType["Percent"] = "percent";
})(FormatType || (exports.FormatType = FormatType = {}));
var TrendlineStyle;
(function (TrendlineStyle) {
    TrendlineStyle["None"] = "none";
    TrendlineStyle["Dashed"] = "dashed";
    TrendlineStyle["Dot"] = "dot";
    TrendlineStyle["Solid"] = "solid";
})(TrendlineStyle || (exports.TrendlineStyle = TrendlineStyle = {}));
class Constants {
}
exports.Constants = Constants;
Constants.VISUAL_GUID = "IntegratedDataTableChart";
Constants.CSS_PREFIX = "idtc";
Constants.DEFAULT_FONT_SIZE = 12;
Constants.DEFAULT_TABLE_FONT_SIZE = 10;
Constants.MIN_FONT_SIZE = 8;
Constants.MAX_FONT_SIZE = 24;
Constants.DEFAULT_CHART_HEIGHT = 250;
Constants.DEFAULT_TABLE_HEIGHT = 150;
Constants.MAX_CATEGORIES = 50;
Constants.MAX_SERIES = 10;
Constants.LINE_STROKE_WIDTH = 2;
Constants.TRENDLINE_OPACITY = 0.7;
//# sourceMappingURL=enums.js.map