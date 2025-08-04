import { VisualSettings } from "./settings";
import { ChartData } from "./utils";
export interface DataTableUpdateOptions {
    data: ChartData;
    settings: VisualSettings;
    width: number;
    chartWidth: number;
    chartMargins: {
        top: number;
        right: number;
        bottom: number;
        left: number;
    };
}
export declare class DataTable {
    private container;
    private table;
    constructor(container: HTMLElement);
    update(options: DataTableUpdateOptions): void;
    private applyTableStyles;
    private addTableCSS;
    private createTableHeader;
    private createTableBody;
    private formatValue;
    private adjustColorOpacity;
    clear(): void;
    destroy(): void;
}
