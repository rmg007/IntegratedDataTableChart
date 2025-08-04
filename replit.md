# Overview

This is a Power BI custom visual called "Integrated Data Table Chart" that combines interactive charts with perfectly aligned data tables. The visual provides Excel-like functionality where users can display column charts, stacked charts, line charts, or combo charts alongside an integrated data table that shows the underlying data with consistent formatting and color coding.

The visual supports multiple chart types (Column, Stacked Column, Line, Combo), comprehensive formatting options, trendline overlays, and accessibility features. It's built using the Power BI Custom Visual SDK with D3.js for chart rendering and CSS Grid for table layout.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: Power BI Custom Visual SDK (version 5.9.0) with TypeScript
- **Chart Rendering**: D3.js v7 for SVG-based chart visualization
- **Layout Engine**: CSS Grid for data table alignment with chart elements
- **Styling**: LESS preprocessor for component styling with accessibility support

## Core Components
- **Visual Controller** (`visual.ts`): Main IVisual implementation that orchestrates chart and table rendering
- **Chart Engine** (`chart.ts`): D3-based chart renderer supporting multiple chart types and trendlines
- **Data Table** (`datatable.ts`): CSS Grid-based table component with pixel-perfect chart alignment
- **Settings Manager** (`settings.ts`): Strongly-typed configuration interface for formatting pane integration
- **Data Parser** (`utils.ts`): Data transformation utilities for Power BI DataView processing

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
- **pbiviz package**: Power BI visual packaging for distribution