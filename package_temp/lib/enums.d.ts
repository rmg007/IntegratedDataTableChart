/**
 * TypeScript enums for IntegratedDataTableChart
 */
export declare enum ChartType {
    Column = "column",
    StackedColumn = "stackedColumn",
    Line = "line",
    Combo = "combo"
}
export declare enum FormatType {
    Auto = "auto",
    Number = "number",
    Percentage = "percentage"
}
export declare enum TrendlineStyle {
    Dashed = "dashed",
    Dotted = "dotted",
    Solid = "solid"
}
/**
 * Constants for magic numbers and configuration
 */
export declare class Constants {
    static readonly MIN_CHART_HEIGHT = 150;
    static readonly MIN_CHART_WIDTH = 200;
    static readonly CHART_PADDING = 40;
    static readonly DASH_ARRAY_DASHED = "4,3";
    static readonly DASH_ARRAY_DOTTED = "2,2";
    static readonly LINE_STROKE_WIDTH = 2;
    static readonly TRENDLINE_OPACITY = 0.7;
    static readonly MAX_CATEGORIES = 30000;
    static readonly PERCENT_SCALE_MAX = 1;
    static readonly DEFAULT_DECIMAL_PLACES = 2;
    static readonly CSS_PREFIX = "idt";
    static readonly VISUAL_GUID = "integrated-data-table-chart";
    static readonly DEFAULT_COLORS: string[];
}
