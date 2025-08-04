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
const enums_1 = require("./enums");
class Chart {
    constructor(container) {
        this.margins = { top: 40, right: 30, bottom: 60, left: 60 };
        this.chartWidth = 0;
        this.chartHeight = 0;
        this.data = null;
        this.settings = null;
        this.container = container;
        this.initializeSVG();
    }
    initializeSVG() {
        this.svg = d3.select(this.container)
            .append("svg")
            .attr("class", "chart-svg")
            .attr("role", "img")
            .attr("aria-label", "Integrated Data Table Chart");
        this.chartGroup = this.svg.append("g")
            .attr("class", "chart-group");
    }
    update(options) {
        this.data = options.data;
        this.settings = options.settings;
        // Calculate dimensions
        this.chartWidth = options.width - this.margins.left - this.margins.right;
        this.chartHeight = options.height - this.margins.top - this.margins.bottom;
        // Update SVG size
        this.svg
            .attr("width", options.width)
            .attr("height", options.height);
        this.chartGroup
            .attr("transform", `translate(${this.margins.left}, ${this.margins.top})`);
        // Clear previous content
        this.chartGroup.selectAll("*").remove();
        // Render based on chart type
        switch (this.settings.chartSettings.chartType) {
            case enums_1.ChartType.Column:
                this.renderColumnChart();
                break;
            case enums_1.ChartType.StackedColumn:
                this.renderStackedColumnChart();
                break;
            case enums_1.ChartType.Line:
                this.renderLineChart();
                break;
            case enums_1.ChartType.Combo:
                this.renderComboChart();
                break;
        }
        // Add trendline if enabled
        if (this.settings.trendlineSettings.style !== enums_1.TrendlineStyle.Solid &&
            (this.settings.chartSettings.chartType === enums_1.ChartType.Line || this.settings.chartSettings.chartType === enums_1.ChartType.Combo)) {
            this.renderTrendline();
        }
    }
    renderColumnChart() {
        if (!this.data || !this.settings)
            return;
        const xScale = d3.scaleBand()
            .domain(this.data.categories)
            .range([0, this.chartWidth])
            .padding(0.1);
        const yScale = d3.scaleLinear()
            .domain([0, d3.max(this.data.series, s => d3.max(s.values)) || 0])
            .range([this.chartHeight, 0]);
        // Create sub-scale for grouped bars
        const xSubScale = d3.scaleBand()
            .domain(this.data.series.map((_, i) => i.toString()))
            .range([0, xScale.bandwidth()])
            .padding(0.05);
        // Draw bars
        this.data.series.forEach((series, seriesIndex) => {
            const bars = this.chartGroup.selectAll(`.bar-series-${seriesIndex}`)
                .data(series.values)
                .enter()
                .append("rect")
                .attr("class", `bar-series-${seriesIndex}`)
                .attr("x", (d, i) => (xScale(this.data.categories[i]) || 0) + (xSubScale(seriesIndex.toString()) || 0))
                .attr("y", d => yScale(d))
                .attr("width", xSubScale.bandwidth())
                .attr("height", d => this.chartHeight - yScale(d))
                .attr("fill", this.settings.colorPalette.getColor(seriesIndex))
                .attr("stroke", "#ffffff")
                .attr("stroke-width", 1);
            // Add data labels if enabled
            if (this.settings.chartSettings.showDataLabels) {
                this.chartGroup.selectAll(`.label-series-${seriesIndex}`)
                    .data(series.values)
                    .enter()
                    .append("text")
                    .attr("class", `label-series-${seriesIndex}`)
                    .attr("x", (d, i) => (xScale(this.data.categories[i]) || 0) + (xSubScale(seriesIndex.toString()) || 0) + xSubScale.bandwidth() / 2)
                    .attr("y", d => yScale(d) - 4)
                    .attr("text-anchor", "middle")
                    .attr("font-size", `${this.settings.labelSettings.fontSize}px`)
                    .attr("fill", this.settings.labelSettings.fontColor)
                    .text(d => this.formatValue(d));
            }
        });
        this.drawAxes(xScale, yScale);
    }
    renderStackedColumnChart() {
        if (!this.data || !this.settings)
            return;
        const xScale = d3.scaleBand()
            .domain(this.data.categories)
            .range([0, this.chartWidth])
            .padding(0.1);
        // Calculate stacked data
        const stackedData = this.calculateStackedData();
        const maxStackValue = d3.max(stackedData, category => d3.sum(category.values)) || 0;
        const yScale = d3.scaleLinear()
            .domain([0, maxStackValue])
            .range([this.chartHeight, 0]);
        // Draw stacked bars
        stackedData.forEach((categoryData, categoryIndex) => {
            let currentY = this.chartHeight;
            categoryData.values.forEach((value, seriesIndex) => {
                const barHeight = this.chartHeight - yScale(value);
                this.chartGroup.append("rect")
                    .attr("class", `stacked-bar-${categoryIndex}-${seriesIndex}`)
                    .attr("x", xScale(this.data.categories[categoryIndex]) || 0)
                    .attr("y", currentY - barHeight)
                    .attr("width", xScale.bandwidth())
                    .attr("height", barHeight)
                    .attr("fill", this.settings.colorPalette.getColor(seriesIndex))
                    .attr("stroke", "#ffffff")
                    .attr("stroke-width", 1);
                // Add data labels if enabled
                if (this.settings.chartSettings.showDataLabels && value > 0) {
                    this.chartGroup.append("text")
                        .attr("class", `stacked-label-${categoryIndex}-${seriesIndex}`)
                        .attr("x", (xScale(this.data.categories[categoryIndex]) || 0) + xScale.bandwidth() / 2)
                        .attr("y", currentY - barHeight / 2)
                        .attr("text-anchor", "middle")
                        .attr("font-size", `${this.settings.labelSettings.fontSize}px`)
                        .attr("fill", this.settings.labelSettings.fontColor)
                        .text(this.formatValue(value));
                }
                currentY -= barHeight;
            });
        });
        this.drawAxes(xScale, yScale);
    }
    renderLineChart() {
        if (!this.data || !this.settings)
            return;
        const xScale = d3.scaleBand()
            .domain(this.data.categories)
            .range([0, this.chartWidth])
            .padding(0.1);
        const yScale = d3.scaleLinear()
            .domain([0, d3.max(this.data.series, s => d3.max(s.values)) || 0])
            .range([this.chartHeight, 0]);
        const line = d3.line()
            .x((d, i) => (xScale(this.data.categories[i]) || 0) + xScale.bandwidth() / 2)
            .y(d => yScale(d))
            .curve(d3.curveLinear);
        // Draw lines for each series
        this.data.series.forEach((series, seriesIndex) => {
            this.chartGroup.append("path")
                .datum(series.values)
                .attr("class", `line-series-${seriesIndex}`)
                .attr("fill", "none")
                .attr("stroke", this.settings.colorPalette.getColor(seriesIndex))
                .attr("stroke-width", 2)
                .attr("d", line);
            // Draw data points
            this.chartGroup.selectAll(`.point-series-${seriesIndex}`)
                .data(series.values)
                .enter()
                .append("circle")
                .attr("class", `point-series-${seriesIndex}`)
                .attr("cx", (d, i) => (xScale(this.data.categories[i]) || 0) + xScale.bandwidth() / 2)
                .attr("cy", d => yScale(d))
                .attr("r", 4)
                .attr("fill", this.settings.colorPalette.getColor(seriesIndex))
                .attr("stroke", "#ffffff")
                .attr("stroke-width", 2);
            // Add data labels if enabled
            if (this.settings.chartSettings.showDataLabels) {
                this.chartGroup.selectAll(`.line-label-series-${seriesIndex}`)
                    .data(series.values)
                    .enter()
                    .append("text")
                    .attr("class", `line-label-series-${seriesIndex}`)
                    .attr("x", (d, i) => (xScale(this.data.categories[i]) || 0) + xScale.bandwidth() / 2)
                    .attr("y", d => yScale(d) - 8)
                    .attr("text-anchor", "middle")
                    .attr("font-size", `${this.settings.labelSettings.fontSize}px`)
                    .attr("fill", this.settings.labelSettings.fontColor)
                    .text(d => this.formatValue(d));
            }
        });
        this.drawAxes(xScale, yScale);
    }
    renderComboChart() {
        if (!this.data || !this.settings)
            return;
        // Render column chart for first series
        const firstSeries = this.data.series.slice(0, -1);
        const lastSeries = this.data.series[this.data.series.length - 1];
        // Create temporary data for column rendering
        const columnData = { ...this.data, series: firstSeries };
        const originalData = this.data;
        this.data = columnData;
        this.renderColumnChart();
        this.data = originalData;
        // Add line for last series
        if (lastSeries) {
            const xScale = d3.scaleBand()
                .domain(this.data.categories)
                .range([0, this.chartWidth])
                .padding(0.1);
            const yScale = d3.scaleLinear()
                .domain([0, d3.max(this.data.series, s => d3.max(s.values)) || 0])
                .range([this.chartHeight, 0]);
            const line = d3.line()
                .x((d, i) => (xScale(this.data.categories[i]) || 0) + xScale.bandwidth() / 2)
                .y(d => yScale(d))
                .curve(d3.curveLinear);
            this.chartGroup.append("path")
                .datum(lastSeries.values)
                .attr("class", "combo-line")
                .attr("fill", "none")
                .attr("stroke", this.settings.colorPalette.getColor(this.data.series.length - 1))
                .attr("stroke-width", 2)
                .attr("stroke-dasharray", "4 3")
                .attr("d", line);
        }
    }
    renderTrendline() {
        if (!this.data || !this.settings)
            return;
        // Simple linear trendline for first series
        const firstSeries = this.data.series[0];
        if (!firstSeries)
            return;
        const xScale = d3.scaleBand()
            .domain(this.data.categories)
            .range([0, this.chartWidth])
            .padding(0.1);
        const yScale = d3.scaleLinear()
            .domain([0, d3.max(this.data.series, s => d3.max(s.values)) || 0])
            .range([this.chartHeight, 0]);
        // Calculate linear regression
        const points = firstSeries.values.map((value, index) => [index, value]);
        const trendValues = this.calculateLinearTrend(points);
        const trendLine = d3.line()
            .x((d, i) => (xScale(this.data.categories[i]) || 0) + xScale.bandwidth() / 2)
            .y(d => yScale(d))
            .curve(d3.curveLinear);
        let strokeDasharray = "none";
        switch (this.settings.trendlineSettings.style) {
            case "dashed":
                strokeDasharray = "4 3";
                break;
            case "dotted":
                strokeDasharray = "2 2";
                break;
            case "solid":
                strokeDasharray = "none";
                break;
        }
        this.chartGroup.append("path")
            .datum(trendValues)
            .attr("class", "trendline")
            .attr("fill", "none")
            .attr("stroke", this.settings.trendlineSettings.color)
            .attr("stroke-width", 2)
            .attr("stroke-dasharray", strokeDasharray)
            .attr("d", trendLine);
    }
    calculateLinearTrend(points) {
        const n = points.length;
        if (n < 2)
            return [];
        const sumX = points.reduce((sum, point) => sum + point[0], 0);
        const sumY = points.reduce((sum, point) => sum + point[1], 0);
        const sumXY = points.reduce((sum, point) => sum + point[0] * point[1], 0);
        const sumXX = points.reduce((sum, point) => sum + point[0] * point[0], 0);
        const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
        const intercept = (sumY - slope * sumX) / n;
        return points.map((_, index) => slope * index + intercept);
    }
    calculateStackedData() {
        if (!this.data)
            return [];
        return this.data.categories.map((category, categoryIndex) => ({
            category,
            values: this.data.series.map(series => series.values[categoryIndex] || 0)
        }));
    }
    drawAxes(xScale, yScale) {
        if (!this.settings)
            return;
        // X-axis
        this.chartGroup.append("g")
            .attr("class", "x-axis")
            .attr("transform", `translate(0, ${this.chartHeight})`)
            .call(d3.axisBottom(xScale))
            .selectAll("text")
            .style("font-size", "11px")
            .style("fill", "#666666");
        // Y-axis
        this.chartGroup.append("g")
            .attr("class", "y-axis")
            .call(d3.axisLeft(yScale).tickFormat(d => this.formatValue(d)))
            .selectAll("text")
            .style("font-size", "11px")
            .style("fill", "#666666");
        // Remove axis lines and tick lines for cleaner look
        this.chartGroup.selectAll(".domain").remove();
        this.chartGroup.selectAll(".tick line").remove();
    }
    formatValue(value) {
        if (!this.settings)
            return value.toString();
        const formatType = this.settings.valueFormat.formatType;
        const decimalPlaces = this.settings.valueFormat.decimalPlaces;
        switch (formatType) {
            case enums_1.FormatType.Percentage:
                return `${(value * 100).toFixed(decimalPlaces)}%`;
            case enums_1.FormatType.Number:
                return value.toFixed(decimalPlaces);
            case enums_1.FormatType.Auto:
            default:
                if (value % 1 === 0) {
                    return value.toString();
                }
                else {
                    return value.toFixed(Math.min(decimalPlaces, 2));
                }
        }
    }
    getChartWidth() {
        return this.chartWidth;
    }
    getMargins() {
        return { ...this.margins };
    }
    getSeriesCount() {
        return this.data?.series.length || 0;
    }
    clear() {
        this.chartGroup.selectAll("*").remove();
    }
    destroy() {
        this.svg.remove();
    }
}
exports.Chart = Chart;
//# sourceMappingURL=chart.js.map