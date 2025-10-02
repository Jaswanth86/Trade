# **App Name**: Trade Flow Analytics

## Core Features:

- Dockerized Redpanda: Docker setup for Redpanda broker & console to manage real-time trading data infrastructure.
- CSV to Redpanda Ingestion: Script to stream trades data (from trades_data.csv) into trade-data topic on Redpanda, converting each row to JSON format.
- RSI Calculation Engine: Backend microservice in Rust consumes trade data to calculate 14-period Relative Strength Index (RSI) for selected tokens.
- RSI Data Publishing: Microservice in Rust publisheCalculations to a backend system using rust for data analysis, triggering data visualization and insights as necessary.
- Next.js Frontend: Real-time dashboard displays tokens and RSI values. Tool enables you to perform data fetching
- Intuitive Charting Library Integration: Visualize streaming token data from pump.fun with chart.js and recharts with streaming from redpanda, so as to provide insights

## Style Guidelines:

- Primary color: Deep blue (#2E3192) to convey trust and stability, reflecting a reliable financial tool.
- Background color: Light blue (#E0F2F7), creating a calm and analytical atmosphere.
- Accent color: Bright Yellow (#FFDA63) to highlight crucial data points and actions.
- Headline font: 'Space Grotesk' (sans-serif) for a modern, data-driven look; great for headlines
- Body font: 'Inter' (sans-serif) to ensure readability for trading information; for longer text
- Use clear, geometric icons to represent different aspects of trading and data analysis.
- Clean and organized layout for displaying numerical data