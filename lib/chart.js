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
exports.Chart = void 0;
const d3 = __importStar(require("d3"));
class Chart {
    constructor(container) {
        this.container = container;
        this.width = 0;
        this.height = 0;
        this.margins = { left: 60, right: 20, top: 20, bottom: 60 };
        this.initializeSVG();
    }
    initializeSVG() {
        this.svg = d3.select(this.container)
            .append('svg')
            .attr('class', 'chart-svg');
        this.chartGroup = this.svg.append('g')
            .attr('transform', `translate(${this.margins.left},${this.margins.top})`);
    }
    update(options) {
        const { data, settings, width, height } = options;
        this.chartData = data;
        this.width = width;
        this.height = height;
        // Set up color scale for series
        this.colorScale = d3.scaleOrdinal()
            .domain(data.series.map((d) => d.name))
            .range(['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd', '#8c564b']);
        this.renderChart(data, settings);
    }
    renderChart(data, settings) {
        // Clear previous chart
        this.chartGroup.selectAll("*").remove();
        // Update SVG dimensions
        this.svg
            .attr('width', this.width)
            .attr('height', this.height);
        const chartWidth = this.width - this.margins.left - this.margins.right;
        const chartHeight = this.height - this.margins.top - this.margins.bottom;
        // Create scales
        const xScale = d3.scaleBand()
            .domain(data.categories)
            .range([0, chartWidth])
            .padding(0.1);
        const maxValue = Math.max(...data.series.flatMap((series) => series.values));
        const yScale = d3.scaleLinear()
            .domain([0, maxValue || 100])
            .nice()
            .range([chartHeight, 0]);
        // Create axes
        this.chartGroup.append('g')
            .attr('class', 'x-axis')
            .attr('transform', `translate(0,${chartHeight})`)
            .call(d3.axisBottom(xScale));
        this.chartGroup.append('g')
            .attr('class', 'y-axis')
            .call(d3.axisLeft(yScale));
        // Create grouped bar chart
        const seriesWidth = xScale.bandwidth() / data.series.length;
        data.series.forEach((series, seriesIndex) => {
            this.chartGroup.selectAll(`.bar-series-${seriesIndex}`)
                .data(series.values)
                .enter()
                .append('rect')
                .attr('class', `bar-series-${seriesIndex}`)
                .attr('x', (d, i) => (xScale(data.categories[i]) || 0) + seriesIndex * seriesWidth)
                .attr('y', (d) => yScale(d))
                .attr('width', seriesWidth)
                .attr('height', (d) => chartHeight - yScale(d))
                .attr('fill', this.colorScale(series.name))
                .attr('stroke', '#fff')
                .attr('stroke-width', 1);
            // Add value labels on bars
            if (settings?.chartSettings?.showDataLabels) {
                this.chartGroup.selectAll(`.label-series-${seriesIndex}`)
                    .data(series.values)
                    .enter()
                    .append('text')
                    .attr('class', `label-series-${seriesIndex}`)
                    .attr('x', (d, i) => (xScale(data.categories[i]) || 0) + seriesIndex * seriesWidth + seriesWidth / 2)
                    .attr('y', (d) => yScale(d) - 5)
                    .attr('text-anchor', 'middle')
                    .style('font-size', '12px')
                    .style('fill', '#333')
                    .text((d) => d);
            }
        });
    }
    getChartWidth() {
        return this.width;
    }
    getMargins() {
        return this.margins;
    }
    getSeriesCount() {
        return this.chartData?.series?.length || 0;
    }
    getSeriesColors() {
        if (!this.chartData?.series)
            return [];
        return this.chartData.series.map((series) => this.colorScale(series.name));
    }
    clear() {
        while (this.container.firstChild) {
            this.container.removeChild(this.container.firstChild);
        }
        this.initializeSVG();
    }
    destroy() {
        this.clear();
    }
}
exports.Chart = Chart;
//# sourceMappingURL=chart.js.map