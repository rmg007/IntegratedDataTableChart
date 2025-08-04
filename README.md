# Integrated Data Table Chart

A Power BI custom visual that combines charts with integrated data tables, featuring pixel-perfect alignment and comprehensive formatting options.

## Features

- **Multiple Chart Types**: Column, Stacked Column, Line, and Combo charts
- **Integrated Data Table**: Perfectly aligned with chart categories
- **Data Labels**: Consistent formatting across chart and table
- **Color Consistency**: Unified palette across all visual elements
- **Trendline Support**: Configurable dashed, dotted, or solid trendlines
- **High Contrast Mode**: Accessibility-compliant styling
- **Export Ready**: Pixel-perfect alignment for PDF/image exports

## Prerequisites

- Node.js (v14 or later)
- Power BI Visual Tools: `npm install -g powerbi-visuals-tools`
- Power BI Desktop (for testing)

## Installation & Build

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Build the visual**:
   ```bash
   npx tsc --build
   ```

3. **Run tests**:
   ```bash
   npx jest
   ```

4. **Package for distribution** (requires Power BI Visual Tools):
   ```bash
   pbiviz package
   ```

## Usage

### Data Binding

The visual requires the following data roles:

- **Category (Axis)**: Text or date values for x-axis categories
- **Series (Legend)**: Optional grouping field for multiple data series  
- **Values**: Numeric measures to display in the chart and table

### Chart Types

1. **Column**: Clustered vertical bars with optional data labels
2. **Stacked Column**: Vertically stacked bars showing composition
3. **Line**: Connected data points with optional markers
4. **Combo**: Combination of bars and dashed trendline

### Formatting Options

Access the Format pane to configure:

- **Chart Settings**: Type, data table visibility, label display
- **Label Settings**: Font size and color for data labels
- **Table Settings**: Font size, header styling, zebra striping
- **Value Format**: Auto, number, or percentage formatting
- **Color Palette**: Custom colors for each data series
- **Trendline**: Style (dashed/dotted/solid) and color

## Sample Data

The visual includes sample data from economic indicators:

- Quarterly permit volumes (2023-2025)
- Yearly permit trends with trendline
- Permit valuation ranges by year
- Weekday distribution percentages

## Development

### New Features in v1.1.0

#### TypeScript Enums
- **ChartType**: Column, StackedColumn, Line, Combo
- **FormatType**: Auto, Number, Percentage  
- **TrendlineStyle**: Dashed, Dotted, Solid

#### RTL Support
- Automatic detection of right-to-left languages (Arabic, Hebrew, etc.)
- Proper table column order reversal for RTL layouts
- Chart and table alignment adjustments

#### Series Visibility Toggle
- Individual series can be hidden/shown dynamically
- Multi-select property in chart settings
- Preserves data integrity when series are toggled

### File Structure

```
src/
  ├── visual.ts        # Main IVisual implementation with theme-aware colors
  ├── settings.ts      # Type-safe settings with enum support
  ├── chart.ts         # D3.js chart engine with enhanced trendlines
  ├── datatable.ts     # CSS Grid-based data table with RTL support
  ├── utils.ts         # Data parsing and validation utilities
  ├── enums.ts         # TypeScript enums and constants
  ├── rtl-support.ts   # Right-to-left language support
  ├── error-handler.ts # Enhanced error overlay system
  └── styles/
      └── visual.less  # Scoped styling with accessibility
test/
  ├── setup.ts         # Jest configuration
  ├── capabilities.test.ts     # Capabilities validation
  ├── export-snapshot.test.ts  # Export testing with data integrity
  └── visual.test.ts   # Visual component tests
```

### Building from Source

1. Clone the repository
2. Install dependencies: `npm install`
3. Build TypeScript: `npx tsc --build`
4. Run tests: `npx jest`
5. Package visual: `pbiviz package` (creates `.pbiviz` file)

### Key Features Implementation

- **Pixel Alignment**: CSS Grid ensures table columns align perfectly with chart bars
- **High Contrast**: CSS variables automatically adjust colors for accessibility mode
- **Trendlines**: Linear regression with configurable stroke styles
- **Export Validation**: Jest tests verify table data preservation in exports

## License

MIT License - see LICENSE file for details

## Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Ensure all tests pass
5. Submit a pull request

## Troubleshooting

### Common Issues

- **Build failures**: Ensure TypeScript and dependencies are up to date
- **Visual not loading**: Check Power BI Desktop version compatibility
- **Alignment issues**: Verify CSS Grid support in your browser/environment

For additional support, please check the Power BI Custom Visuals documentation or file an issue on the project repository.