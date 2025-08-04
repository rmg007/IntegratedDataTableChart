import * as d3 from "d3";
import { ChartData, SeriesData } from "./utils";
import { ChartType, TrendlineStyle, Constants } from "./enums";
import { VisualSettings } from "./settings";
import { RTLSupport } from "./rtl-support";

export interface ChartOptions {
    data: ChartData;
    settings: VisualSettings;
    width: number;
    height: number;
    rtlSupport: RTLSupport;
}

export class Chart {
    private container: HTMLDivElement;
    private svg: d3.Selection<SVGSVGElement, unknown, null, undefined> | null = null;
    private width: number = 0;
    private height: number = 0;
    private margin = { top: 20, right: 30, bottom: 40, left: 50 };

    constructor(container: HTMLDivElement) {
        this.container = container;
    }

    public render(options: ChartOptions): void {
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
                case ChartType.Column:
                    this.renderColumnChart(data, settings, options.rtlSupport);
                    break;
                case ChartType.StackedColumn:
                    this.renderStackedColumnChart(data, settings, options.rtlSupport);
                    break;
                case ChartType.Line:
                    this.renderLineChart(data, settings, options.rtlSupport);
                    break;
                case ChartType.Combo:
                    this.renderComboChart(data, settings, options.rtlSupport);
                    break;
                default:
                    this.renderColumnChart(data, settings, options.rtlSupport);
            }

            if (settings.trendlineStyle !== TrendlineStyle.None) {
                this.addTrendline(data, settings, options.rtlSupport);
            }

        } catch (error) {
            console.error('Chart rendering error:', error);
            this.renderErrorMessage(error instanceof Error ? error.message : 'Unknown error');
        }
    }

    private setupDimensions(width: number, height: number): void {
        this.width = Math.max(width - this.margin.left - this.margin.right, 100);
        this.height = Math.max(height - this.margin.top - this.margin.bottom, 100);
    }

    private createSVG(): void {
        const svgElement = d3.select(this.container)
            .append("svg")
            .attr("width", this.width + this.margin.left + this.margin.right)
            .attr("height", this.height + this.margin.top + this.margin.bottom);
            
        this.svg = svgElement
            .append("g")
            .attr("transform", `translate(${this.margin.left},${this.margin.top})`) as any;
    }

    private renderColumnChart(data: ChartData, settings: VisualSettings, rtlSupport: RTLSupport): void {
        if (!this.svg) return;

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
            const bars = this.svg!.selectAll(`.bar-series-${seriesIndex}`)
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

    private renderStackedColumnChart(data: ChartData, settings: VisualSettings, rtlSupport: RTLSupport): void {
        if (!this.svg) return;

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
        const stack = d3.stack<number[], number>()
            .keys(d3.range(data.series.length));

        const layers = stack(stackedData);

        layers.forEach((layer, seriesIndex) => {
            this.svg!.selectAll(`.stacked-bar-series-${seriesIndex}`)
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

    private renderLineChart(data: ChartData, settings: VisualSettings, rtlSupport: RTLSupport): void {
        if (!this.svg) return;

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
        const line = d3.line<number>()
            .x((d, i) => (xScale(data.categories[i]) || 0) + xScale.bandwidth() / 2)
            .y(d => yScale(d))
            .curve(d3.curveLinear);

        // Draw lines for each series
        data.series.forEach((series, seriesIndex) => {
            // Draw line
            this.svg!.append("path")
                .datum(series.values)
                .attr("class", `line-series-${seriesIndex}`)
                .attr("fill", "none")
                .attr("stroke", series.color)
                .attr("stroke-width", 2)
                .attr("d", line);

            // Draw points
            this.svg!.selectAll(`.point-series-${seriesIndex}`)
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

    private renderComboChart(data: ChartData, settings: VisualSettings, rtlSupport: RTLSupport): void {
        if (!this.svg) return;

        // For combo chart, render first series as columns and second as line
        if (data.series.length >= 2) {
            const columnData: ChartData = {
                categories: data.categories,
                series: [data.series[0]]
            };
            
            this.renderColumnChart(columnData, settings, rtlSupport);
            
            // Add line for second series
            const lineData: ChartData = {
                categories: data.categories,
                series: [data.series[1]]
            };
            
            this.renderLineChart(lineData, settings, rtlSupport);
        } else {
            this.renderColumnChart(data, settings, rtlSupport);
        }
    }

    private addAxes(xScale: d3.ScaleBand<string>, yScale: d3.ScaleLinear<number, number>, rtlSupport: RTLSupport): void {
        if (!this.svg) return;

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

    private addDataLabels(
        series: SeriesData, 
        seriesIndex: number, 
        seriesWidth: number,
        categories: string[],
        xScale: d3.ScaleBand<string>,
        yScale: d3.ScaleLinear<number, number>,
        settings: VisualSettings,
        rtlSupport: RTLSupport
    ): void {
        if (!this.svg) return;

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

    private addLineDataLabels(
        series: SeriesData,
        categories: string[],
        xScale: d3.ScaleBand<string>,
        yScale: d3.ScaleLinear<number, number>,
        settings: VisualSettings,
        rtlSupport: RTLSupport
    ): void {
        if (!this.svg) return;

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

    private addTrendline(data: ChartData, settings: VisualSettings, rtlSupport: RTLSupport): void {
        if (!this.svg || data.series.length === 0) return;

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
            const trendLine = d3.line<[number, number]>()
                .x(d => (xScale(data.categories[d[0]]) || 0) + xScale.bandwidth() / 2)
                .y(d => yScale(d[1]));

            const trendPoints: [number, number][] = [
                [0, regression.intercept],
                [data.categories.length - 1, regression.slope * (data.categories.length - 1) + regression.intercept]
            ];

            let strokeDasharray = "none";
            switch (settings.trendlineStyle) {
                case TrendlineStyle.Dashed:
                    strokeDasharray = "5,5";
                    break;
                case TrendlineStyle.Dot:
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

    private calculateLinearRegression(points: number[][]): { slope: number; intercept: number } | null {
        if (points.length < 2) return null;

        const n = points.length;
        const sumX = points.reduce((sum, point) => sum + point[0], 0);
        const sumY = points.reduce((sum, point) => sum + point[1], 0);
        const sumXY = points.reduce((sum, point) => sum + point[0] * point[1], 0);
        const sumXX = points.reduce((sum, point) => sum + point[0] * point[0], 0);

        const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
        const intercept = (sumY - slope * sumX) / n;

        return { slope, intercept };
    }

    private calculateStackedData(data: ChartData): number[][] {
        const stackedData: number[][] = [];
        
        for (let i = 0; i < data.categories.length; i++) {
            const categoryData: number[] = [];
            for (let j = 0; j < data.series.length; j++) {
                categoryData.push(data.series[j].values[i] || 0);
            }
            stackedData.push(categoryData);
        }
        
        return stackedData;
    }

    private renderNoDataMessage(): void {
        if (!this.svg) return;

        this.svg.append("text")
            .attr("x", this.width / 2)
            .attr("y", this.height / 2)
            .attr("text-anchor", "middle")
            .attr("font-size", "16px")
            .attr("fill", "#666")
            .text("No data available");
    }

    private renderErrorMessage(message: string): void {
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

    private clearChart(): void {
        d3.select(this.container).selectAll("*").remove();
        this.svg = null;
    }

    public destroy(): void {
        this.clearChart();
    }
}