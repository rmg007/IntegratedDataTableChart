import powerbi from "powerbi-visuals-api";
import IVisualHost = powerbi.extensibility.visual.IVisualHost;
import { ChartType, FormatType, TrendlineStyle } from "./enums";
export interface VisualSettings {
    chartType: ChartType;
    showDataTable: boolean;
    showDataLabels: boolean;
    labelFontSize: number;
    tableFontSize: number;
    headerFill: string;
    zebraShade: string;
    valueFormat: FormatType;
    trendlineStyle: TrendlineStyle;
    palette: string[];
}
export declare class ColorPalette {
    private host;
    private colorPalette;
    private defaultColors;
    constructor(host: IVisualHost);
    getColor(index: number): string;
    getDefaultColors(): string[];
}
export declare function getDefaultSettings(): VisualSettings;
export declare function parseSettings(dataView: powerbi.DataView): VisualSettings;
