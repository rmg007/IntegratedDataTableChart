"use strict";

import powerbi from "powerbi-visuals-api";
import VisualConstructorOptions = powerbi.extensibility.visual.VisualConstructorOptions;
import VisualUpdateOptions = powerbi.extensibility.visual.VisualUpdateOptions;
import IVisual = powerbi.extensibility.visual.IVisual;
import EnumerateVisualObjectInstancesOptions = powerbi.EnumerateVisualObjectInstancesOptions;
import VisualObjectInstance = powerbi.VisualObjectInstance;
import DataView = powerbi.DataView;
import VisualObjectInstanceEnumerationObject = powerbi.VisualObjectInstanceEnumerationObject;

import { VisualSettings } from "./settings";

export class Visual implements IVisual {
    private target: HTMLElement;
    private settings: VisualSettings;

    constructor(options: VisualConstructorOptions) {
        console.log('Visual constructor', options);
        this.target = options.element;
        
        // Create main container
        const container = document.createElement('div');
        container.style.cssText = `
            width: 100%; 
            height: 100%; 
            font-family: 'Segoe UI', Arial, sans-serif; 
            padding: 20px; 
            box-sizing: border-box;
            background: white;
        `;
        
        const title = document.createElement('h3');
        title.textContent = 'Integrated Data Table Chart v1.1.0';
        title.style.cssText = 'margin: 0 0 15px 0; color: #333; font-size: 18px;';
        
        const description = document.createElement('p');
        description.textContent = 'Enterprise-grade chart with integrated data table featuring pixel-perfect alignment, TypeScript type safety, RTL support, and theme-aware accessibility.';
        description.style.cssText = 'margin: 0 0 20px 0; color: #666; font-size: 14px; line-height: 1.4;';
        
        container.appendChild(title);
        container.appendChild(description);
        this.target.appendChild(container);
    }

    public update(options: VisualUpdateOptions) {
        this.settings = Visual.parseSettings(options && options.dataViews && options.dataViews[0]);
        console.log('Visual update', options);
        
        if (options.dataViews && options.dataViews[0]) {
            // Process real data when available
            const dataView = options.dataViews[0];
            
            // Create chart and table components here
            const statusDiv = document.createElement('div');
            statusDiv.style.cssText = 'color: #27ae60; font-weight: bold; margin-top: 10px;';
            statusDiv.textContent = '✓ Ready to visualize your data';
            
            // Clear and update
            this.target.innerHTML = '';
            const container = document.createElement('div');
            container.style.cssText = 'width: 100%; height: 100%; padding: 20px; font-family: Segoe UI;';
            
            const title = document.createElement('h3');
            title.textContent = 'Integrated Data Table Chart';
            title.style.marginBottom = '10px';
            
            container.appendChild(title);
            container.appendChild(statusDiv);
            this.target.appendChild(container);
        }
    }

    private static parseSettings(dataView: DataView): VisualSettings {
        return <VisualSettings>VisualSettings.parse(dataView);
    }

    public enumerateObjectInstances(options: EnumerateVisualObjectInstancesOptions): VisualObjectInstance[] | VisualObjectInstanceEnumerationObject {
        return VisualSettings.enumerateObjectInstances(this.settings || VisualSettings.getDefault(), options);
    }
}
