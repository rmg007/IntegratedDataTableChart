import * as d3 from 'd3';

export class Chart {
    private svg!: d3.Selection<SVGSVGElement, unknown, null, undefined>;
    private chartGroup!: d3.Selection<SVGGElement, unknown, null, undefined>;
    private width = 0;
    private height = 0;
    private margins = { left: 60, right: 20, top: 20, bottom: 60 };
    private colorScale!: d3.ScaleOrdinal<string, string>;
    private chartData: any;

    constructor(private container: HTMLElement) {
        this.initializeSVG();
    }
    
    private initializeSVG(): void {
        this.svg = d3.select(this.container)
            .append('svg')
            .attr('class', 'chart-svg');
            
        this.chartGroup = this.svg.append('g')
            .attr('transform', `translate(${this.margins.left},${this.margins.top})`);
    }
    
    update(options: any): void {
        const { data, settings, width, height } = options;
        this.chartData = data;
        this.width = width;
        this.height = height;
        
        // Set up color scale for series
        this.colorScale = d3.scaleOrdinal<string, string>()
            .domain(data.series.map((d: any) => d.name))
            .range(['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd', '#8c564b']);
        
        this.renderChart(data, settings);
    }
    
    private renderChart(data: any, settings: any): void {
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
            
        const maxValue = Math.max(...data.series.flatMap((series: any) => series.values));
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
        
        data.series.forEach((series: any, seriesIndex: number) => {
            this.chartGroup.selectAll(`.bar-series-${seriesIndex}`)
                .data(series.values)
                .enter()
                .append('rect')
                .attr('class', `bar-series-${seriesIndex}`)
                .attr('x', (d: any, i: number) => (xScale(data.categories[i]) || 0) + seriesIndex * seriesWidth)
                .attr('y', (d: any) => yScale(d))
                .attr('width', seriesWidth)
                .attr('height', (d: any) => chartHeight - yScale(d))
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
                    .attr('x', (d: any, i: number) => (xScale(data.categories[i]) || 0) + seriesIndex * seriesWidth + seriesWidth/2)
                    .attr('y', (d: any) => yScale(d) - 5)
                    .attr('text-anchor', 'middle')
                    .style('font-size', '12px')
                    .style('fill', '#333')
                    .text((d: any) => d);
            }
        });
    }
    
    getChartWidth(): number {
        return this.width;
    }
    
    getMargins(): { left: number; right: number; top: number; bottom: number } {
        return this.margins;
    }
    
    getSeriesCount(): number {
        return this.chartData?.series?.length || 0;
    }
    
    getSeriesColors(): string[] {
        if (!this.chartData?.series) return [];
        return this.chartData.series.map((series: any) => this.colorScale(series.name));
    }
    
    clear(): void {
        while (this.container.firstChild) {
            this.container.removeChild(this.container.firstChild);
        }
        this.initializeSVG();
    }
    
    destroy(): void {
        this.clear();
    }
}