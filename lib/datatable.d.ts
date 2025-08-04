interface ChartSeries {
    name: string;
    values: number[];
}
interface ChartData {
    categories: string[];
    series: ChartSeries[];
}
interface ChartSettings {
    fontSize?: number;
    headerFill?: string;
    zebraShading?: boolean;
    formatType?: string;
    decimalPlaces?: number;
}
export declare class DataTable {
    private container;
    constructor(container: HTMLElement);
    update(options: {
        data: ChartData;
        settings: ChartSettings;
        colors: string[];
        isRTL: boolean;
    }): void;
    private renderTable;
    clear(): void;
    destroy(): void;
}
export {};
