import powerbi from "powerbi-visuals-api";
import IVisualHost = powerbi.extensibility.visual.IVisualHost;
import IColorPalette = powerbi.extensibility.IColorPalette;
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

export class ColorPalette {
    private host: IVisualHost;
    private colorPalette: IColorPalette;
    private defaultColors: string[] = [
        "#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd",
        "#8c564b", "#e377c2", "#7f7f7f", "#bcbd22", "#17becf"
    ];

    constructor(host: IVisualHost) {
        this.host = host;
        this.colorPalette = host.colorPalette;
    }

    public getColor(index: number): string {
        if (this.colorPalette && this.colorPalette.getColor) {
            const color = this.colorPalette.getColor(index.toString());
            return color ? color.value : this.defaultColors[index % this.defaultColors.length];
        }
        return this.defaultColors[index % this.defaultColors.length];
    }

    public getDefaultColors(): string[] {
        return [...this.defaultColors];
    }
}

export function getDefaultSettings(): VisualSettings {
    return {
        chartType: ChartType.Column,
        showDataTable: true,
        showDataLabels: false,
        labelFontSize: 12,
        tableFontSize: 10,
        headerFill: "#ffffff",
        zebraShade: "#f8f9fa",
        valueFormat: FormatType.Auto,
        trendlineStyle: TrendlineStyle.None,
        palette: [
            "#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd",
            "#8c564b", "#e377c2", "#7f7f7f", "#bcbd22", "#17becf"
        ]
    };
}

export function parseSettings(dataView: powerbi.DataView): VisualSettings {
    const defaultSettings = getDefaultSettings();
    
    if (!dataView || !dataView.metadata || !dataView.metadata.objects) {
        return defaultSettings;
    }

    const objects = dataView.metadata.objects;
    
    return {
        chartType: (objects.chartSettings?.chartType as any) || defaultSettings.chartType,
        showDataTable: objects.dataTable?.show !== false,
        showDataLabels: objects.dataLabels?.show === true,
        labelFontSize: (typeof objects.dataLabels?.fontSize === 'number') ? objects.dataLabels.fontSize : defaultSettings.labelFontSize,
        tableFontSize: (typeof objects.dataTable?.fontSize === 'number') ? objects.dataTable.fontSize : defaultSettings.tableFontSize,
        headerFill: (typeof objects.dataTable?.headerFill === 'string') ? objects.dataTable.headerFill : defaultSettings.headerFill,
        zebraShade: (typeof objects.dataTable?.zebraShade === 'string') ? objects.dataTable.zebraShade : defaultSettings.zebraShade,
        valueFormat: (objects.formatting?.valueFormat as any) || defaultSettings.valueFormat,
        trendlineStyle: (objects.trendline?.style as any) || defaultSettings.trendlineStyle,
        palette: defaultSettings.palette
    };
}