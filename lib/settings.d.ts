import powerbi from "powerbi-visuals-api";
import DataView = powerbi.DataView;
import Fill = powerbi.Fill;
import IVisualHost = powerbi.extensibility.visual.IVisualHost;
import { ChartType, FormatType, TrendlineStyle } from "./enums";
export declare class ChartSettings {
    chartType: ChartType;
    showDataTable: boolean;
    showDataLabels: boolean;
    seriesVisibility: {
        [key: string]: boolean;
    };
}
export declare class LabelSettings {
    fontSize: number;
    fontColor: string;
}
export declare class TableSettings {
    fontSize: number;
    headerFill: string;
    zebraShading: boolean;
}
export declare class ValueFormat {
    formatType: FormatType;
    decimalPlaces: number;
}
export declare class ColorPalette {
    private colors;
    private host;
    constructor(host?: IVisualHost);
    getColor(index: number, seriesIdentityKey?: string): string;
    setColor(index: number, color: string): void;
    getAllColors(): string[];
    getColorObject(color: string): Fill;
}
export declare class TrendlineSettings {
    style: TrendlineStyle;
    color: string;
    getStrokeDashArray(): string;
}
export declare class VisualSettings {
    chartSettings: ChartSettings;
    labelSettings: LabelSettings;
    tableSettings: TableSettings;
    valueFormat: ValueFormat;
    colorPalette: ColorPalette;
    trendlineSettings: TrendlineSettings;
    static getDefault(): VisualSettings;
    static parse(dataView: DataView): VisualSettings;
    private static parseChartType;
    private static parseFormatType;
    private static parseTrendlineStyle;
    private static parseBoolean;
    private static parseNumber;
}
