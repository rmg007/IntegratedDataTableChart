# IntegratedDataTableChart - Power BI Custom Visual

A Power BI custom visual that combines interactive charts with perfectly aligned data tables, providing Excel-like functionality for data visualization and analysis.

## Features

- **Multiple Chart Types**: Column, Stacked Column, Line, and Combo charts
- **Integrated Data Table**: Perfectly aligned table showing chart data with color-coded headers
- **Format Pane Options**: 
  - Chart type selection
  - Data table toggle
  - Data labels toggle
  - Font size controls
  - Color customization
  - Value formatting options
  - Trendline styles
- **RTL Language Support**: Right-to-left language compatibility
- **Responsive Design**: Adapts to different viewport sizes
- **Accessibility**: High contrast and reduced motion support
- **Enterprise Ready**: Error handling and performance optimized

## Prerequisites

Before building the visual, ensure you have:

1. **Node.js** (version 16 or higher)
2. **Power BI Visual Tools**: Install globally
   ```bash
   npm install -g powerbi-visuals-tools
   ```
3. **Power BI Desktop** (for testing)

## Installation & Development

### 1. Clone and Install Dependencies
```bash
git clone <repository-url>
cd IntegratedDataTableChart
npm install
```

### 2. Build the Visual
```bash
npm run build
```

### 3. Run Tests
```bash
npm run test
```

### 4. Package for Distribution
```bash
npm run package
```

This creates `IntegratedDataTableChart.pbiviz` file ready for import into Power BI.

## Usage in Power BI Desktop

### 1. Import the Visual
1. Open Power BI Desktop
2. Go to **Visualizations** pane
3. Click **Import a visual from a file** (...)
4. Select the `IntegratedDataTableChart.pbiviz` file
5. The visual appears in your visualizations pane

### 2. Configure Data Fields
Drag fields to the visual's data wells:
- **Category**: X-axis values (e.g., dates, product names)
- **Series**: Legend grouping (optional)  
- **Values**: Numeric measures to chart

### 3. Format Options
Use the **Format** pane to customize:

#### Chart Settings
- **Chart Type**: Column, Stacked Column, Line, Combo
- **Trendline Style**: None, Solid, Dashed, Dot

#### Data Labels
- **Show**: Toggle data labels on/off
- **Font Size**: Adjust label text size

#### Data Table
- **Show**: Toggle data table visibility
- **Font Size**: Table text size
- **Header Fill**: Header background color
- **Zebra Shade**: Alternating row color

#### Formatting
- **Value Format**: Auto, Number, Percent

## Sample Data Structure

The visual expects data in this format:

```json
{
  "categories": ["Q1 2023", "Q2 2023", "Q3 2023", "Q4 2023"],
  "series": [
    {
      "name": "Sales",
      "values": [85000, 92000, 88000, 95000],
      "color": "#1f77b4"
    },
    {
      "name": "Budget", 
      "values": [90000, 90000, 90000, 95000],
      "color": "#ff7f0e"
    }
  ]
}
```

## Technical Architecture

### Core Components
- **Visual Controller** (`visual.ts`): Main IVisual implementation
- **Chart Engine** (`chart.ts`): D3.js-based chart rendering
- **Data Table** (`datatable.ts`): CSS Grid-based table component  
- **Settings Manager** (`settings.ts`): Format pane configuration
- **Utilities** (`utils.ts`): Data parsing and formatting
- **RTL Support** (`rtl-support.ts`): Right-to-left language handling
- **Error Handler** (`error-handler.ts`): Robust error management

### Dependencies
- **Power BI Visuals API** 5.11.0
- **D3.js** 7.9.0 (SVG chart rendering)
- **TypeScript** 5.8.3 (Type-safe development)
- **Jest** 30.0.5 (Unit testing)

## Development Scripts

```bash
# Build TypeScript
npm run build

# Run tests with coverage
npm run test

# Package for distribution  
npm run package

# Development server (if using pbiviz start)
pbiviz start
```

## Performance Features

- **Data Reduction**: Handles up to 30,000 categories/series efficiently
- **Scoped CSS**: Prevents style conflicts with other visuals
- **Memory Management**: Proper cleanup on visual destruction
- **Error Boundaries**: Graceful error handling with user feedback

## Browser Compatibility

- **Power BI Desktop**: All supported versions
- **Power BI Service**: Modern browsers (Chrome, Firefox, Safari, Edge)
- **Mobile**: Power BI mobile apps

## Troubleshooting

### Visual Not Loading
- Ensure the `.pbiviz` file is valid and not corrupted
- Check Power BI Desktop version compatibility
- Verify no conflicting custom visuals

### Data Not Displaying
- Ensure data fields are mapped correctly
- Check for null/empty values in your dataset
- Verify the data meets minimum requirements (1+ category, 1+ measure)

### Performance Issues
- Limit data to recommended maximums (50 categories, 10 series)
- Use data reduction settings in Power BI if needed
- Check browser developer console for errors

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit changes (`git commit -am 'Add new feature'`)
4. Push to branch (`git push origin feature/improvement`)
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and feature requests, please use the GitHub Issues page.

---

**Built with ❤️ for the Power BI community**