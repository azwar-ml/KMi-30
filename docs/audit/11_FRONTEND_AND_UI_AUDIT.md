# Frontend and UI

Next App Router, React Query, Context/localStorage, Tailwind, motion and charting. RootLayout provides fonts, query and auth context. Dashboard layout encloses children with ProtectedRoute and Sidebar. Route groups remove their names from the URL.

| Route | Source under frontend/src/app | Data and interaction | Assessment |
| --- | --- | --- | --- |
| / | page.tsx and (dashboard)/page.tsx | Auth state/redirect, stock selection, ticker, memo, DCF and dashboard widgets | Conflicting definitions. Several type mismatches verified. |
| /login | (auth)/login/page.tsx | React Hook Form/Zod to AuthContext/POST login, errors and pending state | Form and navigation static only. |
| /register | (auth)/register/page.tsx | Form rules including password confirmation, POST register | Working session unverified. |
| /markets | (dashboard)/markets/page.tsx | Query pagination, search and load more | Search debouncing callback does not govern the immediate query term. |
| /ai-committee | (dashboard)/ai-committee/page.tsx | KMI-30 selection and IntelligenceMemo | Gemini backend and fixtures. No interactive research agent. |
| /news | (dashboard)/news/page.tsx | News and macro list; external links and sentiment badges | News fallback and literal macro figures. |
| /shariah | (dashboard)/shariah/page.tsx | Summary + noncompliant queries | Summary route missing on backend. |
| /admin | (dashboard)/admin/page.tsx | Sync/audit mutations and expandable log queries | Historical mutation call has verified type error. |
| /health | (dashboard)/health/page.tsx | Health query and opt-in Gemini ping | Database state with simulated Gemini. |
| /faq | (dashboard)/faq/page.tsx | Accordion and fixed resource links | Content is local. |

Sidebar and TopTicker handle navigation and symbol selection. StockDataTable uses pagination/list hooks and a typed row that expects fields missing on the actual StockItem type. CandlestickChart configures lightweight-charts and has four verified compiler diagnostics. MacroRiskMatrix expects data props. DCFSliderLab uses interactive rates and fixture cash flow. IntelligenceMemo uses symbol-query data, progressive sections and fixed styling. AdminPulseWidget surfaces health. MarketNewsWidget, FAQAccordion, scorecard, freshness and Shariah badge render formatted data. WidgetErrorBoundary and app/error.tsx provide recovery views. Component-level imports and callbacks are indexed in the registry.

Responsive utility classes and form semantics exist. Keyboard, focus, contrast, small-screen layout, charts, loading and fallback states were not visually verified. No screenshot was captured because a safe current-source frontend build was unavailable. No dedicated company route, public marketing site, watchlist, portfolio accounting, subscription, reports or user-settings page was located.
