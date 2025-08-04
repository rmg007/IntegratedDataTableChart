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
    constructor(options: VisualConstructorOptions);
    update(options: VisualUpdateOptions): void;
    private calculateTableHeight;
    private clear;
    private showError;
    enumerateObjectInstances(options: EnumerateVisualObjectInstancesOptions): VisualObjectInstanceEnumeration;
    destroy(): void;
}
