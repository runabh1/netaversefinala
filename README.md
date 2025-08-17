# नेताverse.ai Command Center

This is a Next.js application built with Firebase Studio, serving as an AI-powered command center for political leaders. It provides a suite of tools to manage constituency issues, analyze news, counter political opponents, and prepare public addresses.

## Features

This application includes the following features:

### 1. Main Dashboard (`/`)

The central hub of the application, providing an at-a-glance overview of all key activities and metrics.

*   **Profile & Quick Actions**: Displays the user's profile and allows for quick selection of the active constituency. From here, you can instantly add a new **Scheme** or schedule a **Meeting**.
*   **Overview Cards**: Compact cards display vital statistics for "Total Schemes," "Development Projects," and "Active Issues," complete with progress circles for a quick visual summary.
*   **Meetings & Calendar**: An interactive calendar allows you to select any date to view or add to your schedule. The "Today's Agenda" pane shows all scheduled events for the selected day, and you can add new agenda items directly.
*   **Top 3 Urgent Issues**: This card dynamically fetches and displays the three most critical problems for the currently selected constituency, powered by an AI analysis of recent news. Issues are prioritized by severity (High, Medium, Low).
*   **Live Pulse Ticker**: A continuous, scrolling banner at the bottom of the dashboard that displays the current day's agenda items for constant awareness.
*   **Scheme Completion Chart**: A bar chart that visualizes the rate of scheme completion on a monthly basis, helping you track progress over time.

### 2. BirodhiBot™ (`/dashboard/birodhi-bot`)

An AI-powered bot designed to analyze political opposition and craft powerful responses.

*   **Opponent Text Analysis**: Paste any text from an opponent (e.g., speech, article, social media post).
*   **Multi-Language Rebuttal**: Generate responses in Assamese, English, or Hindi.
*   **Generate Rebuttals**: The AI analyzes the text for weaknesses and generates:
    *   A main, powerful rebuttal to dismantle the opponent's argument.
    *   Concise talking points for speeches or press conferences.
    *   Ready-to-use draft tweets to counter the narrative on social media.

### 3. Constituency AI Pulseboard (`/dashboard/constituency-pulse`)

Provides deep insights and analysis on specific constituencies by analyzing recent news.

*   **Constituency Selection**: Choose a constituency to get its latest pulse report.
*   **AI-Powered Report**: The tool fetches recent news and generates a detailed report including:
    *   An **Overall Sentiment Summary** of the public mood.
    *   A list of **Detailed Issues**, each with a summary, issue category, sentiment (Positive/Negative/Neutral), urgency score, political risk score, and a recommended action.

### 4. AI News Portal (`/dashboard/news-portal`)

Your daily briefing of AI-summarized news from across Assam.

*   **Latest Headlines**: Fetches the most recent news articles.
*   **AI Summaries**: Provides concise, one or two-sentence summaries of each article, saving you time.
*   **Language Selection**: View summaries in either English or Assamese.
*   **Direct Links**: Includes links to the original articles for deeper reading.

### 5. Constituency Problem Checker (`/dashboard/problem-checker`)

Helps identify and analyze potential problems in a specific constituency based on news reports.

*   **Targeted Analysis**: Select a constituency and language for the analysis.
*   **Problem Identification**: The AI scans news articles and identifies key problems, providing for each:
    *   A descriptive title and a detailed summary.
    *   A severity level (Low, Medium, High).
    *   A list of the source news articles.

### 6. AI Speech Generator (`/dashboard/speech-generator`)

Generates high-quality, tailored speeches for any occasion.

*   **Contextual Input**: Provide the constituency, topic, desired tone (Inspirational, Aggressive, Formal, Empathetic), and language (Assamese or English).
*   **Custom Speech Generation**: The AI crafts a well-structured and impactful speech that incorporates local context and resonates with the target audience.

### 7. Legal & Political Advisor (`/dashboard/legal-advisor`)

An AI-powered GPT to provide expert guidance on legal and political matters for Indian leaders.

*   **Simplified Explanations**: Get clear, non-technical explanations of laws, policies, and government schemes.
*   **Compliance Guidance**: Receive advice on legal compliance for speeches, campaigns, and constituency work.
*   **Risk Assessment**: The AI assesses political strategies against the Constitution, Representation of People’s Act, Model Code of Conduct, and other relevant laws.
*   **Safe Alternatives**: If a suggested action is risky, the advisor will propose a safe, compliant alternative.
*   **MSME Scheme Guidance**: Understand how policies and subsidies affect small businesses and entrepreneurs.
*   **Cites Sources**: The advisor always cites the source law or policy for its recommendations.

### 8. Settings (`/dashboard/settings`)

Manage your account and application preferences.

*   **Profile**: Update your personal details.
*   **Subscription**: View and manage your subscription plan.
*   **Language**: Set your preferred language for the user interface.

To get started with the code, take a look at `/src/app/page.tsx`.
