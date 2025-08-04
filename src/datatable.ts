import { VisualSettings } from "./settings";
import { ChartData } from "./utils";
import { FormatType, Constants } from "./enums";

export interface DataTableUpdateOptions {
    data: ChartData;
    settings: VisualSettings;
    width: number;
    chartWidth: number;
    chartMargins: { top: number; right: number; bottom: number; left: number };
}

export class DataTable {
    private container: HTMLElement;
    private table: HTMLTableElement | null = null;

    constructor(container: HTMLElement) {
        this.container = container;
    }

    public update(options: DataTableUpdateOptions): void {
        this.clear();

        const { data, settings, width, chartWidth, chartMargins } = options;

        // Create table element
        this.table = document.createElement("table");
        this.table.className = "data-table";
        this.table.setAttribute("role", "table");
        this.table.setAttribute("aria-label", "Chart data table");

        // Apply table styles
        this.applyTableStyles(settings, width, chartWidth, chartMargins);

        // Create table structure
        this.createTableHeader(data, settings);
        this.createTableBody(data, settings);

        this.container.appendChild(this.table);
    }

    private applyTableStyles(
        settings: VisualSettings, 
        containerWidth: number, 
        chartWidth: number, 
        chartMargins: { top: number; right: number; bottom: number; left: number }
    ): void {
        if (!this.table) return;

        const fontSize = settings.tableSettings.fontSize;
        const headerFill = settings.tableSettings.headerFill;

        // Calculate table positioning to align with chart
        const tableLeft = chartMargins.left;
        const tableWidth = chartWidth;

        this.table.style.position = "relative";
        this.table.style.left = `${tableLeft}px`;
        this.table.style.width = `${tableWidth}px`;
        this.table.style.fontSize = `${fontSize}px`;
        this.table.style.borderCollapse = "collapse";
        this.table.style.marginTop = "10px";
        this.table.style.fontFamily = "Segoe UI, Arial, sans-serif";

        // Add CSS for grid layout
        this.addTableCSS(settings);
    }

    private addTableCSS(settings: VisualSettings): void {
        // Create or update style element
        let styleElement = document.querySelector("#data-table-styles") as HTMLStyleElement;
        if (!styleElement) {
            styleElement = document.createElement("style");
            styleElement.id = "data-table-styles";
            document.head.appendChild(styleElement);
        }

        const zebraShading = settings.tableSettings.zebraShading;
        const headerFill = settings.tableSettings.headerFill;

        styleElement.textContent = `
            .data-table {
                border: 1px solid #d0d0d0;
                width: 100%;
            }
            
            .data-table th,
            .data-table td {
                border: 1px solid #d0d0d0;
                padding: 6px 8px;
                text-align: center;
                vertical-align: middle;
            }
            
            .data-table th {
                background-color: ${headerFill};
                font-weight: bold;
                border-bottom: 2px solid #d0d0d0;
            }
            
            .data-table .series-header {
                text-align: left;
                font-weight: bold;
            }
            
            .data-table .category-cell {
                background-color: #fafafa;
                font-weight: 500;
            }
            
            ${zebraShading ? `
            .data-table tbody tr:nth-child(even) {
                background-color: #f9f9f9;
            }
            ` : ''}
            
            @media (prefers-contrast: high) {
                .data-table {
                    border-color: #000000;
                }
                
                .data-table th,
                .data-table td {
                    border-color: #000000;
                }
                
                .data-table th {
                    background-color: #ffffff;
                    color: #000000;
                }
            }
        `;
    }

    private createTableHeader(data: ChartData, settings: VisualSettings): void {
        if (!this.table) return;

        const thead = document.createElement("thead");
        const headerRow = document.createElement("tr");

        // First column header (empty for series names)
        const firstHeader = document.createElement("th");
        firstHeader.textContent = "";
        firstHeader.className = "series-header";
        headerRow.appendChild(firstHeader);

        // Category headers (aligned with chart categories)
        data.categories.forEach(category => {
            const th = document.createElement("th");
            th.textContent = category;
            th.className = "category-header";
            headerRow.appendChild(th);
        });

        thead.appendChild(headerRow);
        this.table.appendChild(thead);
    }

    private createTableBody(data: ChartData, settings: VisualSettings): void {
        if (!this.table) return;

        const tbody = document.createElement("tbody");

        // Create a row for each series
        data.series.forEach((series, seriesIndex) => {
            const row = document.createElement("tr");

            // Series name cell with matching color
            const seriesCell = document.createElement("td");
            seriesCell.textContent = series.name;
            seriesCell.className = "series-header";
            
            // Apply series color as background
            const seriesColor = settings.colorPalette.getColor(seriesIndex);
            seriesCell.style.backgroundColor = this.adjustColorOpacity(seriesColor, 0.1);
            seriesCell.style.borderLeft = `4px solid ${seriesColor}`;
            
            row.appendChild(seriesCell);

            // Value cells (aligned with chart categories)
            series.values.forEach((value, valueIndex) => {
                const valueCell = document.createElement("td");
                valueCell.textContent = this.formatValue(value, settings);
                valueCell.className = "value-cell";
                
                // Add data attributes for testing/alignment
                valueCell.setAttribute("data-category", data.categories[valueIndex]);
                valueCell.setAttribute("data-series", series.name);
                valueCell.setAttribute("data-value", value.toString());
                
                row.appendChild(valueCell);
            });

            tbody.appendChild(row);
        });

        this.table.appendChild(tbody);
    }

    private formatValue(value: number, settings: VisualSettings): string {
        const formatType = settings.valueFormat.formatType;
        const decimalPlaces = settings.valueFormat.decimalPlaces;

        switch (formatType) {
            case FormatType.Percentage:
                return `${(value * 100).toFixed(decimalPlaces)}%`;
            case FormatType.Number:
                return value.toLocaleString(undefined, { 
                    minimumFractionDigits: decimalPlaces,
                    maximumFractionDigits: decimalPlaces 
                });
            case FormatType.Auto:
            default:
                if (value % 1 === 0) {
                    return value.toLocaleString();
                } else {
                    return value.toLocaleString(undefined, { 
                        minimumFractionDigits: 0,
                        maximumFractionDigits: Math.min(decimalPlaces || 2, 2)
                    });
                }
        }
    }

    private adjustColorOpacity(color: string, opacity: number): string {
        // Convert hex to rgba with opacity
        const hex = color.replace('#', '');
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    }

    public clear(): void {
        if (this.table) {
            this.table.remove();
            this.table = null;
        }
    }

    public destroy(): void {
        this.clear();
        
        // Remove style element
        const styleElement = document.querySelector("#data-table-styles");
        if (styleElement) {
            styleElement.remove();
        }
    }
}
