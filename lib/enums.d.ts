export declare enum ChartType {
    Column = "Column",
    StackedColumn = "StackedColumn",
    Line = "Line",
    Combo = "Combo"
}
export declare enum FormatType {
    Auto = "auto",
    Number = "number",
    Percent = "percent"
}
export declare enum TrendlineStyle {
    None = "none",
    Dashed = "dashed",
    Dot = "dot",
    Solid = "solid"
}
export declare class Constants {
    static readonly VISUAL_GUID = "IntegratedDataTableChart";
    static readonly CSS_PREFIX = "idtc";
    static readonly DEFAULT_FONT_SIZE = 12;
    static readonly DEFAULT_TABLE_FONT_SIZE = 10;
    static readonly MIN_FONT_SIZE = 8;
    static readonly MAX_FONT_SIZE = 24;
    static readonly DEFAULT_CHART_HEIGHT = 250;
    static readonly DEFAULT_TABLE_HEIGHT = 150;
    static readonly MAX_CATEGORIES = 50;
    static readonly MAX_SERIES = 10;
    static readonly LINE_STROKE_WIDTH = 2;
    static readonly TRENDLINE_OPACITY = 0.7;
}
