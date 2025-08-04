"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataTable = void 0;
const d3 = __importStar(require("d3"));
class DataTable {
    constructor(container) {
        this.container = container;
    }
    update(options) {
        const { data, settings, width } = options;
        // Set up color scale to match chart
        this.colorScale = d3.scaleOrdinal()
            .domain(data.series.map((d) => d.name))
            .range(['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd', '#8c564b']);
        this.renderTable(data, settings, width);
    }
    renderTable(data, settings, width) {
        this.clear();
        // Create table element
        const table = document.createElement('table');
        table.className = 'data-table';
        table.style.width = '100%';
        table.style.borderCollapse = 'collapse';
        table.style.marginTop = '10px';
        table.style.fontFamily = 'Segoe UI, Arial, sans-serif';
        table.style.fontSize = `${settings?.tableSettings?.fontSize || 11}px`;
        // Create header row
        const headerRow = document.createElement('tr');
        headerRow.style.backgroundColor = settings?.tableSettings?.headerFill || '#f0f0f0';
        headerRow.style.fontWeight = 'bold';
        // Series name header
        const seriesHeader = document.createElement('th');
        seriesHeader.textContent = 'Series';
        seriesHeader.style.padding = '8px';
        seriesHeader.style.border = '1px solid #ddd';
        seriesHeader.style.textAlign = 'left';
        headerRow.appendChild(seriesHeader);
        // Category headers
        data.categories.forEach((category) => {
            const categoryHeader = document.createElement('th');
            categoryHeader.textContent = category;
            categoryHeader.style.padding = '8px';
            categoryHeader.style.border = '1px solid #ddd';
            categoryHeader.style.textAlign = 'center';
            headerRow.appendChild(categoryHeader);
        });
        table.appendChild(headerRow);
        // Create data rows with colored legends
        data.series.forEach((series, seriesIndex) => {
            const row = document.createElement('tr');
            // Apply zebra striping if enabled
            if (settings?.tableSettings?.zebraShading && seriesIndex % 2 === 1) {
                row.style.backgroundColor = '#f9f9f9';
            }
            // Series name cell with colored legend
            const seriesCell = document.createElement('td');
            seriesCell.style.padding = '8px';
            seriesCell.style.border = '1px solid #ddd';
            seriesCell.style.fontWeight = 'bold';
            // Create colored legend box
            const legendBox = document.createElement('span');
            legendBox.style.display = 'inline-block';
            legendBox.style.width = '12px';
            legendBox.style.height = '12px';
            legendBox.style.backgroundColor = this.colorScale(series.name);
            legendBox.style.marginRight = '8px';
            legendBox.style.verticalAlign = 'middle';
            legendBox.style.border = '1px solid #ccc';
            seriesCell.appendChild(legendBox);
            seriesCell.appendChild(document.createTextNode(series.name));
            row.appendChild(seriesCell);
            // Value cells
            series.values.forEach((value) => {
                const valueCell = document.createElement('td');
                valueCell.textContent = this.formatValue(value, settings);
                valueCell.style.padding = '8px';
                valueCell.style.border = '1px solid #ddd';
                valueCell.style.textAlign = 'right';
                row.appendChild(valueCell);
            });
            table.appendChild(row);
        });
        this.container.appendChild(table);
    }
    formatValue(value, settings) {
        if (settings?.valueFormat?.formatType === 'Percent') {
            return `${(value * 100).toFixed(settings?.valueFormat?.decimalPlaces || 1)}%`;
        }
        else if (settings?.valueFormat?.formatType === 'Number') {
            return value.toFixed(settings?.valueFormat?.decimalPlaces || 0);
        }
        return value.toLocaleString();
    }
    clear() {
        while (this.container.firstChild) {
            this.container.removeChild(this.container.firstChild);
        }
    }
    destroy() {
        this.clear();
    }
}
exports.DataTable = DataTable;
//# sourceMappingURL=datatable.js.map