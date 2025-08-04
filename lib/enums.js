"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Constants = exports.FormatType = exports.ChartType = void 0;
var ChartType;
(function (ChartType) {
    ChartType["Column"] = "Column";
    ChartType["Line"] = "Line";
    ChartType["StackedColumn"] = "StackedColumn";
    ChartType["Combo"] = "Combo";
})(ChartType || (exports.ChartType = ChartType = {}));
var FormatType;
(function (FormatType) {
    FormatType["Auto"] = "Auto";
    FormatType["Number"] = "Number";
    FormatType["Percent"] = "Percent";
})(FormatType || (exports.FormatType = FormatType = {}));
class Constants {
}
exports.Constants = Constants;
Constants.VISUAL_GUID = "IntegratedDataTableChart";
Constants.CSS_PREFIX = "idt";
Constants.LINE_STROKE_WIDTH = 2;
Constants.TRENDLINE_OPACITY = 0.7;
Constants.DEFAULT_CHART_HEIGHT = 250;
Constants.DEFAULT_TABLE_HEIGHT = 150;
//# sourceMappingURL=enums.js.map