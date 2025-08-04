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
        this.svg = null;
        this.width = 0;
        this.height = 0;
        this.margin = { top: 20, right: 30, bottom: 40, left: 50 };
        this.container = container;
    }
    render(options) {
        try {
            this.clearChart();
            this.setupDimensions(options.width, options.height);
            this.createSVG();
            const { data, settings } = options;
            if (!data || !data.categories || !data.series || data.categories.length === 0) {
                this.renderNoDataMessage();
                return;
            }
            switch (settings.chartType) {
                case enums_1.ChartType.Column:
                    this.renderColumnChart(data, settings, options.rtlSupport);
                    break;
                case enums_1.ChartType.StackedColumn:
                    this.renderStackedColumnChart(data, settings, options.rtlSupport);
                    break;
                case enums_1.ChartType.Line:
                    this.renderLineChart(data, settings, options.rtlSupport);
                    break;
                case enums_1.ChartType.Combo:
                    this.renderComboChart(data, settings, options.rtlSupport);
                    break;
                default:
                    this.renderColumnChart(data, settings, options.rtlSupport);
            }
            if (settings.trendlineStyle !== enums_1.TrendlineStyle.None) {
                this.addTrendline(data, settings, options.rtlSupport);
            }
        }
        catch (error) {
            console.error('Chart rendering error:', error);
            this.renderErrorMessage(error instanceof Error ? error.message : 'Unknown error');
        }
    }
    setupDimensions(width, height) {
        this.width = Math.max(width - this.margin.left - this.margin.right, 100);
        this.height = Math.max(height - this.margin.top - this.margin.bottom, 100);
    }
    createSVG() {
        const svgElement = d3.select(this.container)
            .append("svg")
            .attr("width", this.width + this.margin.left + this.margin.right)
            .attr("height", this.height + this.margin.top + this.margin.bottom);
        this.svg = svgElement
            .append("g")
            .attr("transform", `translate(${this.margin.left},${this.margin.top})`);
    }
    renderColumnChart(data, settings, rtlSupport) {
        if (!this.svg)
            return;
        const xScale = d3.scaleBand()
            .domain(data.categories)
            .range([0, this.width])
            .padding(0.1);
        const maxValue = d3.max(data.series, series => d3.max(series.values)) || 0;
        const yScale = d3.scaleLinear()
            .domain([0, maxValue * 1.1])
            .range([this.height, 0]);
        // Add axes
        this.addAxes(xScale, yScale, rtlSupport);
        // Create grouped bars
        const seriesWidth = xScale.bandwidth() / data.series.length;
        data.series.forEach((series, seriesIndex) => {
            const bars = this.svg.selectAll(`.bar-series-${seriesIndex}`)
                .data(series.values)
                .enter()
                .append("rect")
                .attr("class", `bar-series-${seriesIndex}`)
                .attr("x", (d, i) => (xScale(data.categories[i]) || 0) + seriesIndex * seriesWidth)
                .attr("y", d => yScale(d))
                .attr("width", seriesWidth * 0.9)
                .attr("height", d => this.height - yScale(d))
                .attr("fill", series.color);
            if (settings.showDataLabels) {
                this.addDataLabels(series, seriesIndex, seriesWidth, data.categories, xScale, yScale, settings, rtlSupport);
            }
        });
    }
    renderStackedColumnChart(data, settings, rtlSupport) {
        if (!this.svg)
            return;
        const xScale = d3.scaleBand()
            .domain(data.categories)
            .range([0, this.width])
            .padding(0.1);
        // Calculate stacked values
        const stackedData = this.calculateStackedData(data);
        const maxValue = d3.max(stackedData, d => d3.max(d)) || 0;
        const yScale = d3.scaleLinear()
            .domain([0, maxValue * 1.1])
            .range([this.height, 0]);
        this.addAxes(xScale, yScale, rtlSupport);
        // Create stacked bars
        const stack = d3.stack()
            .keys(d3.range(data.series.length));
        const layers = stack(stackedData);
        layers.forEach((layer, seriesIndex) => {
            this.svg.selectAll(`.stacked-bar-series-${seriesIndex}`)
                .data(layer)
                .enter()
                .append("rect")
                .attr("class", `stacked-bar-series-${seriesIndex}`)
                .attr("x", (d, i) => xScale(data.categories[i]) || 0)
                .attr("y", d => yScale(d[1]))
                .attr("width", xScale.bandwidth())
                .attr("height", d => yScale(d[0]) - yScale(d[1]))
                .attr("fill", data.series[seriesIndex].color);
        });
    }
    renderLineChart(data, settings, rtlSupport) {
        if (!this.svg)
            return;
        const xScale = d3.scaleBand()
            .domain(data.categories)
            .range([0, this.width])
            .padding(0.1);
        const maxValue = d3.max(data.series, series => d3.max(series.values)) || 0;
        const yScale = d3.scaleLinear()
            .domain([0, maxValue * 1.1])
            .range([this.height, 0]);
        this.addAxes(xScale, yScale, rtlSupport);
        // Create line generator
        const line = d3.line()
            .x((d, i) => (xScale(data.categories[i]) || 0) + xScale.bandwidth() / 2)
            .y(d => yScale(d))
            .curve(d3.curveLinear);
        // Draw lines for each series
        data.series.forEach((series, seriesIndex) => {
            // Draw line
            this.svg.append("path")
                .datum(series.values)
                .attr("class", `line-series-${seriesIndex}`)
                .attr("fill", "none")
                .attr("stroke", series.color)
                .attr("stroke-width", 2)
                .attr("d", line);
            // Draw points
            this.svg.selectAll(`.point-series-${seriesIndex}`)
                .data(series.values)
                .enter()
                .append("circle")
                .attr("class", `point-series-${seriesIndex}`)
                .attr("cx", (d, i) => (xScale(data.categories[i]) || 0) + xScale.bandwidth() / 2)
                .attr("cy", d => yScale(d))
                .attr("r", 4)
                .attr("fill", series.color);
            if (settings.showDataLabels) {
                this.addLineDataLabels(series, data.categories, xScale, yScale, settings, rtlSupport);
            }
        });
    }
    renderComboChart(data, settings, rtlSupport) {
        if (!this.svg)
            return;
        // For combo chart, render first series as columns and second as line
        if (data.series.length >= 2) {
            const columnData = {
                categories: data.categories,
                series: [data.series[0]]
            };
            this.renderColumnChart(columnData, settings, rtlSupport);
            // Add line for second series
            const lineData = {
                categories: data.categories,
                series: [data.series[1]]
            };
            this.renderLineChart(lineData, settings, rtlSupport);
        }
        else {
            this.renderColumnChart(data, settings, rtlSupport);
        }
    }
    addAxes(xScale, yScale, rtlSupport) {
        if (!this.svg)
            return;
        // X-axis
        this.svg.append("g")
            .attr("transform", `translate(0,${this.height})`)
            .call(d3.axisBottom(xScale))
            .selectAll("text")
            .style("text-anchor", rtlSupport.adjustD3TextAnchor("middle"));
        // Y-axis
        this.svg.append("g")
            .call(d3.axisLeft(yScale));
    }
    addDataLabels(series, seriesIndex, seriesWidth, categories, xScale, yScale, settings, rtlSupport) {
        if (!this.svg)
            return;
        this.svg.selectAll(`.label-series-${seriesIndex}`)
            .data(series.values)
            .enter()
            .append("text")
            .attr("class", `label-series-${seriesIndex}`)
            .attr("x", (d, i) => (xScale(categories[i]) || 0) + seriesIndex * seriesWidth + seriesWidth / 2)
            .attr("y", d => yScale(d) - 5)
            .attr("text-anchor", rtlSupport.adjustD3TextAnchor("middle"))
            .attr("font-size", `${settings.labelFontSize}px`)
            .attr("fill", "#333")
            .text(d => d.toLocaleString());
    }
    addLineDataLabels(series, categories, xScale, yScale, settings, rtlSupport) {
        if (!this.svg)
            return;
        this.svg.selectAll(`.line-label-${series.name}`)
            .data(series.values)
            .enter()
            .append("text")
            .attr("class", `line-label-${series.name}`)
            .attr("x", (d, i) => (xScale(categories[i]) || 0) + xScale.bandwidth() / 2)
            .attr("y", d => yScale(d) - 10)
            .attr("text-anchor", rtlSupport.adjustD3TextAnchor("middle"))
            .attr("font-size", `${settings.labelFontSize}px`)
            .attr("fill", "#333")
            .text(d => d.toLocaleString());
    }
    addTrendline(data, settings, rtlSupport) {
        if (!this.svg || data.series.length === 0)
            return;
        // Use first series for trendline
        const series = data.series[0];
        const xScale = d3.scaleBand()
            .domain(data.categories)
            .range([0, this.width])
            .padding(0.1);
        const maxValue = d3.max(data.series, s => d3.max(s.values)) || 0;
        const yScale = d3.scaleLinear()
            .domain([0, maxValue * 1.1])
            .range([this.height, 0]);
        // Calculate linear regression
        const points = series.values.map((value, index) => [index, value]);
        const regression = this.calculateLinearRegression(points);
        if (regression) {
            const trendLine = d3.line()
                .x(d => (xScale(data.categories[d[0]]) || 0) + xScale.bandwidth() / 2)
                .y(d => yScale(d[1]));
            const trendPoints = [
                [0, regression.intercept],
                [data.categories.length - 1, regression.slope * (data.categories.length - 1) + regression.intercept]
            ];
            let strokeDasharray = "none";
            switch (settings.trendlineStyle) {
                case enums_1.TrendlineStyle.Dashed:
                    strokeDasharray = "5,5";
                    break;
                case enums_1.TrendlineStyle.Dot:
                    strokeDasharray = "2,2";
                    break;
            }
            this.svg.append("path")
                .datum(trendPoints)
                .attr("class", "trendline")
                .attr("fill", "none")
                .attr("stroke", "#888")
                .attr("stroke-width", 2)
                .attr("stroke-dasharray", strokeDasharray)
                .attr("d", trendLine);
        }
    }
    calculateLinearRegression(points) {
        if (points.length < 2)
            return null;
        const n = points.length;
        const sumX = points.reduce((sum, point) => sum + point[0], 0);
        const sumY = points.reduce((sum, point) => sum + point[1], 0);
        const sumXY = points.reduce((sum, point) => sum + point[0] * point[1], 0);
        const sumXX = points.reduce((sum, point) => sum + point[0] * point[0], 0);
        const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
        const intercept = (sumY - slope * sumX) / n;
        return { slope, intercept };
    }
    calculateStackedData(data) {
        const stackedData = [];
        for (let i = 0; i < data.categories.length; i++) {
            const categoryData = [];
            for (let j = 0; j < data.series.length; j++) {
                categoryData.push(data.series[j].values[i] || 0);
            }
            stackedData.push(categoryData);
        }
        return stackedData;
    }
    renderNoDataMessage() {
        if (!this.svg)
            return;
        this.svg.append("text")
            .attr("x", this.width / 2)
            .attr("y", this.height / 2)
            .attr("text-anchor", "middle")
            .attr("font-size", "16px")
            .attr("fill", "#666")
            .text("No data available");
    }
    renderErrorMessage(message) {
        d3.select(this.container).selectAll("*").remove();
        const errorDiv = d3.select(this.container)
            .append("div")
            .style("display", "flex")
            .style("align-items", "center")
            .style("justify-content", "center")
            .style("height", "100%")
            .style("color", "#d73527")
            .style("font-size", "14px")
            .text(`Chart Error: ${message}`);
    }
    clearChart() {
        d3.select(this.container).selectAll("*").remove();
        this.svg = null;
    }
    destroy() {
        this.clearChart();
    }
}
exports.Chart = Chart;
//# sourceMappingURL=chart.js.map