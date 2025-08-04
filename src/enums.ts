/**
 * TypeScript enums for IntegratedDataTableChart
 */

export enum ChartType {
    Column = "column",
    StackedColumn = "stackedColumn", 
    Line = "line",
    Combo = "combo"
}

export enum FormatType {
    Auto = "auto",
    Number = "number",
    Percentage = "percentage"
}

export enum TrendlineStyle {
    Dashed = "dashed",
    Dotted = "dotted", 
    Solid = "solid"
}

/**
 * Constants for magic numbers and configuration
 */
export class Constants {
    // Chart dimensions
    static readonly MIN_CHART_HEIGHT = 150;
    static readonly MIN_CHART_WIDTH = 200;
    static readonly CHART_PADDING = 40;
    
    // Styling constants
    static readonly DASH_ARRAY_DASHED = "4,3";
    static readonly DASH_ARRAY_DOTTED = "2,2";
    static readonly LINE_STROKE_WIDTH = 2;
    static readonly TRENDLINE_OPACITY = 0.7;
    
    // Data processing
    static readonly MAX_CATEGORIES = 30000;
    static readonly PERCENT_SCALE_MAX = 1.0;
    static readonly DEFAULT_DECIMAL_PLACES = 2;
    
    // CSS class prefixes
    static readonly CSS_PREFIX = "idt";
    static readonly VISUAL_GUID = "integrated-data-table-chart";
    
    // Color palette fallbacks
    static readonly DEFAULT_COLORS = [
        "#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd",
        "#8c564b", "#e377c2", "#7f7f7f", "#bcbd22", "#17becf"
    ];
}