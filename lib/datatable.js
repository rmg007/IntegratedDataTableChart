"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataTable = void 0;
const utils_1 = require("./utils");
const enums_1 = require("./enums");
class DataTable {
    constructor(container) {
        this.table = null;
        this.container = container;
    }
    render(options) {
        try {
            this.clearTable();
            if (!options.settings.showDataTable) {
                this.container.style.display = 'none';
                return;
            }
            this.container.style.display = 'block';
            const { data, settings, rtlSupport } = options;
            if (!data || !data.categories || !data.series || data.categories.length === 0) {
                this.renderNoDataMessage();
                return;
            }
            this.createTable(data, settings, rtlSupport);
            this.applyTableStyling(settings, rtlSupport);
        }
        catch (error) {
            console.error('DataTable rendering error:', error);
            this.renderErrorMessage(error instanceof Error ? error.message : 'Unknown error');
        }
    }
    createTable(data, settings, rtlSupport) {
        this.table = document.createElement('table');
        this.table.className = `${enums_1.Constants.CSS_PREFIX}-data-table`;
        // Create header
        const thead = document.createElement('thead');
        const headerRow = document.createElement('tr');
        // Category column header
        const categoryHeader = document.createElement('th');
        categoryHeader.textContent = 'Category';
        categoryHeader.className = `${enums_1.Constants.CSS_PREFIX}-category-header`;
        headerRow.appendChild(categoryHeader);
        // Series headers with color indicators
        data.series.forEach((series, index) => {
            const seriesHeader = document.createElement('th');
            seriesHeader.className = `${enums_1.Constants.CSS_PREFIX}-series-header`;
            // Create color indicator
            const colorIndicator = document.createElement('span');
            colorIndicator.className = `${enums_1.Constants.CSS_PREFIX}-color-indicator`;
            colorIndicator.style.backgroundColor = series.color;
            colorIndicator.style.display = 'inline-block';
            colorIndicator.style.width = '12px';
            colorIndicator.style.height = '12px';
            colorIndicator.style.marginRight = rtlSupport.isRTLMode() ? '0' : '8px';
            colorIndicator.style.marginLeft = rtlSupport.isRTLMode() ? '8px' : '0';
            colorIndicator.style.borderRadius = '2px';
            colorIndicator.style.verticalAlign = 'middle';
            if (rtlSupport.isRTLMode()) {
                seriesHeader.appendChild(document.createTextNode(series.name));
                seriesHeader.appendChild(colorIndicator);
            }
            else {
                seriesHeader.appendChild(colorIndicator);
                seriesHeader.appendChild(document.createTextNode(series.name));
            }
            headerRow.appendChild(seriesHeader);
        });
        thead.appendChild(headerRow);
        this.table.appendChild(thead);
        // Create body
        const tbody = document.createElement('tbody');
        data.categories.forEach((category, categoryIndex) => {
            const row = document.createElement('tr');
            row.className = categoryIndex % 2 === 0 ?
                `${enums_1.Constants.CSS_PREFIX}-row-even` :
                `${enums_1.Constants.CSS_PREFIX}-row-odd`;
            // Category cell
            const categoryCell = document.createElement('td');
            categoryCell.textContent = category;
            categoryCell.className = `${enums_1.Constants.CSS_PREFIX}-category-cell`;
            row.appendChild(categoryCell);
            // Value cells
            data.series.forEach((series, seriesIndex) => {
                const valueCell = document.createElement('td');
                const value = series.values[categoryIndex];
                valueCell.textContent = (0, utils_1.formatValue)(value, settings.valueFormat);
                valueCell.className = `${enums_1.Constants.CSS_PREFIX}-value-cell`;
                // Add subtle color accent for first column cells to match series
                if (seriesIndex === 0) {
                    valueCell.style.borderLeft = `3px solid ${series.color}`;
                }
                row.appendChild(valueCell);
            });
            tbody.appendChild(row);
        });
        this.table.appendChild(tbody);
        this.container.appendChild(this.table);
    }
    applyTableStyling(settings, rtlSupport) {
        if (!this.table)
            return;
        // Apply RTL direction
        this.table.style.direction = rtlSupport.getDirection();
        // Base table styles
        this.table.style.width = '100%';
        this.table.style.borderCollapse = 'collapse';
        this.table.style.fontSize = `${settings.tableFontSize}px`;
        this.table.style.fontFamily = 'Segoe UI, Arial, sans-serif';
        this.table.style.backgroundColor = '#ffffff';
        this.table.style.border = '1px solid #e0e0e0';
        // Header styling
        const headers = this.table.querySelectorAll('th');
        headers.forEach((header) => {
            const headerElement = header;
            headerElement.style.backgroundColor = settings.headerFill || '#f8f9fa';
            headerElement.style.color = '#333333';
            headerElement.style.fontWeight = 'bold';
            headerElement.style.padding = '8px 12px';
            headerElement.style.borderBottom = '2px solid #e0e0e0';
            headerElement.style.borderRight = '1px solid #e0e0e0';
            headerElement.style.textAlign = rtlSupport.getTextAlign();
        });
        // Row styling
        const evenRows = this.table.querySelectorAll(`.${enums_1.Constants.CSS_PREFIX}-row-even`);
        const oddRows = this.table.querySelectorAll(`.${enums_1.Constants.CSS_PREFIX}-row-odd`);
        evenRows.forEach((row) => {
            row.style.backgroundColor = '#ffffff';
        });
        oddRows.forEach((row) => {
            row.style.backgroundColor = settings.zebraShade || '#f8f9fa';
        });
        // Cell styling
        const cells = this.table.querySelectorAll('td');
        cells.forEach((cell) => {
            const cellElement = cell;
            cellElement.style.padding = '6px 12px';
            cellElement.style.borderBottom = '1px solid #e0e0e0';
            cellElement.style.borderRight = '1px solid #e0e0e0';
            cellElement.style.textAlign = rtlSupport.getTextAlign();
        });
        // Category cells styling
        const categoryCells = this.table.querySelectorAll(`.${enums_1.Constants.CSS_PREFIX}-category-cell`);
        categoryCells.forEach((cell) => {
            const cellElement = cell;
            cellElement.style.fontWeight = '500';
            cellElement.style.backgroundColor = '#fafafa';
        });
        // Value cells styling
        const valueCells = this.table.querySelectorAll(`.${enums_1.Constants.CSS_PREFIX}-value-cell`);
        valueCells.forEach((cell) => {
            const cellElement = cell;
            cellElement.style.textAlign = rtlSupport.isRTLMode() ? 'left' : 'right';
            cellElement.style.fontVariantNumeric = 'tabular-nums';
        });
        // Hover effects
        const rows = this.table.querySelectorAll('tbody tr');
        rows.forEach((row) => {
            const rowElement = row;
            rowElement.addEventListener('mouseenter', () => {
                rowElement.style.backgroundColor = '#e3f2fd';
                rowElement.style.transition = 'background-color 0.2s ease';
            });
            rowElement.addEventListener('mouseleave', () => {
                const isEven = rowElement.classList.contains(`${enums_1.Constants.CSS_PREFIX}-row-even`);
                rowElement.style.backgroundColor = isEven ? '#ffffff' : (settings.zebraShade || '#f8f9fa');
            });
        });
    }
    renderNoDataMessage() {
        this.container.innerHTML = `
            <div style="
                display: flex;
                align-items: center;
                justify-content: center;
                height: 100px;
                color: #666;
                font-size: 14px;
                font-family: Segoe UI, Arial, sans-serif;
            ">
                No data available for table
            </div>
        `;
    }
    renderErrorMessage(message) {
        this.container.innerHTML = `
            <div style="
                display: flex;
                align-items: center;
                justify-content: center;
                height: 100px;
                color: #d73527;
                font-size: 14px;
                font-family: Segoe UI, Arial, sans-serif;
            ">
                Table Error: ${message}
            </div>
        `;
    }
    clearTable() {
        this.container.innerHTML = '';
        this.table = null;
    }
    destroy() {
        this.clearTable();
    }
    exportToCSV(data) {
        if (!data || !data.categories || !data.series) {
            return '';
        }
        const rows = [];
        // Header row
        const headers = ['Category', ...data.series.map(s => s.name)];
        rows.push(headers.map(h => `"${h}"`).join(','));
        // Data rows
        data.categories.forEach((category, index) => {
            const row = [category, ...data.series.map(s => s.values[index] || 0)];
            rows.push(row.map(v => `"${v}"`).join(','));
        });
        return rows.join('\n');
    }
    getTableData(data) {
        if (!data || !data.categories || !data.series) {
            return [];
        }
        return data.categories.map((category, index) => {
            const row = { Category: category };
            data.series.forEach(series => {
                row[series.name] = series.values[index] || 0;
            });
            return row;
        });
    }
}
exports.DataTable = DataTable;
//# sourceMappingURL=datatable.js.map