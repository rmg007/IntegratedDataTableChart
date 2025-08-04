export declare class DataTable {
    private container;
    private colorScale;
    constructor(container: HTMLElement);
    update(options: any): void;
    private renderTable;
    private formatValue;
    clear(): void;
    destroy(): void;
}
