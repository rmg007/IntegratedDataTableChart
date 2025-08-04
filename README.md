# IntegratedDataTableChart v1.1.0 - Enterprise Edition

A Power BI custom visual that combines interactive charts with perfectly aligned data tables, featuring enterprise-grade enhancements including TypeScript type safety, RTL language support, and theme-aware accessibility.

## 🚀 Quick Start

### 1. Preview with Sample Data
Open the live preview:
```
http://localhost:5000/preview.html
```

### 2. Download for Power BI
- **File**: `IntegratedDataTableChart.pbiviz`
- **Size**: ~25KB (optimized for enterprise deployment)
- **Compatible**: Power BI Desktop 2020+ and Power BI Service

### 3. Import into Power BI
1. Open Power BI Desktop
2. Go to **File > Import > Power BI Visual**
3. Select `IntegratedDataTableChart.pbiviz`
4. Click **Import**
5. Visual appears in Visualizations pane

## ✨ Enterprise Features v1.1.0

- **TypeScript Type Safety**: Complete enum system for maintainable code
- **RTL Language Support**: Automatic detection for Arabic, Hebrew, Farsi, etc.
- **Theme-Aware Colors**: High-contrast mode and accessibility compliance
- **Scoped CSS Styling**: Conflict-free deployment with unique prefixes
- **Enhanced Error Handling**: Translucent overlays with retry mechanisms
- **Series Visibility Controls**: Individual series show/hide toggles
- **Pixel-Perfect Alignment**: Charts and tables align seamlessly for export

## 📊 Chart Types Supported

- **Column Charts**: Standard vertical bars with data labels
- **Stacked Column**: Multiple series stacked vertically
- **Line Charts**: Trend visualization with optional trendlines
- **Combo Charts**: Mixed column and line visualization

## 🌍 International Support

- **RTL Languages**: Arabic, Hebrew, Farsi, Urdu automatic layout
- **High Contrast**: WCAG accessibility compliance
- **Screen Readers**: Full ARIA label support
- **Keyboard Navigation**: Complete keyboard accessibility

## 🛠️ Data Requirements

### Required Data Roles
- **Category (Axis)**: Text field for chart categories
- **Values (Measures)**: Numeric fields for visualization
- **Series (Legend)**: Optional grouping field

### Sample Data Format
```
Quarter | Series        | Value
--------|---------------|-------
Q1 2023 | Permits Issued| 659
Q1 2023 | Permits Approved| 623
Q2 2023 | Permits Issued| 712
Q2 2023 | Permits Approved| 678
```

## ⚙️ Configuration Options

### Chart Settings
- Chart Type selection (Column, Stacked, Line, Combo)
- Data table visibility toggle
- Data labels show/hide
- Trendline options for trend analysis

### Format Options
- Number formatting (Auto, Number, Percentage)
- Decimal place precision (0-5)
- Font size and color customization
- Border and styling options

### Series Management
- Individual series visibility controls
- Custom color palette assignment
- Series-specific formatting options

## 🔧 Technical Specifications

- **Framework**: Power BI Custom Visual SDK v5.9.0
- **Rendering**: D3.js v7 with SVG charts
- **Layout**: CSS Grid for pixel-perfect table alignment
- **TypeScript**: ES2020 with strict mode enabled
- **Build System**: npm scripts with Jest testing

## 📁 Project Structure

```
src/
├── visual.ts          # Main visual implementation
├── settings.ts        # Type-safe configuration
├── chart.ts           # D3 chart rendering engine
├── datatable.ts       # CSS Grid table component
├── utils.ts           # Data parsing utilities
├── enums.ts           # TypeScript enums & constants
├── rtl-support.ts     # RTL language detection
├── error-handler.ts   # Enterprise error handling
└── styles/visual.less # Scoped styling reference
```

## 📋 Build Information

- **Version**: 1.1.0.0 (Enterprise Edition)
- **Build Date**: August 4, 2025
- **TypeScript**: Successfully compiled
- **Tests**: Capabilities validation passing
- **Package**: Ready for enterprise deployment

## 🆘 Support

### Common Issues
1. **Import Failed**: Ensure Power BI Desktop 2020+
2. **Chart Not Rendering**: Check data field mappings
3. **Table Misaligned**: Verify container dimensions
4. **RTL Issues**: Check browser language settings

### Resources
- **Documentation**: `deployment-guide.md`
- **Sample Data**: `sample-data.json`
- **Preview**: `preview.html`
- **Build Info**: `build-info.json`

---

**Enterprise-Ready Power BI Visual** | Compatible with Power BI Desktop 2020+ and Power BI Service