import powerbi from "powerbi-visuals-api";
import DataView = powerbi.DataView;
import Fill = powerbi.Fill;
import IVisualHost = powerbi.extensibility.visual.IVisualHost;
import { ChartType, FormatType, TrendlineStyle, Constants } from "./enums";

export class ChartSettings {
    public chartType: ChartType = ChartType.Column;
    public showDataTable: boolean = true;
    public showDataLabels: boolean = true;
    public seriesVisibility: { [key: string]: boolean } = {};
}

export class LabelSettings {
    public fontSize: number = 12;
    public fontColor: string = "#000000";
}

export class TableSettings {
    public fontSize: number = 11;
    public headerFill: string = "#f5f5f5";
    public zebraShading: boolean = true;
}

export class ValueFormat {
    public formatType: FormatType = FormatType.Auto;
    public decimalPlaces: number = Constants.DEFAULT_DECIMAL_PLACES;
}

export class ColorPalette {
    private colors: string[] = Constants.DEFAULT_COLORS;
    private host: IVisualHost | null = null;

    constructor(host?: IVisualHost) {
        this.host = host || null;
    }

    public getColor(index: number, seriesIdentityKey?: string): string {
        // Try to get theme color first if host is available
        if (this.host && this.host.colorPalette && seriesIdentityKey) {
            try {
                const themeColor = this.host.colorPalette.getColor(seriesIdentityKey);
                if (themeColor && themeColor.value) {
                    return themeColor.value;
                }
            } catch (e) {
                // Fallback to static palette if theme color fails
            }
        }
        
        return this.colors[index % this.colors.length];
    }

    public setColor(index: number, color: string): void {
        if (index < this.colors.length) {
            this.colors[index] = color;
        }
    }

    public getAllColors(): string[] {
        return [...this.colors];
    }

    public getColorObject(color: string): Fill {
        return {
            solid: {
                color: color
            }
        };
    }
}

export class TrendlineSettings {
    public style: TrendlineStyle = TrendlineStyle.Dashed;
    public color: string = "#666666";

    public getStrokeDashArray(): string {
        switch (this.style) {
            case TrendlineStyle.Dashed:
                return Constants.DASH_ARRAY_DASHED;
            case TrendlineStyle.Dotted:
                return Constants.DASH_ARRAY_DOTTED;
            case TrendlineStyle.Solid:
            default:
                return "";
        }
    }
}



export class VisualSettings {
    public chartSettings: ChartSettings = new ChartSettings();
    public labelSettings: LabelSettings = new LabelSettings();
    public tableSettings: TableSettings = new TableSettings();
    public valueFormat: ValueFormat = new ValueFormat();
    public colorPalette: ColorPalette = new ColorPalette();
    public trendlineSettings: TrendlineSettings = new TrendlineSettings();

    public static getDefault(): VisualSettings {
        return new VisualSettings();
    }

    public static parse(dataView: DataView): VisualSettings {
        const settings = new VisualSettings();
        if (!dataView || !dataView.metadata || !dataView.metadata.objects) {
            return settings;
        }

        const objects = dataView.metadata.objects;

        // Parse chart settings with type safety
        if (objects.chartSettings) {
            const chartTypeValue = objects.chartSettings.chartType as string;
            settings.chartSettings.chartType = VisualSettings.parseChartType(chartTypeValue);
            settings.chartSettings.showDataTable = VisualSettings.parseBoolean(objects.chartSettings.showDataTable, true);
            settings.chartSettings.showDataLabels = VisualSettings.parseBoolean(objects.chartSettings.showDataLabels, true);
        }

        // Parse label settings
        if (objects.labelSettings) {
            settings.labelSettings.fontSize = objects.labelSettings.fontSize as number || 12;
            const fontColorObj = objects.labelSettings.fontColor as Fill;
            settings.labelSettings.fontColor = fontColorObj?.solid?.color || "#000000";
        }

        // Parse table settings
        if (objects.tableSettings) {
            settings.tableSettings.fontSize = objects.tableSettings.fontSize as number || 11;
            const headerFillObj = objects.tableSettings.headerFill as Fill;
            settings.tableSettings.headerFill = headerFillObj?.solid?.color || "#f5f5f5";
            settings.tableSettings.zebraShading = objects.tableSettings.zebraShading as boolean ?? true;
        }

        // Parse value format with type safety
        if (objects.valueFormat) {
            const formatTypeValue = objects.valueFormat.formatType as string;
            settings.valueFormat.formatType = VisualSettings.parseFormatType(formatTypeValue);
            settings.valueFormat.decimalPlaces = VisualSettings.parseNumber(objects.valueFormat.decimalPlaces, Constants.DEFAULT_DECIMAL_PLACES);
        }

        // Parse trendline settings with type safety
        if (objects.trendlineSettings) {
            const trendlineStyleValue = objects.trendlineSettings.style as string;
            settings.trendlineSettings.style = VisualSettings.parseTrendlineStyle(trendlineStyleValue);
            const trendColorObj = objects.trendlineSettings.color as Fill;
            settings.trendlineSettings.color = trendColorObj?.solid?.color || "#666666";
        }

        // Parse color palette
        if (objects.colorPalette) {
            // Handle dynamic color assignments
            Object.keys(objects.colorPalette).forEach((key, index) => {
                const colorObj = objects.colorPalette[key] as Fill;
                if (key.startsWith('fill') && colorObj?.solid?.color) {
                    settings.colorPalette.setColor(index, colorObj.solid.color);
                }
            });
        }

        return settings;
    }

    // Type-safe parsing helper methods
    private static parseChartType(value: any): ChartType {
        if (typeof value === 'string') {
            switch (value.toLowerCase()) {
                case 'column':
                    return ChartType.Column;
                case 'stackedcolumn':
                    return ChartType.StackedColumn;
                case 'line':
                    return ChartType.Line;
                case 'combo':
                    return ChartType.Combo;
                default:
                    return ChartType.Column;
            }
        }
        return ChartType.Column;
    }

    private static parseFormatType(value: any): FormatType {
        if (typeof value === 'string') {
            switch (value.toLowerCase()) {
                case 'auto':
                    return FormatType.Auto;
                case 'number':
                    return FormatType.Number;
                case 'percentage':
                    return FormatType.Percentage;
                default:
                    return FormatType.Auto;
            }
        }
        return FormatType.Auto;
    }

    private static parseTrendlineStyle(value: any): TrendlineStyle {
        if (typeof value === 'string') {
            switch (value.toLowerCase()) {
                case 'dashed':
                    return TrendlineStyle.Dashed;
                case 'dotted':
                    return TrendlineStyle.Dotted;
                case 'solid':
                    return TrendlineStyle.Solid;
                default:
                    return TrendlineStyle.Dashed;
            }
        }
        return TrendlineStyle.Dashed;
    }

    private static parseBoolean(value: any, defaultValue: boolean): boolean {
        if (typeof value === 'boolean') {
            return value;
        }
        return defaultValue;
    }

    private static parseNumber(value: any, defaultValue: number): number {
        if (typeof value === 'number' && !isNaN(value)) {
            return value;
        }
        return defaultValue;
    }
}
