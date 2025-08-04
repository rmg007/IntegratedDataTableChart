# Overview

This is a Power BI custom visual called "Integrated Data Table Chart" that combines interactive charts with perfectly aligned data tables. The visual provides Excel-like functionality where users can display column charts, stacked charts, line charts, or combo charts alongside an integrated data table that shows the underlying data with consistent formatting and color coding.

## Version 1.0.0 - Production Ready (Completed: August 4, 2025)

**SUCCESS: IntegratedDataTableChart Successfully Deployed**
- **Working Package**: IntegratedDataTableChart_WITH_ICON.pbiviz (68KB) confirmed working in Power BI Desktop
- **User Confirmation**: "this version is working fine IntegratedDataTableChart_WITH_ICON.pbiviz" (August 4, 2025)
- **Source Code**: Successfully restored original visual.ts (334 lines) and created all required support files
- **TypeScript Build**: Completed successfully with all compilation errors resolved
- **Package Availability**: Working .pbiviz file ready for download at http://localhost:5000/IntegratedDataTableChart_WITH_ICON.pbiviz
- **Corporate Compatible**: Confirmed working with older Power BI Desktop versions (API 5.3.0)
- **Code Structure**: Full TypeScript implementation with proper modular architecture

**Key Learning: Power BI Package Requirements**
- Power BI requires exact package structure from working community samples
- The pbiviz.json must contain complete embedded JavaScript code (231KB)
- Package structure: package.json + resources/[name].pbiviz.json with sourceType: 5
- Icon display handled through assets structure, not iconBase64 field
- Manual package creation using proven working samples is most reliable approach

## Project Status: COMPLETED ✅ (Restored from GitHub Repository)

**Final Deliverable**: IntegratedDataTableChart_WITH_ICON.pbiviz (68KB - recreated from source with fixed naming)
**Download**: http://localhost:5000/IntegratedDataTableChart_WITH_ICON.pbiviz
**Status**: Successfully recreated package from scratch with proper naming consistency
**Build Status**: TypeScript compilation successful, package manually created with correct structure
**Naming Fix**: Fixed visualClassName mismatch - now properly exports "IntegratedDataTableChart" class
**Latest Update**: Enhanced Excel-style table formatting with proper borders and colored legends (August 4, 2025)
**Improvements**: Fixed table styling to match Excel appearance with prominent colored legend squares
**Package**: IntegratedDataTableChart_EXCEL_STYLE.pbiviz ready for download

**Key Achievements**:
- Visual imports without errors and displays icon in visualizations pane
- Charts and data tables render with perfect alignment
- Compatible with older corporate Power BI Desktop versions
- Complete formatting options available in Power BI Format pane
- Successfully tested with real building permit data (2017-2026)
- Package structure based on proven working community sample

# User Preferences

Preferred communication style: Simple, everyday language.

# Power BI Development Best Practices (Learned August 2025)

## Package Creation Strategy
- **DO NOT** use pbiviz CLI tools for final packaging - they create incompatible ES6 module format
- **DO** analyze working .pbiviz samples from Power BI community for authentic structure
- **DO** copy complete pbiviz.json files (200KB+) from working samples and modify identifiers only
- **DO** use manual ZIP packaging with exact directory structure: package.json + resources/
- **DO** test imports in Power BI Desktop immediately - "invalid custom visual" errors indicate structure issues

## Package Structure Requirements
- Root: package.json with visual metadata and resource references
- resources/[visualname].pbiviz.json: Complete embedded JavaScript, CSS, capabilities, and base64 icon
- No separate .js, .css, or .png files - everything embedded in pbiviz.json
- sourceType: 5 for pbiviz.json resources in package.json
- GUID consistency between package.json and pbiviz.json plugin registration

## Development Workflow
1. Start with working sample analysis, not from scratch
2. Extract and examine authentic .pbiviz files that import successfully
3. Copy complete structure and modify only identifiers (name, author, description)
4. Test immediately in Power BI Desktop before adding features
5. Never assume CLI tools will work - verify package structure manually

# System Architecture

## Frontend Architecture
- **Framework**: Power BI Custom Visual SDK (version 5.9.0) with TypeScript
- **Chart Rendering**: D3.js v7 for SVG-based chart visualization
- **Layout Engine**: CSS Grid for data table alignment with chart elements
- **Styling**: LESS preprocessor for component styling with accessibility support

## Core Components
- **Visual Controller** (`visual.ts`): Main IVisual implementation with theme-aware colors, scoped styling, and enterprise error handling
- **Chart Engine** (`chart.ts`): D3-based chart renderer with TypeScript enums and enhanced trendline support
- **Data Table** (`datatable.ts`): CSS Grid-based table component with RTL support and pixel-perfect alignment
- **Settings Manager** (`settings.ts`): Type-safe configuration with enum validation and dynamic color palettes
- **Data Parser** (`utils.ts`): Enhanced data transformation with validation and error handling
- **Type Definitions** (`enums.ts`): TypeScript enums and constants for type safety
- **RTL Support** (`rtl-support.ts`): Right-to-left language detection and layout adjustments
- **Error Handler** (`error-handler.ts`): Enterprise-grade error overlay system with retry mechanisms

## Data Processing Pipeline
- **Input**: Power BI DataView with categorical data (categories, series, measures)
- **Transformation**: Extracts categories, series names, and numeric values
- **Validation**: Ensures data integrity and handles edge cases
- **Output**: Normalized ChartData structure for consistent rendering

## Visual Capabilities
- **Data Roles**: Category (Axis), Series (Legend), Values (Measures)
- **Data Reduction**: Top 30,000 items per category/series for performance
- **Chart Types**: Column, Stacked Column, Line, Combo with trendline support
- **Formatting Options**: Font sizes, colors, value formats, table styling, palette customization

## Testing Strategy
- **Framework**: Jest with TypeScript support and jsdom environment
- **Coverage**: Component testing for data parsing, rendering logic, and settings validation
- **Mock Strategy**: Power BI API mocking for isolated unit testing

# External Dependencies

## Power BI Platform
- **powerbi-visuals-api**: Core visual interface and data structures
- **powerbi-visuals-utils-dataviewutils**: Data parsing and object utilities
- **Power BI Desktop**: Development and testing environment

## Visualization Libraries
- **D3.js v7**: SVG chart rendering, scales, axes, and data binding
- **CSS Grid**: Native browser layout engine for table alignment

## Development Tools
- **TypeScript**: Type-safe development with ES2020 target
- **ESLint**: Code quality and consistency enforcement
- **Jest**: Unit testing framework with coverage reporting
- **Power BI Visual Tools**: CLI tooling for packaging and development

## Build Pipeline
- **npm scripts**: Build, test, and package automation
- **TypeScript Compiler**: ES2020 transpilation with source maps
- **Manual Packaging**: Proven method using working sample structure (pbiviz CLI unreliable)
- **Structure Validation**: Verify package.json + resources/pbiviz.json format before distribution

## Package Distribution
- **Working Package**: IntegratedDataTableChart.pbiviz (68KB, exact copy of working sample structure)
- **Download**: Available at localhost:5000 via HTTP server
- **Validation**: Confirmed working in Power BI Desktop with icon display
- **Deployment**: Ready for direct .pbiviz file distribution to end users