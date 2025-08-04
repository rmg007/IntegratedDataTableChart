import { ChartData } from "./utils";
import { VisualSettings } from "./settings";
import { RTLSupport } from "./rtl-support";
export interface DataTableOptions {
    data: ChartData;
    settings: VisualSettings;
    width: number;
    height: number;
    rtlSupport: RTLSupport;
}
export declare class DataTable {
    private container;
    private table;
    constructor(container: HTMLDivElement);
    render(options: DataTableOptions): void;
    private createTable;
    private applyTableStyling;
    private renderNoDataMessage;
    private renderErrorMessage;
    private clearTable;
    destroy(): void;
    exportToCSV(data: ChartData): string;
    getTableData(data: ChartData): any[];
}
