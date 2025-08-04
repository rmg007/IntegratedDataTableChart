import powerbi from "powerbi-visuals-api";
import IVisual = powerbi.extensibility.IVisual;
import VisualConstructorOptions = powerbi.extensibility.visual.VisualConstructorOptions;
import VisualUpdateOptions = powerbi.extensibility.visual.VisualUpdateOptions;
import EnumerateVisualObjectInstancesOptions = powerbi.EnumerateVisualObjectInstancesOptions;
import VisualObjectInstanceEnumeration = powerbi.VisualObjectInstanceEnumeration;
import "../styles/visual.less";
export declare class IntegratedDataTableChart implements IVisual {
    private target;
    private host;
    private settings;
    private chart;
    private dataTable;
    private chartContainer;
    private tableContainer;
    private colorPalette;
    private rtlSupport;
    private errorHandler;
    private visualGuid;
    constructor(options: VisualConstructorOptions);
    update(options: VisualUpdateOptions): void;
    private calculateTableHeight;
    private clear;
    enumerateObjectInstances(options: EnumerateVisualObjectInstancesOptions): VisualObjectInstanceEnumeration;
    private injectScopedStyles;
    showError(message: string, details?: string): void;
    clearError(): void;
    destroy(): void;
}
