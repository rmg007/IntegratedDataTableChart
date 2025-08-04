import powerbi from "powerbi-visuals-api";
import DataView = powerbi.DataView;
import Fill = powerbi.Fill;

export class ChartSettings {
    public chartType: string = "column";
    public showDataTable: boolean = true;
    public showDataLabels: boolean = true;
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
    public formatType: string = "auto";
    public decimalPlaces: number = 0;
}

export class ColorPalette {
    private colors: string[] = [
        "#5B9BD5", "#70AD47", "#FFC000", "#FF6B35", "#A5A5A5",
        "#4472C4", "#E7E6E6", "#264478", "#636363", "#997300"
    ];

    public getColor(index: number): string {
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
}

export class TrendlineSettings {
    public style: string = "none";
    public color: string = "#636363";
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

        // Parse chart settings
        if (objects.chartSettings) {
            settings.chartSettings.chartType = objects.chartSettings.chartType as string || "column";
            settings.chartSettings.showDataTable = objects.chartSettings.showDataTable as boolean ?? true;
            settings.chartSettings.showDataLabels = objects.chartSettings.showDataLabels as boolean ?? true;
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

        // Parse value format
        if (objects.valueFormat) {
            settings.valueFormat.formatType = objects.valueFormat.formatType as string || "auto";
            settings.valueFormat.decimalPlaces = objects.valueFormat.decimalPlaces as number || 0;
        }

        // Parse trendline settings
        if (objects.trendlineSettings) {
            settings.trendlineSettings.style = objects.trendlineSettings.style as string || "none";
            const trendColorObj = objects.trendlineSettings.color as Fill;
            settings.trendlineSettings.color = trendColorObj?.solid?.color || "#636363";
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
}
