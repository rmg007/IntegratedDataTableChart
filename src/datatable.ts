import { Constants } from './enums';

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

export class DataTable {
    constructor(private container: HTMLElement) {}
    
    update(options: {
        data: ChartData;
        settings: ChartSettings;
        colors: string[];
        isRTL: boolean;
    }): void {
        this.clear();
        
        if (!options.data || !options.data.categories || options.data.categories.length === 0) {
            return;
        }
        
        this.renderTable(options.data, options.settings, options.colors, options.isRTL);
    }
    
    private renderTable(data: ChartData, settings: ChartSettings, colors: string[], isRTL: boolean): void {
        const table = document.createElement('table');
        table.className = `${Constants.CSS_PREFIX}-data-table`;
        table.style.width = '100%';
        table.style.borderCollapse = 'collapse';
        table.style.fontSize = `${settings.fontSize || 10}px`;
        table.style.direction = isRTL ? 'rtl' : 'ltr';
        
        // Create header
        const thead = document.createElement('thead');
        const headerRow = document.createElement('tr');
        headerRow.style.backgroundColor = settings.headerFill || '#f0f0f0';
        
        // Category header
        const categoryHeader = document.createElement('th');
        categoryHeader.textContent = 'Category';
        categoryHeader.style.padding = '8px';
        categoryHeader.style.border = '1px solid #ddd';
        categoryHeader.style.textAlign = isRTL ? 'right' : 'left';
        headerRow.appendChild(categoryHeader);
        
        // Series headers with colored legends
        data.series.forEach((series: ChartSeries, index: number) => {
            const seriesHeader = document.createElement('th');
            seriesHeader.style.padding = '8px';
            seriesHeader.style.border = '1px solid #ddd';
            seriesHeader.style.textAlign = 'center';
            
            // Create header content with colored legend
            const headerContent = document.createElement('div');
            headerContent.style.display = 'flex';
            headerContent.style.alignItems = 'center';
            headerContent.style.justifyContent = 'center';
            headerContent.style.gap = '6px';
            
            // Colored legend indicator
            const colorIndicator = document.createElement('div');
            colorIndicator.style.width = '12px';
            colorIndicator.style.height = '12px';
            colorIndicator.style.backgroundColor = colors[index % colors.length];
            colorIndicator.style.borderRadius = '2px';
            colorIndicator.style.flexShrink = '0';
            
            // Series name
            const seriesName = document.createElement('span');
            seriesName.textContent = series.name;
            
            if (isRTL) {
                headerContent.appendChild(seriesName);
                headerContent.appendChild(colorIndicator);
            } else {
                headerContent.appendChild(colorIndicator);
                headerContent.appendChild(seriesName);
            }
            
            seriesHeader.appendChild(headerContent);
            headerRow.appendChild(seriesHeader);
        });
        
        thead.appendChild(headerRow);
        table.appendChild(thead);
        
        // Create body
        const tbody = document.createElement('tbody');
        
        data.categories.forEach((category: string, categoryIndex: number) => {
            const row = document.createElement('tr');
            
            // Apply zebra shading if enabled
            if (settings.zebraShading && categoryIndex % 2 === 1) {
                row.style.backgroundColor = '#f9f9f9';
            }
            
            // Category cell
            const categoryCell = document.createElement('td');
            categoryCell.textContent = category;
            categoryCell.style.padding = '8px';
            categoryCell.style.border = '1px solid #ddd';
            categoryCell.style.fontWeight = 'bold';
            categoryCell.style.textAlign = isRTL ? 'right' : 'left';
            row.appendChild(categoryCell);
            
            // Data cells
            data.series.forEach((series: ChartSeries, seriesIndex: number) => {
                const dataCell = document.createElement('td');
                const value = series.values[categoryIndex];
                
                // Format the value based on settings
                let formattedValue = '';
                if (value !== undefined && value !== null) {
                    if (settings.formatType === 'currency') {
                        formattedValue = new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: 'USD',
                            minimumFractionDigits: settings.decimalPlaces || 0,
                            maximumFractionDigits: settings.decimalPlaces || 0
                        }).format(value);
                    } else if (settings.formatType === 'percentage') {
                        formattedValue = new Intl.NumberFormat('en-US', {
                            style: 'percent',
                            minimumFractionDigits: settings.decimalPlaces || 0,
                            maximumFractionDigits: settings.decimalPlaces || 0
                        }).format(value / 100);
                    } else {
                        formattedValue = new Intl.NumberFormat('en-US', {
                            minimumFractionDigits: settings.decimalPlaces || 0,
                            maximumFractionDigits: settings.decimalPlaces || 0
                        }).format(value);
                    }
                } else {
                    formattedValue = '0';
                }
                
                dataCell.textContent = formattedValue;
                dataCell.style.padding = '8px';
                dataCell.style.border = '1px solid #ddd';
                dataCell.style.textAlign = 'right';
                
                // Add subtle color hint to match the series color
                dataCell.style.borderLeft = `3px solid ${colors[seriesIndex % colors.length]}`;
                
                row.appendChild(dataCell);
            });
            
            tbody.appendChild(row);
        });
        
        table.appendChild(tbody);
        this.container.appendChild(table);
    }
    
    clear(): void {
        while (this.container.firstChild) {
            this.container.removeChild(this.container.firstChild);
        }
    }
    
    destroy(): void {
        this.clear();
    }
}