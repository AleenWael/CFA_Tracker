// Component (sub-topic) breakdown of every learning module, keyed by module id.
// Each component is ticked off, with its quiz score, as it is studied.
// Every topic except Quantitative Methods follows Kaplan Schweser's module
// split (Readings 12–102), so each component has its own Kaplan module quiz;
// Quant (already finished) keeps best-guess section lists.
// Ticks and quiz scores are stored by position: when a list changes, the
// tracker's plan version must reset that module's ticks (see migrate()).
window.CFA_COMPONENTS = {
  // ---------- Quantitative Methods ----------
  'qm-1': ['Holding period return','Arithmetic, geometric and harmonic means','Money-weighted vs time-weighted returns','Annualized returns','Continuously compounded returns'],
  'qm-2': ['Gross vs net returns','Pre-tax vs after-tax returns','Real vs nominal returns','Leveraged returns','Returns on different instruments'],
  'qm-3': ['Properties of a valid benchmark','Types of benchmarks','Active return and tracking error','Risk-adjusted performance measures'],
  'qm-4': ['Present and future value of a single cash flow','Annuities and perpetuities','Uneven cash flows','Implied returns and growth rates','Cash flow additivity and no-arbitrage','TVM applied to bonds and equities'],
  'qm-5': ['Central tendency and location (quantiles)','Dispersion: range, MAD, variance, SD, CV','Downside deviation and target semideviation','Skewness and kurtosis','Covariance and correlation'],
  'qm-6': ['Probability concepts and expected value','Uniform and binomial distributions','Normal distribution and z-scores','Lognormal distribution','Student\'s t, chi-square and F','Shortfall risk and safety-first ratio'],
  'qm-7': ['Sampling methods and sampling error','Central limit theorem and standard error','Point and interval estimates','Resampling: bootstrap and jackknife','Hypothesis testing steps, Type I/II errors, p-values','Tests of means, variances and correlation','Parametric vs nonparametric tests'],
  'qm-8': ['Portfolio expected return and variance','Covariance and correlation of asset returns','Diversification effect','Probability trees and conditional expectations','Bayes\' formula'],
  'qm-9': ['Lognormal model of asset prices','Monte Carlo simulation steps','Historical simulation','Bootstrapping','Uses and limitations of simulation'],
  'qm-10': ['Regression model and assumptions','Estimating coefficients (OLS)','ANOVA, R² and standard error of estimate','Hypothesis tests on coefficients','Prediction intervals','Functional forms (log-lin, lin-log, log-log)'],
  'qm-11': ['Big data characteristics','Fintech and alternative data','Machine learning: supervised, unsupervised, deep learning','Overfitting and underfitting','Data processing, visualization and text analytics'],

  // ---------- Portfolio Construction (Kaplan Readings 87–92) ----------
  'pc-1': ['87.1 Historical Risk and Return','87.2 Risk Aversion','87.3 Portfolio Standard Deviation','87.4 The Efficient Frontier'],
  'pc-2': ['88.1 Systematic Risk and Beta','88.2 The CAPM and the SML'],
  'pc-3': ['89.1 Portfolio Management Process','89.2 Asset Management and Pooled Investments'],
  'pc-4': ['90.1 Portfolio Planning and Construction'],
  'pc-5': ['91.1 Cognitive Errors vs. Emotional Biases','91.2 Emotional Biases'],
  'pc-6': ['92.1 Introduction to Risk Management'],

  // ---------- Financial Statement Analysis (Kaplan Readings 27–38) ----------
  'fsa-1': ['27.1 Financial Statement Roles'],
  'fsa-2': ['28.1 Revenue Recognition','28.2 Expense Recognition','28.3 Nonrecurring Items','28.4 Earnings Per Share','28.5 Ratios and Common-Size Income Statements'],
  'fsa-3': ['29.1 Intangible Assets and Marketable Securities','29.2 Common-Size Balance Sheets'],
  'fsa-4': ['30.1 Cash Flow Introduction and Direct Method CFO','30.2 Indirect Method CFO','30.3 Investing and Financing Cash Flows and IFRS/US GAAP Differences'],
  'fsa-5': ['31.1 Analyzing Statements of Cash Flows II'],
  'fsa-6': ['32.1 Inventory Measurement','32.2 Inflation Impact on FIFO and LIFO','32.3 Presentation and Disclosure'],
  'fsa-7': ['33.1 Intangible Long-Lived Assets','33.2 Impairment and Derecognition','33.3 Long-Term Asset Disclosures'],
  'fsa-8': ['34.1 Leases','34.2 Deferred Compensation and Disclosures'],
  'fsa-9': ['35.1 Differences Between Accounting Profit and Taxable Income','35.2 Deferred Tax Assets and Liabilities','35.3 Tax Rates and Disclosures'],
  'fsa-10': ['36.1 Reporting Quality','36.2 Accounting Choices and Estimates','36.3 Warning Signs'],
  'fsa-11': ['37.1 Introduction to Financial Ratios','37.2 Financial Ratios, Part 1','37.3 Financial Ratios, Part 2','37.4 DuPont Analysis','37.5 Industry-Specific Financial Ratios'],
  'fsa-12': ['38.1 Financial Statement Modeling'],

  // ---------- Corporate Finance (Kaplan Readings 20–26) ----------
  'cf-1': ['20.1 Features of Corporate Issuers'],
  'cf-2': ['21.1 Stakeholders and ESG Factors'],
  'cf-3': ['22.1 Corporate Governance'],
  'cf-4': ['23.1 Liquidity Measures and Management'],
  'cf-5': ['24.1 Capital Investments and Project Measures','24.2 Capital Allocation Principles and Real Options'],
  'cf-6': ['25.1 Weighted-Average Cost of Capital','25.2 Capital Structure Theories'],
  'cf-7': ['26.1 Business Model Features and Types'],

  // ---------- Equities (Kaplan Readings 39–50) ----------
  'eq-1': ['39.1 Public and Private Equity Investments'],
  'eq-2': ['40.1 Rights of Equity Shareholders'],
  'eq-3': ['41.1 Equity Markets and Exchanges','41.2 Equity Indexes and Liquidity Measures'],
  'eq-4': ['42.1 Dividends, Stock Splits, and Share Repurchases','42.2 Return Calculations for Equities'],
  'eq-5': ['43.1 Measures and Models of Equity Value'],
  'eq-6': ['44.1 Cash Flow Metrics','44.2 Valuation Models','44.3 Model Limitations and Preferred Stock Valuation'],
  'eq-7': ['45.1 Price Multiples and Equity Valuation','45.2 Price and Enterprise Value Multiples','45.3 Peer Groups and Multiples-Based Valuation'],
  'eq-8': ['46.1 Financial Statement Forecast Models','46.2 Models Based on Company Characteristics'],
  'eq-9': ['47.1 Industry Analysis Framework','47.2 Porter\'s Five Forces and PESTLE Analysis'],
  'eq-10': ['48.1 Corporate Strategy and Industry Position','48.2 Revenue, Profitability, and Capital'],
  'eq-11': ['49.1 Equity Analyst Research Reports'],
  'eq-12': ['50.1 Estimating the Cost of Equity With the Market Model and CAPM','50.2 Arbitrage Pricing Theory'],

  // ---------- Fixed Income (Kaplan Readings 51–69) ----------
  'fi-1': ['51.1 Fixed-Income Instrument Features'],
  'fi-2': ['52.1 Fixed-Income Cash Flows and Types'],
  'fi-3': ['53.1 Fixed-Income Issuance and Trading'],
  'fi-4': ['54.1 Fixed-Income Markets for Corporate Issuers'],
  'fi-5': ['55.1 Fixed-Income Markets for Government Issuers'],
  'fi-6': ['56.1 Fixed-Income Bond Valuation: Prices and Yields'],
  'fi-7': ['57.1 Yield and Yield Spread Measures for Fixed-Rate Bonds'],
  'fi-8': ['58.1 Yield and Yield Spread Measures for Floating-Rate Instruments'],
  'fi-9': ['59.1 The Term Structure of Interest Rates: Spot, Par, and Forward Curves'],
  'fi-10': ['60.1 Interest Rate Risk and Return'],
  'fi-11': ['61.1 Yield-Based Bond Duration Measures and Properties'],
  'fi-12': ['62.1 Yield-Based Bond Convexity and Portfolio Properties'],
  'fi-13': ['63.1 Curve-Based and Empirical Fixed-Income Risk Measures'],
  'fi-14': ['64.1 Credit Risk'],
  'fi-15': ['65.1 Credit Analysis for Government Issuers'],
  'fi-16': ['66.1 Credit Analysis for Corporate Issuers'],
  'fi-17': ['67.1 Fixed-Income Securitization'],
  'fi-18': ['68.1 Asset-Backed Security (ABS) Instrument and Market Features'],
  'fi-19': ['69.1 Mortgage-Backed Security (MBS) Instrument and Market Features'],

  // ---------- Alternative Investments (Kaplan Readings 80–86) ----------
  'ai-1': ['80.1 Alternative Investment Structures'],
  'ai-2': ['81.1 Performance Appraisal and Return Calculations'],
  'ai-3': ['82.1 Private Capital'],
  'ai-4': ['83.1 Real Estate','83.2 Infrastructure'],
  'ai-5': ['84.1 Farmland, Timberland, and Commodities'],
  'ai-6': ['85.1 Hedge Funds'],
  'ai-7': ['86.1 Distributed Ledger Technology','86.2 Digital Asset Characteristics'],

  // ---------- Economics (Kaplan Readings 12–19) ----------
  'ec-1': ['12.1 Breakeven, Shutdown, and Scale','12.2 Characteristics of Market Structures','12.3 Identifying Market Structures'],
  'ec-2': ['13.1 Business Cycles'],
  'ec-3': ['14.1 Fiscal Policy Objectives','14.2 Fiscal Policy Tools and Implementation'],
  'ec-4': ['15.1 Central Bank Objectives and Tools','15.2 Monetary Policy Effects and Limitations'],
  'ec-5': ['16.1 Geopolitics'],
  'ec-6': ['17.1 International Trade'],
  'ec-7': ['18.1 The Foreign Exchange Market','18.2 Managing Exchange Rates'],
  'ec-8': ['19.1 Foreign Exchange Rates'],

  // ---------- Derivatives (Kaplan Readings 70–79) ----------
  'de-1': ['70.1 Derivatives Markets'],
  'de-2': ['71.1 Forwards and Futures','71.2 Swaps and Options'],
  'de-3': ['72.1 Uses, Benefits, and Risks of Derivatives'],
  'de-4': ['73.1 Arbitrage, Replication, and Carrying Costs'],
  'de-5': ['74.1 Forward Contract Valuation'],
  'de-6': ['75.1 Futures Valuation'],
  'de-7': ['76.1 Swap Valuation'],
  'de-8': ['77.1 Option Valuation'],
  'de-9': ['78.1 Put-Call Parity'],
  'de-10': ['79.1 Binomial Model for Option Values'],

  // ---------- Ethics (Kaplan Readings 93–102) ----------
  'et-1': ['93.1 Ethics and Trust'],
  'et-2': ['94.1 Code and Standards'],
  'et-3': ['95.1 Guidance for Standards I(A), I(B), I(C), I(D), and I(E)'],
  'et-4': ['96.1 Guidance for Standards II(A) and II(B)'],
  'et-5': ['97.1 Guidance for Standards III(A), III(B), III(C), III(D), and III(E)'],
  'et-6': ['98.1 Guidance for Standards IV(A), IV(B), and IV(C)'],
  'et-7': ['99.1 Guidance for Standards V(A), V(B), and V(C)'],
  'et-8': ['100.1 Guidance for Standards VI(A), VI(B), and VI(C)'],
  'et-9': ['101.1 Guidance for Standards VII(A) and VII(B)'],
  'et-10': ['102.1 Ethics Application']
};
