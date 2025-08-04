export enum ChartType {
    Column = "Column",
    StackedColumn = "StackedColumn", 
    Line = "Line",
    Combo = "Combo"
}

export enum FormatType {
    Auto = "auto",
    Number = "number",
    Percent = "percent"
}

export enum TrendlineStyle {
    None = "none",
    Dashed = "dashed",
    Dot = "dot",
    Solid = "solid"
}

export class Constants {
    public static readonly VISUAL_GUID = "IntegratedDataTableChart";
    public static readonly CSS_PREFIX = "idtc";
    public static readonly DEFAULT_FONT_SIZE = 12;
    public static readonly DEFAULT_TABLE_FONT_SIZE = 10;
    public static readonly MIN_FONT_SIZE = 8;
    public static readonly MAX_FONT_SIZE = 24;
    public static readonly DEFAULT_CHART_HEIGHT = 250;
    public static readonly DEFAULT_TABLE_HEIGHT = 150;
    public static readonly MAX_CATEGORIES = 50;
    public static readonly MAX_SERIES = 10;
    public static readonly LINE_STROKE_WIDTH = 2;
    public static readonly TRENDLINE_OPACITY = 0.7;
}