"use strict";

import { dataViewObjectsParser } from "powerbi-visuals-utils-dataviewutils";
import DataViewObjectsParser = dataViewObjectsParser.DataViewObjectsParser;

export class VisualSettings extends DataViewObjectsParser {
    public chartSettings: chartSettings = new chartSettings();
}

export class chartSettings {
    public chartType: string = "column";
    public showDataTable: boolean = true;
    public showDataLabels: boolean = true;
}
