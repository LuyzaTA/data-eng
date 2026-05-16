export interface Lesson {
  slug: string;
  title: string;
  duration: string;
  description: string;
  content: string[];
  tools?: string[];
  concepts?: string[];
}

export interface Module {
  slug: string;
  title: string;
  lessons: Lesson[];
}

export interface Section {
  slug: string;
  number: string;
  emoji: string;
  title: string;
  description: string;
  tags: string[];
  accent: string;
  color: string;
  textColor: string;
  borderColor: string;
  modules: Module[];
}

export const curriculum: Section[] = [
  {
    slug: "foundations",
    number: "01",
    emoji: "🏗️",
    title: "Foundations",
    description: "SQL, Python, Linux/CLI, and core programming skills every data engineer must master.",
    tags: ["SQL", "Python", "Linux", "Git"],
    accent: "#3b82f6",
    color: "from-blue-500/20 to-blue-600/10",
    textColor: "text-blue-400",
    borderColor: "border-blue-500/30",
    modules: [
      {
        slug: "sql-mastery",
        title: "SQL Mastery",
        lessons: [
          {
            slug: "sql-fundamentals",
            title: "SQL Fundamentals & Query Patterns",
            duration: "90 min",
            description: "DDL, DML, joins, subqueries, and window functions that power every data pipeline.",
            content: [
              "SQL is the lingua franca of data engineering. From querying raw tables to writing transformation logic in dbt, mastery of SQL is non-negotiable.",
              "Core DDL/DML: CREATE, ALTER, DROP, INSERT, UPDATE, DELETE. Understanding transaction semantics and ACID properties is essential when writing reliable pipelines.",
              "Window functions are your superpower: ROW_NUMBER(), RANK(), DENSE_RANK(), LAG(), LEAD(), FIRST_VALUE(), LAST_VALUE(), and aggregate windows with PARTITION BY / ORDER BY.",
              "CTEs (Common Table Expressions) and recursive CTEs allow you to write readable, maintainable transformations. Prefer CTEs over deeply nested subqueries.",
              "Query performance: EXPLAIN plans, index strategies (B-Tree, Hash, Partial, Expression), statistics, and query planner behavior. Learn to read query costs.",
            ],
            tools: ["PostgreSQL", "DuckDB", "BigQuery", "Snowflake"],
            concepts: ["Window Functions", "CTEs", "Query Optimization", "Indexes", "ACID"],
          },
          {
            slug: "advanced-sql-analytics",
            title: "Advanced SQL for Analytics Engineering",
            duration: "75 min",
            description: "Slowly Changing Dimensions, incremental patterns, pivoting, and analytical patterns used in modern warehouses.",
            content: [
              "SCD Type 1 (overwrite), Type 2 (history rows with valid_from/valid_to), and Type 3 (previous/current columns) — understand the trade-offs and when to use each in a warehouse context.",
              "Incremental processing patterns: how to query only new or changed rows using watermarks, max timestamps, or CDC flags. This is the foundation of efficient pipeline design.",
              "PIVOT/UNPIVOT and conditional aggregation: transforming row-oriented data to columnar and back, essential for reporting and ML feature tables.",
              "JSON functions: JSON_EXTRACT, JSON_ARRAY_ELEMENTS, JSONB operations in PostgreSQL, and nested struct handling in BigQuery/Snowflake.",
              "Set operations: UNION ALL vs UNION, INTERSECT, EXCEPT. Understanding how the optimizer handles these shapes your transformation designs.",
            ],
            tools: ["dbt", "BigQuery", "Snowflake", "Redshift"],
            concepts: ["SCD", "Incremental Models", "JSON", "Analytical Patterns"],
          },
          {
            slug: "sql-performance-tuning",
            title: "SQL Performance Tuning at Scale",
            duration: "60 min",
            description: "Partitioning, clustering, materialization strategies, and cost optimization in cloud warehouses.",
            content: [
              "Partitioning vs clustering in BigQuery and Snowflake: partition pruning eliminates entire file scans; clustering (sort keys in Redshift) optimizes within-partition reads.",
              "Materialized views and incremental refresh strategies. Know when a materialized view beats a scheduled query and when it becomes a liability.",
              "Query concurrency and resource contention: warehouse sizing in Snowflake, slot management in BigQuery, concurrency scaling in Redshift.",
              "Cost modeling: scanning vs computing cost trade-offs. A well-partitioned table can be 100x cheaper to query. Learn to instrument and measure.",
              "Anti-patterns: SELECT *, DISTINCT as a crutch, unnecessary CROSS JOINs, non-sargable predicates, and implicit type casts that kill partition pruning.",
            ],
            tools: ["BigQuery", "Snowflake", "Redshift", "Databricks"],
            concepts: ["Partitioning", "Clustering", "Materialized Views", "Cost Optimization"],
          },
        ],
      },
      {
        slug: "python-for-de",
        title: "Python for Data Engineering",
        lessons: [
          {
            slug: "python-core-patterns",
            title: "Python Core Patterns for Data Engineering",
            duration: "90 min",
            description: "Beyond pandas: generators, async I/O, type hints, and writing production-grade Python pipelines.",
            content: [
              "Data engineering Python differs from data science Python. Focus on I/O, concurrency, reliability, and testability over interactivity and exploration.",
              "Generators and iterators for streaming large datasets without memory overflow. yield-based pipelines that process billions of rows without loading into memory.",
              "Type hints and dataclasses: modern Python (3.10+) typing with Pydantic v2 for schema validation, data contracts, and self-documenting pipeline code.",
              "Context managers and resource cleanup: ensuring database connections, file handles, and cloud SDK clients are properly closed even on failure paths.",
              "Error handling patterns: retry logic with exponential backoff (tenacity library), dead-letter queues, and idempotent operations for reliable pipelines.",
            ],
            tools: ["Python 3.12+", "Pydantic", "Tenacity", "uv"],
            concepts: ["Generators", "Type Hints", "Async I/O", "Error Handling"],
          },
          {
            slug: "python-data-tooling",
            title: "Python Data Tooling: Polars, DuckDB, and Arrow",
            duration: "75 min",
            description: "The modern Python data stack — Polars for fast dataframes, DuckDB for embedded OLAP, PyArrow for interoperability.",
            content: [
              "Polars: the pandas replacement built in Rust. Lazy evaluation, columnar memory, and multi-threaded execution. The default choice for local data processing in 2026.",
              "Polars lazy API: building a computation graph with scan_parquet/scan_csv, applying transformations, and executing with collect(). Memory-efficient and fast.",
              "DuckDB: an in-process OLAP engine that can query Parquet, CSV, JSON, Arrow, and even Pandas/Polars frames with SQL. Ideal for local analytics and testing pipelines.",
              "PyArrow and the Apache Arrow ecosystem: zero-copy data interchange between Spark, Polars, DuckDB, and other engines. Understanding the columnar memory format.",
              "Writing production ETL scripts: dependency injection, configuration via environment variables, structured logging with structlog, and proper CLI entry points.",
            ],
            tools: ["Polars", "DuckDB", "PyArrow", "structlog"],
            concepts: ["Columnar Processing", "Lazy Evaluation", "Arrow Format"],
          },
          {
            slug: "python-testing",
            title: "Testing Data Pipelines in Python",
            duration: "60 min",
            description: "Unit tests, integration tests, and contract testing for data pipelines — pytest patterns and test data strategies.",
            content: [
              "The testing pyramid for data pipelines: unit tests for transformation logic, integration tests for connector behavior, and end-to-end tests for pipeline correctness.",
              "pytest fixtures for test data: factory functions, in-memory DuckDB/SQLite databases, and mocked cloud storage using localstack or moto.",
              "Property-based testing with Hypothesis: generating edge-case inputs automatically to find bugs your hand-written test cases miss.",
              "Testing incremental logic: ensuring your pipeline correctly identifies new records, handles late-arriving data, and doesn't double-process.",
              "CI integration: running fast unit tests on every PR and slower integration tests nightly. Structuring tests for parallelism with pytest-xdist.",
            ],
            tools: ["pytest", "Hypothesis", "moto", "localstack"],
            concepts: ["Test Pyramid", "Fixtures", "Property Testing", "CI Testing"],
          },
        ],
      },
      {
        slug: "linux-git-cli",
        title: "Linux, CLI & Git",
        lessons: [
          {
            slug: "linux-cli-for-de",
            title: "Linux CLI for Data Engineers",
            duration: "60 min",
            description: "Shell scripting, file operations, process management, and the tools every DE uses daily.",
            content: [
              "File and stream processing: grep, awk, sed, cut, sort, uniq, wc, xargs. These tools can process gigabytes of CSV/JSON faster than a Python script.",
              "Process management: nohup, screen/tmux, background jobs, signals (SIGTERM, SIGKILL), and monitoring with ps/top/htop. Essential for running pipelines on remote machines.",
              "SSH, SCP, rsync: securely connecting to remote servers and transferring data. Understanding SSH agent forwarding for multi-hop connections.",
              "Environment management: .env files, export/source, and understanding how environment variables flow from shell to processes to Docker containers.",
              "Cron jobs: scheduling recurring tasks with crontab. Understanding cron syntax and why you'd choose a workflow orchestrator over cron for production pipelines.",
            ],
            tools: ["bash", "zsh", "tmux", "cron"],
            concepts: ["Shell Scripting", "Process Management", "Environment Variables"],
          },
          {
            slug: "git-for-data",
            title: "Git & Version Control for Data Teams",
            duration: "45 min",
            description: "Branching strategies, pull request workflows, and managing data artifacts with Git.",
            content: [
              "Trunk-based development vs Git Flow: how modern data teams structure their branching. Why short-lived feature branches and frequent merges reduce integration pain.",
              "Pre-commit hooks: running linters (SQLFluff, Ruff), formatters, and schema validation before commits reach the repository. The first line of data quality defense.",
              "Managing secrets: .gitignore patterns, git-secrets, and why you should never commit credentials even to private repositories.",
              "DVC (Data Version Control): tracking large data files, models, and pipeline outputs alongside code. Git for data artifacts.",
              "Conventional commits and semantic versioning: structured commit messages that enable automated changelogs and version bumps for data libraries and dbt packages.",
            ],
            tools: ["Git", "pre-commit", "DVC", "GitHub Actions"],
            concepts: ["Branching Strategy", "Pre-commit Hooks", "Data Versioning"],
          },
        ],
      },
    ],
  },
  {
    slug: "ingestion-integration",
    number: "02",
    emoji: "📥",
    title: "Data Ingestion & Integration",
    description: "ETL/ELT patterns, batch and streaming ingestion, CDC, and modern connector frameworks.",
    tags: ["ETL/ELT", "Airbyte", "dlt", "CDC", "Fivetran"],
    accent: "#10b981",
    color: "from-emerald-500/20 to-emerald-600/10",
    textColor: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    modules: [
      {
        slug: "etl-elt-patterns",
        title: "ETL vs ELT Patterns",
        lessons: [
          {
            slug: "etl-elt-fundamentals",
            title: "ETL vs ELT: Architecture Decision",
            duration: "60 min",
            description: "When to transform before loading vs. loading raw and transforming in the warehouse.",
            content: [
              "Traditional ETL (Extract → Transform → Load) made sense when warehouses were expensive compute. Data was cleaned, typed, and reduced before hitting the destination.",
              "Modern ELT (Extract → Load → Transform) loads raw data into cheap cloud storage first, then transforms inside the warehouse using SQL tools like dbt. This preserves history and enables re-transformation.",
              "The ELT shift was enabled by columnar cloud warehouses (Snowflake, BigQuery, Redshift) where storage is cheap ($20/TB/month) and compute scales elastically.",
              "Choosing ETL vs ELT: ETL when data is sensitive and must be masked before entering the warehouse, or when transformation requires complex logic unavailable in SQL. ELT for most modern analytics use cases.",
              "Reverse ETL: pushing transformed warehouse data back to operational tools (CRM, email platforms, ad platforms). Tools like Census and Hightouch power operational analytics.",
            ],
            tools: ["dbt", "Fivetran", "Airbyte", "Census"],
            concepts: ["ETL", "ELT", "Reverse ETL", "Data Flow"],
          },
          {
            slug: "batch-ingestion",
            title: "Batch Ingestion: Airbyte, dlt, and Fivetran",
            duration: "75 min",
            description: "Connecting sources to destinations at scale with managed and open-source connectors.",
            content: [
              "Airbyte: the open-source connector platform with 300+ pre-built connectors. Self-hosted or Airbyte Cloud. The connector development kit (CDK) lets you build custom sources in Python.",
              "dlt (data load tool): a lightweight Python framework for writing custom pipelines with automatic schema inference, incremental loading, and normalization. The developer-first ELT tool.",
              "dlt pipelines: defining sources (REST API, databases, files), resources (individual streams), and destinations (warehouses, lakehouses). Built-in state management for incremental loads.",
              "Fivetran: fully managed, maintenance-free connectors. The right choice when connector maintenance cost exceeds licensing cost. Strong for SaaS-to-warehouse pipelines.",
              "Schema evolution: handling upstream schema changes gracefully. Adding columns vs. changing types vs. renaming — and how each tool handles these without breaking downstream consumers.",
            ],
            tools: ["Airbyte", "dlt", "Fivetran", "Singer"],
            concepts: ["Connectors", "Schema Evolution", "Incremental Loading", "State Management"],
          },
        ],
      },
      {
        slug: "change-data-capture",
        title: "Change Data Capture (CDC)",
        lessons: [
          {
            slug: "cdc-fundamentals",
            title: "CDC: Capturing Database Changes in Real Time",
            duration: "75 min",
            description: "Log-based CDC with Debezium, database replication logs, and streaming database changes to your data platform.",
            content: [
              "CDC captures row-level changes (INSERT, UPDATE, DELETE) from a source database's write-ahead log (WAL in PostgreSQL, binlog in MySQL) and streams them to a target.",
              "Log-based CDC vs polling-based CDC: log-based reads the database's transaction log with zero impact on the source, while polling queries changed_at timestamps — simpler but misses DELETEs.",
              "Debezium: the leading open-source CDC platform. Connects to PostgreSQL, MySQL, MongoDB, Oracle, and more, publishing change events to Kafka topics in a standardized format.",
              "Operational concerns: slot management in PostgreSQL (WAL retention), binlog position tracking, handling schema changes mid-stream, and ensuring at-least-once delivery.",
              "CDC to lakehouse: landing Debezium events in Kafka → Flink/Spark streaming → Iceberg tables with MERGE operations. Handling late arrivals and out-of-order events.",
            ],
            tools: ["Debezium", "Kafka", "Apache Flink", "Airbyte CDC"],
            concepts: ["WAL", "Binlog", "At-Least-Once", "Schema Registry"],
          },
          {
            slug: "api-web-ingestion",
            title: "REST APIs, Webhooks & Web Data",
            duration: "60 min",
            description: "Building reliable HTTP-based ingestion pipelines with rate limiting, pagination, and authentication.",
            content: [
              "REST API patterns: pagination (cursor-based vs offset), rate limiting (exponential backoff, token bucket), authentication (API key, OAuth 2.0, JWT).",
              "Building a dlt REST API source: using the built-in REST client with automatic pagination detection, authentication management, and incremental state.",
              "Webhooks: receiving push-based events vs. polling-based pull. Implementing webhook receivers with proper HMAC signature validation and idempotency keys.",
              "GraphQL ingestion: querying nested objects, handling N+1 problems, and flattening nested JSON to relational tables.",
              "Web scraping responsibly: robots.txt, rate limiting, rotating user agents, and legal/ethical considerations. When scraping is appropriate and when to use official APIs.",
            ],
            tools: ["dlt", "httpx", "Playwright", "Airbyte"],
            concepts: ["Pagination", "Rate Limiting", "OAuth 2.0", "Webhooks", "Idempotency"],
          },
        ],
      },
    ],
  },
  {
    slug: "storage-architecture",
    number: "03",
    emoji: "🗄️",
    title: "Storage & Architecture",
    description: "Data warehouses, data lakes, lakehouses, data mesh, and choosing the right architecture for your use case.",
    tags: ["Snowflake", "BigQuery", "Iceberg", "Data Mesh", "Lakehouse"],
    accent: "#8b5cf6",
    color: "from-violet-500/20 to-violet-600/10",
    textColor: "text-violet-400",
    borderColor: "border-violet-500/30",
    modules: [
      {
        slug: "data-warehouses",
        title: "Cloud Data Warehouses",
        lessons: [
          {
            slug: "warehouse-landscape",
            title: "Cloud Warehouse Landscape: Snowflake, BigQuery, Redshift",
            duration: "75 min",
            description: "Architecture differences, pricing models, and when to choose each platform.",
            content: [
              "Snowflake: shared-disk architecture with separate storage (S3) and compute (virtual warehouses). Multi-cluster warehouses for concurrency. Per-second billing on compute.",
              "BigQuery: serverless — no warehouse sizing, automatic scaling, slot-based billing. Columnar storage in Capacitor format. Strong for ML integration with BigQuery ML.",
              "Amazon Redshift: Redshift Serverless or provisioned clusters. RA3 nodes with managed storage. Deep AWS integration via Spectrum, Glue, and S3.",
              "Databricks SQL: runs on the lakehouse — queries Iceberg/Delta tables directly. Photon engine for vectorized execution. Best when your data already lives on Databricks.",
              "Pricing reality: Snowflake separates storage and compute costs; BigQuery charges per TB scanned (or flat-rate slots); Redshift charges for cluster-hours. Model your workload before committing.",
            ],
            tools: ["Snowflake", "BigQuery", "Redshift", "Databricks SQL"],
            concepts: ["Columnar Storage", "MPP", "Serverless", "Cost Modeling"],
          },
        ],
      },
      {
        slug: "data-lakehouse",
        title: "Data Lakehouse Architecture",
        lessons: [
          {
            slug: "lakehouse-fundamentals",
            title: "Data Lakehouse: Delta Lake, Iceberg, and Hudi",
            duration: "90 min",
            description: "Open table formats that bring ACID transactions and schema evolution to object storage.",
            content: [
              "The lakehouse combines cheap object storage (S3, GCS, ADLS) with ACID transactions, schema enforcement, and time-travel queries — previously only available in warehouses.",
              "Apache Iceberg (the 2026 standard): hidden partitioning, partition evolution, schema evolution, time-travel, and row-level deletes. Supported by Spark, Flink, Trino, DuckDB, and every major warehouse.",
              "Delta Lake (Databricks-native, now open): transaction log-based, strong Spark integration, OPTIMIZE (file compaction), Z-ordering for multi-dimensional clustering.",
              "Apache Hudi: write-optimized for CDC/streaming use cases with Copy-on-Write and Merge-on-Read table types. Strong for high-frequency upserts.",
              "Choosing a format in 2026: Iceberg wins on interoperability (works with any engine). Delta wins on Databricks-first stacks. Hudi wins on streaming/CDC write patterns.",
            ],
            tools: ["Apache Iceberg", "Delta Lake", "Apache Hudi", "Apache Spark"],
            concepts: ["ACID", "Time Travel", "Schema Evolution", "Table Format"],
          },
          {
            slug: "lakehouse-patterns",
            title: "Medallion Architecture & Lakehouse Patterns",
            duration: "75 min",
            description: "Bronze/Silver/Gold layers, data contracts between layers, and organizing a production lakehouse.",
            content: [
              "Medallion architecture: Bronze (raw, immutable landed data), Silver (cleaned, deduplicated, typed), Gold (business-level aggregations ready for BI and ML).",
              "Bronze layer design: land data exactly as received — JSON, CSV, Parquet, Avro. Preserve original format. Add metadata columns: _ingested_at, _source, _filename.",
              "Silver layer: apply data types, deduplicate (using row_number() over partitions), handle nulls, and standardize naming. This is where CDC MERGE operations happen.",
              "Gold layer: domain-specific tables owned by business units. Slow-changing dimensions, fact tables, feature tables for ML, and aggregated metrics.",
              "Data contracts between layers: using Iceberg schema enforcement, dbt contracts (constraints + data types), and Great Expectations suite on each layer boundary.",
            ],
            tools: ["Apache Iceberg", "dbt", "Spark", "Databricks"],
            concepts: ["Medallion Architecture", "Bronze/Silver/Gold", "Data Contracts"],
          },
        ],
      },
      {
        slug: "data-mesh-fabric",
        title: "Data Mesh & Data Fabric",
        lessons: [
          {
            slug: "data-mesh-principles",
            title: "Data Mesh: Domain Ownership at Scale",
            duration: "75 min",
            description: "The organizational and technical principles of data mesh and how to implement them in practice.",
            content: [
              "Data mesh is an organizational architecture, not a technology. Its four principles: domain ownership, data as a product, self-serve infrastructure, and federated computational governance.",
              "Domain ownership: business domains (e.g., Orders, Inventory, Marketing) own and publish their data products. The central team provides infrastructure, not data.",
              "Data as a product: each domain publishes datasets with SLAs, documentation, quality metrics, and a clear owner. Discoverability and trustworthiness are product requirements.",
              "Self-serve data platform: the central team builds tooling so domain teams can independently create, deploy, and monitor pipelines without central bottlenecks.",
              "Federated governance: global standards (naming, quality metrics, access control policies) enforced automatically via a platform control plane, not manual review.",
            ],
            tools: ["Atlan", "DataHub", "OpenMetadata", "dbt"],
            concepts: ["Domain Ownership", "Data Products", "Federated Governance"],
          },
          {
            slug: "data-fabric",
            title: "Data Fabric: Automated Integration",
            duration: "60 min",
            description: "Using AI and metadata to automate data discovery, integration, and governance across heterogeneous sources.",
            content: [
              "Data fabric is a design concept (not a single technology) that uses active metadata, AI/ML, and automated integration to connect heterogeneous data sources.",
              "Active metadata: metadata that is continuously updated and used to drive automation — recommending joins, detecting quality issues, suggesting owners, and mapping lineage.",
              "Semantic layer: a business-friendly abstraction over raw data models. Tools like Cube, LookML, and Atscale create a consistent vocabulary across tools.",
              "Data fabric vs data mesh: they are complementary. Use mesh for organizational ownership and governance; use fabric for technical integration and metadata automation.",
              "Implementation: most organizations in 2026 run all three layers — lakehouse as storage, fabric as integration/metadata layer, mesh as ownership/governance model.",
            ],
            tools: ["Informatica", "Atlan", "Alation", "Cube.dev"],
            concepts: ["Active Metadata", "Semantic Layer", "Data Fabric vs Mesh"],
          },
        ],
      },
    ],
  },
  {
    slug: "transformation",
    number: "04",
    emoji: "⚙️",
    title: "Data Transformation",
    description: "dbt, Apache Spark, data modeling patterns (Kimball, Data Vault), and building reliable transformation pipelines.",
    tags: ["dbt", "Spark", "PySpark", "Kimball", "Data Vault"],
    accent: "#f97316",
    color: "from-orange-500/20 to-orange-600/10",
    textColor: "text-orange-400",
    borderColor: "border-orange-500/30",
    modules: [
      {
        slug: "dbt",
        title: "dbt: Analytics Engineering",
        lessons: [
          {
            slug: "dbt-core",
            title: "dbt Core: Models, Tests, and Documentation",
            duration: "90 min",
            description: "Building a production dbt project from scratch — models, refs, sources, tests, and docs.",
            content: [
              "dbt (data build tool) transforms raw data in your warehouse using SELECT statements. It brings software engineering practices — version control, testing, documentation — to SQL.",
              "Model materialization: table (recompute all), view (lazy), incremental (append/upsert new rows), ephemeral (CTE inline). Choose based on size, freshness requirements, and cost.",
              "Incremental models: the most important pattern. Using is_incremental() macro to process only new/changed rows. Strategies: append, merge, delete+insert, insert_overwrite.",
              "Sources, seeds, and refs: sources define raw tables with freshness checks; seeds load CSV files; refs create a dependency graph that dbt uses to order execution.",
              "dbt tests: generic (not_null, unique, accepted_values, relationships) and singular (custom SQL). dbt contracts enforce column types and constraints as code.",
            ],
            tools: ["dbt Core", "dbt Cloud", "SQLFluff", "DuckDB"],
            concepts: ["Materialization", "Incremental Models", "DAG", "Testing"],
          },
          {
            slug: "dbt-advanced",
            title: "dbt Advanced: Macros, Packages, and CI/CD",
            duration: "75 min",
            description: "Jinja macros, cross-database compatibility, packages, and deploying dbt in CI/CD pipelines.",
            content: [
              "Jinja templating in dbt: macros for reusable SQL logic, run_query() for dynamic transformations, and cross-database adapters for warehouse portability.",
              "dbt packages: importing open-source packages like dbt_utils (surrogate keys, date spines, testing helpers) and dbt_expectations (column-level statistical tests).",
              "Exposures: documenting which dashboards and applications depend on which dbt models. Enables impact analysis when changing upstream models.",
              "dbt CI/CD: running dbt build on pull requests against a staging environment. Slim CI (--select state:modified+) runs only modified models and their dependents.",
              "dbt Cloud: managed jobs, environment variables, IDE, model governance, and the semantic layer. Understanding when dbt Cloud's features justify its cost vs self-hosted CI.",
            ],
            tools: ["dbt Cloud", "GitHub Actions", "dbt_utils", "dbt_expectations"],
            concepts: ["Macros", "Jinja", "Slim CI", "Packages", "Semantic Layer"],
          },
        ],
      },
      {
        slug: "apache-spark",
        title: "Apache Spark & PySpark",
        lessons: [
          {
            slug: "spark-fundamentals",
            title: "Spark Architecture & Core Operations",
            duration: "90 min",
            description: "RDDs, DataFrames, Catalyst optimizer, and Spark's execution model for large-scale data processing.",
            content: [
              "Spark architecture: Driver, Executors, and the Cluster Manager (YARN, Kubernetes, Databricks). Jobs → Stages → Tasks. Understanding the execution DAG.",
              "RDDs vs DataFrames vs Datasets: prefer DataFrames (Python/R) for their optimization via Catalyst. Avoid RDDs in 2026 — they bypass the optimizer.",
              "Catalyst optimizer: pushdown predicates, column pruning, join reordering, and code generation (Tungsten). Reading the physical plan with explain(mode='cost').",
              "Shuffles are the enemy: avoid groupBy, join, and distinct on large datasets unless necessary. Broadcast joins, bucket joins, and partition alignment eliminate shuffles.",
              "Spark on Kubernetes: submitting Spark jobs as Kubernetes pods with spark-on-k8s-operator. Dynamic resource allocation and autoscaling for elastic workloads.",
            ],
            tools: ["Apache Spark", "PySpark", "Databricks", "Kubernetes"],
            concepts: ["RDD", "DataFrame", "Catalyst", "Shuffle", "Partitioning"],
          },
          {
            slug: "spark-lakehouse",
            title: "Spark with Delta Lake & Iceberg",
            duration: "75 min",
            description: "Reading and writing open table formats, MERGE operations, and optimizing Spark for lakehouse patterns.",
            content: [
              "Reading and writing Delta/Iceberg tables with Spark. Understanding the table catalog (Hive Metastore, Unity Catalog, AWS Glue Catalog, Nessie).",
              "MERGE INTO (UPSERT): the foundation of CDC materialization in the lakehouse. Matching on surrogate key, updating changed rows, and inserting new ones atomically.",
              "Schema evolution with mergeSchema: adding columns to existing Iceberg/Delta tables without pipeline breakage. Understanding backward compatibility.",
              "Databricks Auto Loader: structured streaming ingestion from cloud storage with automatic schema inference and schema evolution. The managed alternative to manual file detection.",
              "File compaction (OPTIMIZE / REWRITE_DATA_FILES): solving the small files problem. Z-ordering/liquid clustering for multi-dimensional data skipping.",
            ],
            tools: ["Spark", "Delta Lake", "Iceberg", "Databricks Auto Loader"],
            concepts: ["MERGE", "UPSERT", "Auto Loader", "File Compaction", "Z-Ordering"],
          },
        ],
      },
      {
        slug: "data-modeling",
        title: "Data Modeling",
        lessons: [
          {
            slug: "dimensional-modeling",
            title: "Dimensional Modeling: Kimball & Inmon",
            duration: "75 min",
            description: "Star schemas, snowflake schemas, fact and dimension tables, and when to use dimensional modeling.",
            content: [
              "Kimball dimensional modeling: fact tables (measurements, events, transactions) and dimension tables (descriptive attributes). The star schema for readable, performant analytics.",
              "Fact table types: transaction facts (one row per event), periodic snapshot (one row per period), accumulating snapshot (one row per lifecycle). Match the grain to the question.",
              "Dimension table design: surrogate keys (integer or hash), natural keys, conformed dimensions across fact tables. Handling slowly changing dimensions (SCD Type 1, 2, 3).",
              "Inmon approach: normalized 3NF enterprise data warehouse as the single source of truth, with data marts derived from it. Better for consistency; worse for query performance.",
              "When dimensional modeling is wrong: for operational analytics on fresh data, Data Vault 2.0 or wide denormalized tables (OneHousehold model) perform better.",
            ],
            tools: ["dbt", "BigQuery", "Snowflake", "Looker"],
            concepts: ["Star Schema", "Facts", "Dimensions", "SCD", "Kimball vs Inmon"],
          },
          {
            slug: "data-vault",
            title: "Data Vault 2.0: Scalable Historical Modeling",
            duration: "60 min",
            description: "Hubs, links, and satellites — the Data Vault pattern for auditable, historical, and adaptable warehouses.",
            content: [
              "Data Vault 2.0 is a modeling methodology designed for auditability, historical tracking, and adaptability to source system changes — common in enterprise and regulated industries.",
              "Three entity types: Hubs (business keys), Links (relationships between hubs), Satellites (descriptive attributes with full history). Every row has a load_date and record_source.",
              "Hash keys: computed from business keys using SHA-1 or MD5, enabling parallel loading without sequences. Every Hub, Link, and Satellite references these.",
              "AutomateDV (formerly dbtvault): a dbt package that generates Data Vault SQL from configuration. Enables dbt-based Data Vault with minimal custom SQL.",
              "Data Vault vs Dimensional: DV for audit requirements, regulatory compliance, and frequently changing sources. Kimball for consumer-facing analytics where simplicity matters.",
            ],
            tools: ["AutomateDV", "dbt", "Snowflake"],
            concepts: ["Hubs", "Links", "Satellites", "Hash Keys", "Auditability"],
          },
        ],
      },
    ],
  },
  {
    slug: "orchestration",
    number: "05",
    emoji: "🎛️",
    title: "Orchestration & Pipelines",
    description: "Apache Airflow, Dagster, Prefect, pipeline design patterns, and data contracts.",
    tags: ["Airflow", "Dagster", "Prefect", "DAG", "Data Contracts"],
    accent: "#06b6d4",
    color: "from-cyan-500/20 to-cyan-600/10",
    textColor: "text-cyan-400",
    borderColor: "border-cyan-500/30",
    modules: [
      {
        slug: "apache-airflow",
        title: "Apache Airflow",
        lessons: [
          {
            slug: "airflow-fundamentals",
            title: "Airflow Architecture & Core Concepts",
            duration: "90 min",
            description: "DAGs, operators, sensors, hooks, and the Airflow execution model.",
            content: [
              "Airflow architecture: Scheduler (reads DAG files, creates task instances), Executor (runs tasks), Workers (Celery/Kubernetes), Webserver (UI), Metadata DB (PostgreSQL).",
              "DAG design: directed acyclic graphs of tasks. Use TaskFlow API (Python decorators) over classic operators for cleaner, testable DAG code.",
              "Operators vs sensors: operators execute actions (BashOperator, PythonOperator, SparkSubmitOperator); sensors wait for conditions (S3KeySensor, HttpSensor, ExternalTaskSensor).",
              "XComs: passing small amounts of data between tasks. Never use XComs for large datasets — write to storage and pass the path. TaskFlow handles XComs automatically.",
              "Dynamic task mapping: map() to generate tasks dynamically from a list at runtime. The key to writing DRY, data-driven DAGs.",
            ],
            tools: ["Apache Airflow", "Astronomer", "MWAA", "Cloud Composer"],
            concepts: ["DAG", "Operators", "Sensors", "XComs", "Task Mapping"],
          },
          {
            slug: "airflow-production",
            title: "Airflow in Production: Best Practices",
            duration: "75 min",
            description: "Testing DAGs, observability, alerting, and deploying Airflow at scale.",
            content: [
              "DAG testing: unit testing DAG structure (import time, cycle detection), task-level tests with mocked hooks, and end-to-end tests in a local Airflow environment.",
              "Airflow on Kubernetes: KubernetesExecutor runs each task in an isolated pod. CeleryExecutor for persistent workers. Choosing based on task isolation vs startup overhead.",
              "Connection and variable management: using Airflow Connections for credentials, Variables for configuration. Integrate with AWS Secrets Manager or HashiCorp Vault for production.",
              "Alerting: on_failure_callback, SLAs, and sending alerts to Slack, PagerDuty, or email. Creating actionable alerts with task context and log links.",
              "DAG versioning: handling DAG code changes for in-flight runs. Pausing DAGs before major changes, using catchup=False for time-sensitive DAGs.",
            ],
            tools: ["Airflow", "KubernetesExecutor", "AWS Secrets Manager", "Prometheus"],
            concepts: ["Testing", "Executors", "Secrets", "SLAs", "Alerting"],
          },
        ],
      },
      {
        slug: "modern-orchestrators",
        title: "Modern Orchestrators",
        lessons: [
          {
            slug: "dagster",
            title: "Dagster: Asset-Centric Orchestration",
            duration: "75 min",
            description: "Software-defined assets, Dagster's asset graph, and why asset-centric orchestration changes how you design pipelines.",
            content: [
              "Dagster's key insight: model your pipelines as assets (data outputs) rather than tasks (operations). The orchestrator then derives the execution order from the asset dependency graph.",
              "Software-defined assets (SDAs): Python functions decorated with @asset that define both the computation and the asset it produces. Automatic lineage, freshness policies, and materialization tracking.",
              "Sensors and schedules: sensors trigger materializations based on external events (new S3 file, new Airbyte sync); schedules trigger on time. Combine both for complex trigger logic.",
              "Resources: dependency-injected clients (database connections, API clients) that are testable and swappable between environments. No global singletons.",
              "Dagster vs Airflow: Airflow models pipelines as task graphs; Dagster models them as asset graphs. Dagster's asset awareness enables better lineage, testing, and freshness management.",
            ],
            tools: ["Dagster", "Dagster Cloud", "dbt", "Airbyte"],
            concepts: ["Software-Defined Assets", "Asset Graph", "Resources", "Sensors"],
          },
          {
            slug: "prefect",
            title: "Prefect 3: Flows, Tasks, and Deployments",
            duration: "60 min",
            description: "Prefect's flow-centric model, deployments, and the Prefect Cloud managed platform.",
            content: [
              "Prefect 3 flows: Python functions decorated with @flow. Tasks decorated with @task. Automatic retry, caching, and state tracking with minimal boilerplate.",
              "Prefect deployments: packaging a flow for remote execution with work pools (infrastructure definitions: Kubernetes, ECS, Cloud Run, local processes).",
              "Concurrency and parallelism: submit() for concurrent task execution, .map() for parallel mapping. Prefect manages task submission and result collection.",
              "Prefect Cloud: managed orchestration with a free tier. Automations (event-driven triggers), dashboards, and collaboration features.",
              "When to choose Prefect: Python-centric teams, rapid iteration, lower operational overhead than Airflow. When Airflow wins: mature ecosystem, enterprise support, complex dependency management.",
            ],
            tools: ["Prefect", "Prefect Cloud", "Docker", "Kubernetes"],
            concepts: ["Flows", "Tasks", "Deployments", "Work Pools", "Automations"],
          },
        ],
      },
      {
        slug: "data-contracts",
        title: "Data Contracts",
        lessons: [
          {
            slug: "data-contracts-design",
            title: "Data Contracts: Formalizing Producer-Consumer Agreements",
            duration: "60 min",
            description: "What data contracts are, how to write them, and how to enforce them in CI/CD.",
            content: [
              "A data contract is a formal agreement between a data producer and consumer defining schema, semantics, quality expectations, SLAs, and ownership.",
              "Contract elements: schema (column names, types, nullability), semantics (what values mean, valid ranges), freshness (max acceptable lag), quality thresholds, and versioning policy.",
              "YAML-based contracts with Open Data Contract Standard (ODCS) or Soda's data contracts format. Storing contracts as code in Git alongside dbt models.",
              "Contract enforcement in CI: dbt contracts validate schema at build time; Soda CL checks validate quality; schema registry validates Avro/Protobuf schemas for event streams.",
              "Breaking vs non-breaking changes: adding a nullable column is non-breaking; removing a column, changing a type, or renaming is breaking. Semantic versioning for contract updates.",
            ],
            tools: ["dbt Contracts", "Soda", "Confluent Schema Registry", "Atlan"],
            concepts: ["Schema", "Semantics", "SLAs", "Breaking Changes", "ODCS"],
          },
        ],
      },
    ],
  },
  {
    slug: "streaming-real-time",
    number: "06",
    emoji: "⚡",
    title: "Streaming & Real-Time",
    description: "Apache Kafka, stream processing with Flink, event-driven architectures, and real-time analytics.",
    tags: ["Kafka", "Flink", "Spark Streaming", "ClickHouse", "Event Streams"],
    accent: "#eab308",
    color: "from-yellow-500/20 to-yellow-600/10",
    textColor: "text-yellow-400",
    borderColor: "border-yellow-500/30",
    modules: [
      {
        slug: "apache-kafka",
        title: "Apache Kafka",
        lessons: [
          {
            slug: "kafka-architecture",
            title: "Kafka Architecture & Core Concepts",
            duration: "90 min",
            description: "Topics, partitions, consumer groups, offsets, and the Kafka distributed log.",
            content: [
              "Kafka is a distributed, partitioned, replicated commit log. Producers write events to topics; consumers read from topic partitions at their own pace.",
              "Topics and partitions: topics are categories; partitions are the unit of parallelism. Events in a partition are ordered; across partitions they are not. Partition key determines assignment.",
              "Consumer groups: multiple consumers sharing a group read different partitions. Each partition is assigned to one consumer in a group, enabling horizontal scaling.",
              "Offsets and durability: Kafka retains messages for a configured period (not just until consumed). Consumers commit offsets to track position. Rewind to replay historical data.",
              "Kafka Connect: a framework for scalable, reliable data integration. Source connectors (databases, APIs) and sink connectors (warehouses, search engines) without writing custom code.",
            ],
            tools: ["Apache Kafka", "Confluent Platform", "Redpanda", "MSK"],
            concepts: ["Topics", "Partitions", "Consumer Groups", "Offsets", "Connect"],
          },
          {
            slug: "kafka-production",
            title: "Kafka Schema Registry & Production Patterns",
            duration: "75 min",
            description: "Avro/Protobuf with Schema Registry, Kafka Streams, and operating Kafka reliably.",
            content: [
              "Schema Registry: a central repository for event schemas (Avro, Protobuf, JSON Schema). Producers register schemas; consumers deserialize using the registered schema.",
              "Schema evolution rules: BACKWARD compatibility allows new consumers to read old messages; FORWARD allows old consumers to read new messages. FULL is both.",
              "Kafka Streams: a Java/Kotlin library for stateful stream processing embedded in your application. No separate cluster — processing happens in your service.",
              "Exactly-once semantics (EOS): idempotent producers + transactional APIs to ensure each message is processed exactly once, even with retries. Trade-off: latency and throughput.",
              "Kafka operations: partition rebalancing, consumer lag monitoring (kafka-consumer-groups.sh), retention policies, compacted topics for changelog data.",
            ],
            tools: ["Confluent Schema Registry", "Kafka Streams", "ksqlDB", "Prometheus"],
            concepts: ["Avro", "Protobuf", "Schema Evolution", "EOS", "Consumer Lag"],
          },
        ],
      },
      {
        slug: "stream-processing",
        title: "Stream Processing",
        lessons: [
          {
            slug: "apache-flink",
            title: "Apache Flink: Stateful Stream Processing",
            duration: "90 min",
            description: "Flink's datastream API, windowing, state management, and integrating with Kafka and Iceberg.",
            content: [
              "Flink processes unbounded streams with exactly-once state guarantees. It's the standard for production stateful streaming in 2026, powering CDC materialization and real-time ML feature pipelines.",
              "DataStream API: map, filter, flatMap, keyBy, and process functions. Flink Table API / SQL for declarative stream processing with familiar SQL syntax.",
              "Windowing: tumbling windows (fixed, non-overlapping), sliding windows (overlapping), session windows (activity-based), and global windows. Event time vs processing time.",
              "State backends: HashMapStateBackend (in-memory, fast, limited size), RocksDBStateBackend (disk-backed, handles large state). Checkpointing and savepoints for fault tolerance.",
              "Flink CDC → Iceberg: reading CDC events from Kafka (Debezium format), maintaining a stateful MERGE in Flink, and writing the materialized table to an Iceberg sink.",
            ],
            tools: ["Apache Flink", "Flink CDC", "Apache Iceberg", "RisingWave"],
            concepts: ["Windowing", "State", "Checkpoints", "Event Time", "CDC"],
          },
          {
            slug: "real-time-analytics",
            title: "Real-Time Analytics: ClickHouse & Apache Pinot",
            duration: "60 min",
            description: "Sub-second analytics on streaming data with ClickHouse and Apache Pinot.",
            content: [
              "ClickHouse: a columnar OLAP database with extraordinary query speed (billions of rows/second). Native Kafka ingestion, materialized views for pre-aggregation, and MergeTree engine.",
              "ClickHouse MergeTree engine: data is continuously sorted, merged, and compressed in the background. ReplicatedMergeTree for HA. SummingMergeTree for pre-aggregation.",
              "Apache Pinot: designed for user-facing analytics (dashboards served to end users at scale). Star-Tree indexes for fast aggregations on high-cardinality dimensions.",
              "When to use each: ClickHouse for internal analytics and operational dashboards; Pinot for user-facing products where thousands of users query simultaneously.",
              "The real-time stack: Kafka (ingestion) → Flink (processing) → ClickHouse (serving). Each component is independently scalable and failure-isolated.",
            ],
            tools: ["ClickHouse", "Apache Pinot", "Apache Kafka", "Grafana"],
            concepts: ["Columnar OLAP", "MergeTree", "Star-Tree", "User-Facing Analytics"],
          },
        ],
      },
    ],
  },
  {
    slug: "data-quality-observability",
    number: "07",
    emoji: "🔍",
    title: "Data Quality & Observability",
    description: "Data quality frameworks, testing, observability platforms, lineage, and making data trustworthy.",
    tags: ["Great Expectations", "Soda", "Monte Carlo", "dbt Tests", "Lineage"],
    accent: "#f43f5e",
    color: "from-rose-500/20 to-rose-600/10",
    textColor: "text-rose-400",
    borderColor: "border-rose-500/30",
    modules: [
      {
        slug: "data-quality-fundamentals",
        title: "Data Quality Fundamentals",
        lessons: [
          {
            slug: "data-quality-dimensions",
            title: "Data Quality Dimensions & Strategy",
            duration: "60 min",
            description: "The six dimensions of data quality, how to measure them, and building a DQ strategy.",
            content: [
              "Six dimensions of data quality: Completeness (no missing values), Accuracy (correct values), Consistency (no contradictions), Timeliness (fresh enough), Validity (correct format/range), Uniqueness (no duplicates).",
              "Data quality is not binary. Define quality thresholds: what percentage of NULLs is acceptable? What revenue impact does a 1% duplicate rate have?",
              "Shift-left DQ: catching quality issues at ingestion (source system checks) rather than after transformation. Instrumentation at every layer of the medallion architecture.",
              "Data quality scorecards: tracking DQ metrics over time per domain/dataset. Making quality visible to data consumers and producers alike.",
              "In 2026, bad data doesn't just break dashboards — it corrupts ML model outputs. A schema drift that once broke a report now breaks thousands of real-time predictions per second.",
            ],
            tools: ["Monte Carlo", "Atlan", "dbt", "Great Expectations"],
            concepts: ["DQ Dimensions", "Thresholds", "Shift-Left", "Scorecards"],
          },
          {
            slug: "testing-frameworks",
            title: "Great Expectations, Soda, and dbt Testing",
            duration: "75 min",
            description: "Writing data quality tests with the leading open-source frameworks and integrating them into pipelines.",
            content: [
              "Great Expectations (GX): define Expectations (assertions about data) and organize them into Expectation Suites. Validate DataFrames, SQL tables, and files. Generates human-readable documentation.",
              "GX Data Docs: auto-generated HTML documentation showing validation results, expectation coverage, and historical pass/fail rates. Makes DQ visible to the whole organization.",
              "Soda Core + Soda CL: YAML-based DQ checks (checks for row_count, duplicate_count, missing_percent, freshness, schema) that integrate with Airflow, Dagster, and CI/CD.",
              "dbt tests: generic tests (not_null, unique, accepted_values) and singular tests (custom SQL). dbt-expectations package adds statistical tests (mean, stddev, distribution checks).",
              "Choosing a framework: GX for Python-heavy teams needing detailed documentation; Soda CL for declarative YAML-based checks; dbt tests for warehouse-centric transformation pipelines.",
            ],
            tools: ["Great Expectations", "Soda Core", "dbt-expectations", "pytest"],
            concepts: ["Expectations", "Suites", "Soda CL", "dbt Generic Tests"],
          },
        ],
      },
      {
        slug: "data-observability",
        title: "Data Observability",
        lessons: [
          {
            slug: "observability-platforms",
            title: "Data Observability: Monte Carlo, Bigeye & OpenMetadata",
            duration: "75 min",
            description: "Automated anomaly detection, freshness monitoring, lineage tracking, and incident management.",
            content: [
              "Data observability extends monitoring from infrastructure to data assets. The five pillars: Freshness, Volume, Distribution, Schema, and Lineage.",
              "Monte Carlo: automated anomaly detection using ML to learn normal patterns and alert on deviations. No manual threshold setting — it learns your data's behavior.",
              "Freshness monitoring: detecting when a table hasn't been updated on schedule. Critical for SLA management and proactive consumer communication.",
              "Volume anomaly detection: catching sudden drops (pipeline failure) or spikes (double-processing, upstream bug) in table row counts automatically.",
              "Open-source alternatives: OpenMetadata and DataHub combine catalog, lineage, and quality metrics. Elementary (dbt-based) adds observability on top of your existing dbt project.",
            ],
            tools: ["Monte Carlo", "OpenMetadata", "DataHub", "Elementary"],
            concepts: ["Freshness", "Volume Anomaly", "Distribution Drift", "Lineage"],
          },
          {
            slug: "data-lineage",
            title: "Data Lineage: Column-Level Tracking",
            duration: "60 min",
            description: "End-to-end lineage from source to dashboard, impact analysis, and root cause investigation.",
            content: [
              "Data lineage tracks how data flows: from source system → ingestion → raw tables → transformed models → BI dashboards. Essential for impact analysis and root cause investigation.",
              "Column-level lineage: knowing not just which tables depend on which, but which column in table A feeds which column in table B. Enables precise impact analysis.",
              "dbt lineage: automatically captured from ref() and source() macros. The dbt DAG is column-level lineage for your transformation layer.",
              "End-to-end lineage: connecting dbt's transformation lineage with ingestion lineage (Airbyte/dlt) and BI lineage (Tableau, Metabase). Tools like OpenMetadata and DataHub stitch these together.",
              "Using lineage for incident response: when a dashboard breaks, trace backwards through lineage to find the broken source table in minutes rather than hours.",
            ],
            tools: ["OpenMetadata", "DataHub", "dbt", "Monte Carlo"],
            concepts: ["Column Lineage", "Impact Analysis", "Root Cause", "End-to-End"],
          },
        ],
      },
    ],
  },
  {
    slug: "cloud-platforms",
    number: "08",
    emoji: "☁️",
    title: "Cloud & Modern Stack",
    description: "AWS, GCP, and Azure data stacks — managed services, cost optimization, and Databricks.",
    tags: ["AWS", "GCP", "Azure", "Databricks", "Terraform"],
    accent: "#0ea5e9",
    color: "from-sky-500/20 to-sky-600/10",
    textColor: "text-sky-400",
    borderColor: "border-sky-500/30",
    modules: [
      {
        slug: "aws-data-stack",
        title: "AWS Data Stack",
        lessons: [
          {
            slug: "aws-services",
            title: "AWS Data Engineering Services",
            duration: "90 min",
            description: "S3, Glue, EMR, Redshift, Athena, Kinesis, and MSK — building data pipelines on AWS.",
            content: [
              "S3: the foundation of every AWS data architecture. Understand prefixes as pseudo-directories, S3 Select for pushdown, Intelligent-Tiering for cost optimization, and lifecycle policies.",
              "AWS Glue: managed ETL service with PySpark under the hood. Glue Data Catalog as the central metastore. Glue Crawlers for automatic schema discovery. Glue Studio for visual pipelines.",
              "Amazon Redshift: MPP warehouse. Redshift Serverless eliminates cluster management. Spectrum queries S3 data directly from Redshift. RA3 nodes with managed storage separation.",
              "Amazon Athena: serverless SQL on S3 using Presto/Trino under the hood. Pay per TB scanned. Integrate with Iceberg for ACID queries on S3. Federated Query for cross-source joins.",
              "Amazon Kinesis: Kinesis Data Streams (real-time, low-latency) and Kinesis Data Firehose (managed delivery to S3/Redshift/Elasticsearch). MSK (Managed Kafka) for Kafka workloads.",
            ],
            tools: ["S3", "Glue", "Redshift", "Athena", "MSK", "Kinesis"],
            concepts: ["S3 Lifecycle", "Glue Catalog", "Serverless SQL", "Streaming"],
          },
        ],
      },
      {
        slug: "gcp-data-stack",
        title: "GCP Data Stack",
        lessons: [
          {
            slug: "gcp-services",
            title: "GCP Data Engineering Services",
            duration: "75 min",
            description: "BigQuery, Dataflow, Pub/Sub, Cloud Composer, and Vertex AI for data and ML pipelines.",
            content: [
              "BigQuery: serverless columnar warehouse with native ML (BigQuery ML), geospatial functions, and direct Iceberg table support. Omni for multi-cloud queries.",
              "Cloud Storage (GCS): equivalent to S3. Understand storage classes (Standard, Nearline, Coldline, Archive) and lifecycle management for cost optimization.",
              "Dataflow: managed Apache Beam service for unified batch and streaming pipelines. Templates for common patterns (Pub/Sub to BigQuery, GCS to BigQuery).",
              "Pub/Sub: Google's managed message queue — similar to Kafka but fully serverless. Pub/Sub Lite for ordered, partition-aware messaging at lower cost.",
              "Cloud Composer (managed Airflow): Google's Airflow offering. Tightly integrated with GCS, BigQuery, Dataflow, and Vertex AI.",
            ],
            tools: ["BigQuery", "Dataflow", "Pub/Sub", "Cloud Composer", "GCS"],
            concepts: ["Serverless", "Apache Beam", "Storage Classes", "BQML"],
          },
        ],
      },
      {
        slug: "databricks",
        title: "Databricks Platform",
        lessons: [
          {
            slug: "databricks-platform",
            title: "Databricks: Unified Data + AI Platform",
            duration: "90 min",
            description: "Unity Catalog, Delta Live Tables, Databricks Workflows, and the Lakehouse Platform.",
            content: [
              "Databricks unifies data engineering, analytics, and ML on a single lakehouse platform. Multi-cloud (AWS, Azure, GCP). Delta Lake is the default storage format.",
              "Unity Catalog: governance layer for Databricks. Three-level namespace (catalog.schema.table), column-level access control, lineage tracking, and data sharing across workspaces.",
              "Delta Live Tables (DLT): declarative ETL framework. Define Bronze, Silver, Gold tables as SQL or Python. DLT manages dependencies, retries, and observability automatically.",
              "Databricks Workflows: managed job orchestration native to Databricks. Multi-task jobs with Spark, SQL, dbt, and Python tasks. Cost-effective alternative to Airflow for Databricks-centric stacks.",
              "Databricks for AI: Feature Store for ML features, Model Registry, MLflow integration, and Mosaic AI for LLM fine-tuning and serving. The unified platform for data + AI in 2026.",
            ],
            tools: ["Databricks", "Unity Catalog", "Delta Live Tables", "MLflow"],
            concepts: ["Unity Catalog", "DLT", "Photon", "Feature Store", "Governance"],
          },
        ],
      },
    ],
  },
  {
    slug: "dataops-platform",
    number: "09",
    emoji: "🚀",
    title: "DataOps & Platform Engineering",
    description: "CI/CD for data, infrastructure as code, containers, and building self-serve data platforms.",
    tags: ["CI/CD", "Terraform", "Docker", "Kubernetes", "IaC"],
    accent: "#6366f1",
    color: "from-indigo-500/20 to-indigo-600/10",
    textColor: "text-indigo-400",
    borderColor: "border-indigo-500/30",
    modules: [
      {
        slug: "cicd-data",
        title: "CI/CD for Data Pipelines",
        lessons: [
          {
            slug: "cicd-pipelines",
            title: "CI/CD for dbt, Spark, and Airflow",
            duration: "75 min",
            description: "Automated testing, deployment pipelines, and environment promotion for data workflows.",
            content: [
              "CI/CD for data differs from application CI/CD because the 'artifact' is often data in a table, not a binary. Pipelines test both code correctness and data correctness.",
              "dbt CI: on pull request, spin up a temporary schema (PR-{number}), run dbt build --select state:modified+, validate tests pass, tear down. Slim CI runs only changed models.",
              "Airflow CI/CD: DAG syntax validation (python -m py_compile), import testing, and deploying to staging Airflow before production via Git sync or container build.",
              "GitHub Actions for data: multi-stage workflows (lint → test → deploy) with environment secrets, matrix builds for multi-cloud testing, and artifact caching for faster builds.",
              "Environment promotion: Dev → Staging → Production with environment-specific connection strings, schema prefixes, and feature flags. Never run untested code in production.",
            ],
            tools: ["GitHub Actions", "dbt Cloud CI", "pytest", "pre-commit"],
            concepts: ["Slim CI", "Environment Promotion", "DAG Testing", "Artifacts"],
          },
        ],
      },
      {
        slug: "infrastructure-as-code",
        title: "Infrastructure as Code",
        lessons: [
          {
            slug: "terraform-data",
            title: "Terraform for Data Infrastructure",
            duration: "75 min",
            description: "Provisioning cloud data infrastructure with Terraform — warehouses, storage, IAM, and networking.",
            content: [
              "Terraform manages data infrastructure declaratively: S3 buckets, Redshift clusters, IAM roles, VPCs, and Kafka clusters defined as code and version-controlled.",
              "Terraform for Snowflake, BigQuery, and Databricks: official providers manage warehouses, databases, schemas, roles, and users. Snowflake + Terraform enables infrastructure-as-code governance.",
              "State management: Terraform state files track resource status. Remote state in S3 + DynamoDB (locking) for team environments. Never commit state files to Git.",
              "Terragrunt: a thin wrapper over Terraform that enables DRY configurations across environments. Keep Staging/Production configurations consistent with minimal repetition.",
              "dbt + Terraform synergy: Terraform provisions the warehouse infrastructure; dbt provisions the data structures (schemas, tables, views) within it. Both checked into Git.",
            ],
            tools: ["Terraform", "Terragrunt", "AWS Provider", "Snowflake Provider"],
            concepts: ["Declarative IaC", "State Management", "Providers", "Modules"],
          },
          {
            slug: "containers-kubernetes-de",
            title: "Docker & Kubernetes for Data Engineers",
            duration: "60 min",
            description: "Containerizing data pipelines, running Spark on Kubernetes, and orchestrating data workloads.",
            content: [
              "Docker for data engineering: containerizing Python pipelines, Airflow, Spark, and dbt to ensure reproducible environments across dev/staging/production.",
              "Multi-stage Dockerfiles: build stage installs dependencies; runtime stage runs the pipeline. Reduces image size and attack surface.",
              "Kubernetes for data: running Spark jobs with spark-on-k8s-operator, Airflow with KubernetesExecutor, and dbt with Kubernetes Jobs. Elastic, isolated workloads.",
              "Helm charts: packaging Kubernetes manifests for Airflow, Spark, Kafka, and other data tools. Helm enables templated, versioned infrastructure deployments.",
              "Resource requests and limits: preventing pipeline pods from starving other workloads. Understanding CPU/memory profiling for Spark executor sizing.",
            ],
            tools: ["Docker", "Kubernetes", "Helm", "spark-on-k8s-operator"],
            concepts: ["Containers", "Pods", "Helm", "Resource Management"],
          },
        ],
      },
    ],
  },
  {
    slug: "ethics-governance-privacy",
    number: "10",
    emoji: "⚖️",
    title: "Ethics, Governance & Privacy",
    description: "Data governance frameworks, GDPR/LGPD, responsible data engineering, bias, fairness, and data security.",
    tags: ["GDPR", "LGPD", "Data Governance", "Privacy", "Fairness", "Ethics"],
    accent: "#14b8a6",
    color: "from-teal-500/20 to-teal-600/10",
    textColor: "text-teal-400",
    borderColor: "border-teal-500/30",
    modules: [
      {
        slug: "data-governance",
        title: "Data Governance",
        lessons: [
          {
            slug: "governance-frameworks",
            title: "Data Governance Frameworks & Implementation",
            duration: "75 min",
            description: "DAMA-DMBOK, governance operating models, data catalog adoption, and building a governance practice.",
            content: [
              "Data governance is the set of processes, policies, and standards that ensure data is managed as a strategic asset — with defined ownership, quality, security, and accessibility.",
              "DAMA-DMBOK framework: eleven knowledge areas including Data Quality, Data Architecture, Data Security, Metadata Management, and Master Data Management. The industry standard reference.",
              "Governance operating models: centralized (single data team owns all governance), federated (domain teams own data, central team sets standards), and hybrid (mesh-aligned).",
              "Data catalog adoption: tools like Atlan, Alation, Collibra, and DataHub are only valuable if business users adopt them. Governance is a change management challenge as much as a technical one.",
              "In 2026, governance has shifted from a static compliance manual to a dynamic control plane embedded in CI/CD — policies enforced at deploy time, not in quarterly audits.",
            ],
            tools: ["Atlan", "Collibra", "DataHub", "OpenMetadata"],
            concepts: ["DAMA-DMBOK", "Ownership", "Catalog", "Federated Governance"],
          },
          {
            slug: "master-data-management",
            title: "Master Data Management & Data Catalog",
            duration: "60 min",
            description: "MDM concepts, golden records, entity resolution, and building a searchable data catalog.",
            content: [
              "Master Data Management (MDM) creates a single trusted record (golden record) for critical entities — customers, products, suppliers — by merging duplicates across source systems.",
              "Entity resolution: matching records that refer to the same real-world entity without a shared key. Probabilistic matching using name similarity, address normalization, and ML-based deduplication.",
              "Data catalog: a searchable inventory of all data assets with metadata, owners, quality scores, and lineage. The foundation of data discoverability and self-service analytics.",
              "Business glossary: standardized definitions of business terms (what is 'active customer'? what is 'revenue'?). Linked to physical tables and columns in the catalog.",
              "Stewardship workflows: assigning data stewards to business domains, tracking data issue resolution, and measuring governance adoption through catalog usage metrics.",
            ],
            tools: ["Atlan", "Informatica MDM", "Dedupe.io", "OpenMetadata"],
            concepts: ["Golden Record", "Entity Resolution", "Business Glossary", "Stewardship"],
          },
        ],
      },
      {
        slug: "privacy-compliance",
        title: "Privacy & Regulatory Compliance",
        lessons: [
          {
            slug: "gdpr-lgpd",
            title: "GDPR, LGPD & Global Privacy Laws",
            duration: "75 min",
            description: "What every data engineer must know about GDPR (EU), LGPD (Brazil), CCPA (California), and the EU AI Act.",
            content: [
              "GDPR (General Data Protection Regulation): applies to any organization processing EU residents' personal data. Key principles: lawfulness, purpose limitation, data minimization, accuracy, storage limitation, integrity, and accountability.",
              "LGPD (Lei Geral de Proteção de Dados): Brazil's GDPR-equivalent. Applies to any processing of Brazilian residents' data. Supervised by ANPD. Data engineers must understand lawful bases for processing.",
              "Data subject rights engineers must implement: right to access (export personal data), right to erasure ('right to be forgotten'), right to rectification (correct inaccurate data), and right to portability.",
              "Technical implementation: pseudonymization (replace identifiers with tokens), anonymization (irreversibly remove identifiers), data retention policies in pipelines, and audit logs for access.",
              "EU AI Act (fully applicable August 2026): risk-based obligations for AI systems. High-risk AI (hiring, credit, healthcare) requires data governance, documentation, and human oversight. Data engineers must ensure training data quality and documentation.",
            ],
            tools: ["Presidio (Microsoft)", "Aircloak", "ARX", "OpenDP"],
            concepts: ["GDPR", "LGPD", "EU AI Act", "Pseudonymization", "Data Rights"],
          },
          {
            slug: "privacy-engineering",
            title: "Privacy Engineering in Data Pipelines",
            duration: "60 min",
            description: "PII detection, tokenization, differential privacy, and building privacy by design into pipelines.",
            content: [
              "Privacy by design: integrating privacy protections into pipeline architecture from the start, not as an afterthought. Classify data at ingestion; apply controls at the source.",
              "PII detection and classification: using tools like Microsoft Presidio (open source) or cloud DLP services to automatically detect names, emails, SSNs, credit cards, and phone numbers in text.",
              "Tokenization vs encryption: tokenization replaces a sensitive value with a non-sensitive token stored in a separate vault. Encryption transforms the value but is reversible with a key.",
              "Differential privacy: adding calibrated statistical noise to aggregate query results so individual records cannot be inferred. Apple and Google use it for usage statistics.",
              "Data masking in pipelines: dynamic masking (show masked values to unauthorized users), static masking (irreversible transformation in non-production environments), and format-preserving encryption.",
            ],
            tools: ["Presidio", "AWS Macie", "BigQuery DLP", "OpenDP"],
            concepts: ["PII", "Tokenization", "Differential Privacy", "Masking"],
          },
        ],
      },
      {
        slug: "responsible-de",
        title: "Responsible Data Engineering",
        lessons: [
          {
            slug: "bias-fairness",
            title: "Bias in Data & Fairness Engineering",
            duration: "60 min",
            description: "How biases enter data pipelines, their downstream impact on AI/ML, and technical approaches to fairness.",
            content: [
              "Data engineers are the first line of defense against bias in AI systems. The data you collect, clean, and model determines what the ML model can and cannot learn.",
              "Types of data bias: historical bias (past data reflects historical inequalities), representation bias (some groups underrepresented), measurement bias (proxies that correlate with protected attributes).",
              "Proxy discrimination: a pipeline that excludes ZIP codes as input can still discriminate by race if ZIP code correlates with race in training data. Eliminating direct features doesn't remove bias.",
              "Fairness metrics: demographic parity (equal positive rates across groups), equalized odds (equal true/false positive rates), and individual fairness (similar individuals treated similarly). No single metric captures all fairness concerns.",
              "Practical steps for data engineers: document protected attributes in the data catalog, audit training data distributions before model training, and maintain fairness monitoring in production pipelines.",
            ],
            tools: ["Fairlearn", "IBM AI Fairness 360", "Aequitas", "What-If Tool"],
            concepts: ["Historical Bias", "Representation Bias", "Proxy Discrimination", "Fairness Metrics"],
          },
          {
            slug: "responsible-practices",
            title: "Responsible Practices & Data Ethics",
            duration: "60 min",
            description: "Ethical frameworks for data decisions, accountability structures, and building trustworthy data products.",
            content: [
              "Data ethics is using data in a responsible, fair, and transparent way — ensuring privacy, reducing bias, maintaining accountability, and protecting people from harm.",
              "The data engineer's ethical responsibilities: data minimization (collect only what's needed), purpose limitation (use data only for stated purposes), and informed consent (users understand what's collected).",
              "Accountability structures: Data Protection Officers (DPOs), ethics review boards for high-risk AI systems, and documented decision trails for algorithmic decisions affecting people.",
              "Transparency and explainability: can you explain why a pipeline produced a certain output? Data lineage, model cards, and data sheets for datasets make pipelines auditable.",
              "Sustainable data engineering: environmental impact of large-scale data processing. Carbon-aware computing — scheduling heavy workloads when the electricity grid is running on renewables.",
            ],
            tools: ["Model Cards", "Dataset Nutrition Labels", "Green Software Foundation"],
            concepts: ["Data Minimization", "Purpose Limitation", "Accountability", "Transparency"],
          },
          {
            slug: "data-security",
            title: "Data Security & Access Control",
            duration: "60 min",
            description: "Role-based access control, column-level security, encryption, and zero-trust data architecture.",
            content: [
              "Role-based access control (RBAC): defining roles (analyst, engineer, steward) with least-privilege permissions on databases, schemas, and tables. Implemented natively in Snowflake, BigQuery, and Databricks Unity Catalog.",
              "Column-level security: masking sensitive columns (SSN, salary, health data) for unauthorized roles while allowing aggregations. Available in Snowflake Dynamic Data Masking and BigQuery column policies.",
              "Row-level security: filtering rows based on the querying user's attributes. A sales rep sees only their region's data; an analyst sees all. Implemented with row access policies.",
              "Encryption at rest and in transit: cloud providers encrypt storage by default (AES-256). Customer-managed keys (CMK) in AWS KMS, Google Cloud KMS for regulated industries.",
              "Zero-trust data architecture: assume breach — verify every access request, enforce least privilege, and log all data access. Treat internal users with the same scrutiny as external.",
            ],
            tools: ["Snowflake RBAC", "BigQuery IAM", "Unity Catalog", "AWS KMS"],
            concepts: ["RBAC", "Column Security", "Row Security", "Zero Trust", "Encryption"],
          },
        ],
      },
    ],
  },
];

export function getTotalModules(section: Section): number {
  return section.modules.length;
}

export function getTotalLessons(section: Section): number {
  return section.modules.reduce((acc, m) => acc + m.lessons.length, 0);
}

export function getTotalHours(): string {
  let totalMinutes = 0;
  curriculum.forEach(section => {
    section.modules.forEach(module => {
      module.lessons.forEach(lesson => {
        totalMinutes += parseInt(lesson.duration);
      });
    });
  });
  return `${Math.round(totalMinutes / 60)}h`;
}

// ── Section #11: Market Intelligence ─────────────────────────────────────────
const marketSection: Section = {
  slug: "market-intelligence",
  number: "11",
  emoji: "📊",
  title: "Market Intelligence",
  description: "Tool adoption analytics by continent, platform comparisons, industry surveys, and the global state of data engineering in 2026.",
  tags: ["Survey Data", "Tool Adoption", "Regional Analytics", "Platform Comparison"],
  accent: "#a855f7",
  color: "from-purple-500/20 to-purple-600/10",
  textColor: "text-purple-400",
  borderColor: "border-purple-500/30",
  modules: [
    {
      slug: "global-landscape",
      title: "The 2026 Global DE Landscape",
      lessons: [
        {
          slug: "state-of-de-survey",
          title: "State of Data Engineering: Key Findings",
          duration: "45 min",
          description: "Deep-dive into the 2026 survey of 1,101 data professionals across 6 continents — roles, architectures, AI adoption, and bottlenecks.",
          content: [
            "The 2026 State of Data Engineering survey collected 1,101 complete responses over two weeks from December 2025 to January 2026, spanning six continents. 38.4% were Data Engineers, 20.5% Managers/Directors/VPs, 13.9% Analytics Engineers, and 11.9% Data Architects.",
            "Geographic distribution is heavily concentrated in two regions: North America (US/Canada) at 39.6% and Europe (EU/UK) at 39.2%, accounting for nearly 79% of all respondents. Asia-Pacific contributes 8.5%, Latin America 4.7%, Australia/NZ 4.7%, and Middle East/Africa just 2.5%.",
            "The most striking finding is AI tool adoption: 82% of data professionals use AI tools daily or more. 54% use them multiple times per day. Only 3.7% find them unhelpful. Yet organizational adoption lags: 64% of organizations are still experimenting or using AI for tactical tasks only.",
            "Primary AI use cases are writing SQL/Python code (82%), documentation and data discovery (56%), and pipeline debugging (29%). Only 13% use AI for data modeling — the area where human judgment remains most critical.",
            "The global data engineering market is projected to reach $105.4 billion in 2026. 90% of AI and ML projects depend directly on data engineering pipelines. 82% of organizations now use real-time streaming in their pipeline architectures.",
          ],
          tools: ["Survey Methodology", "Industry Reports", "Market Research"],
          concepts: ["Survey Data", "Market Size", "AI Adoption", "Role Distribution"],
        },
        {
          slug: "tool-adoption-by-region",
          title: "Tool Adoption Analytics by Continent",
          duration: "60 min",
          description: "Continent-level breakdown of tool, platform, and architecture adoption — where Snowflake leads, where BigQuery dominates, and where open-source wins.",
          content: [
            "North America shows the highest cloud warehouse preference (50%) driven by strong Snowflake adoption (58%) and deep AWS ecosystem integration (Redshift 31%). dbt penetration is highest here at 67% of analytics-focused teams.",
            "Europe shows a different pattern: lower Snowflake dominance (42%), higher lakehouse adoption (33% vs 28% in NA), and stronger Kafka/Spark usage reflecting the continent's event-driven systems culture. Azure Synapse adoption (28%) is double North America's level due to Microsoft's enterprise foothold.",
            "Asia-Pacific is the most open-source-oriented region: Apache Spark adoption reaches 52% (highest globally), Kafka at 44%, and BigQuery at 48% (reflecting Google Cloud's strong regional position). Snowflake penetration is only 28%.",
            "Latin America shows the highest lakehouse adoption rate globally at 40%. BigQuery dominates (54%) due to Google Cloud's strong regional go-to-market. The region leads in Python adoption (91%) and shows the fastest-growing dbt community in the world.",
            "Middle East & Africa is the most nascent market: Azure dominates (35% Synapse usage reflecting Microsoft's government and enterprise contracts), overall cloud adoption is growing but on-premises data warehouses still account for 28% of architectures — the highest of any region.",
          ],
          tools: ["Snowflake", "BigQuery", "Databricks", "dbt", "Kafka", "Spark"],
          concepts: ["Regional Adoption", "Cloud Provider Dominance", "Open Source", "Market Maturity"],
        },
      ],
    },
    {
      slug: "platform-comparisons",
      title: "Platform & Tool Comparisons",
      lessons: [
        {
          slug: "warehouse-platform-comparison",
          title: "Snowflake vs BigQuery vs Databricks: By the Numbers",
          duration: "60 min",
          description: "Market share, regional strengths, pricing models, and when to choose which platform based on real adoption data.",
          content: [
            "Snowflake holds 48% adoption globally among surveyed data engineers but is heavily concentrated in North America (58%) and Europe (42%). Its 20,993+ global customers are 65% US-based. EMEA grew 72% year-over-year, signaling strong international expansion.",
            "BigQuery's strength lies outside North America: 48% adoption in APAC, 54% in Latin America, 39% globally. Its serverless model and tight integration with Google's AI/ML services makes it the default choice for organizations already in GCP.",
            "Databricks sits at 35% global adoption and is strongest in larger enterprises. Companies with 10,000+ employees show 38% Databricks usage vs 22% in startups — reflecting its complexity and licensing cost. It leads in ML-intensive organizations where the Data + AI story resonates.",
            "Amazon Redshift, once dominant, shows declining adoption at 22% overall — concentrated in North America (31%) with weak international presence. The shift to Redshift Serverless + RA3 nodes has retained existing customers but lost the acquisition battle to Snowflake and Databricks.",
            "The platform convergence story of 2026: Snowflake has added Iceberg support and ML capabilities; Databricks has accelerated SQL performance and added Lakeflow for ELT; BigQuery added hybrid table support. All three now cover the full data + AI lifecycle — vendor lock-in risk is growing.",
          ],
          tools: ["Snowflake", "BigQuery", "Databricks", "Redshift", "Azure Synapse"],
          concepts: ["Market Share", "Platform Convergence", "Regional Dominance", "Pricing Models"],
        },
        {
          slug: "orchestration-tools-comparison",
          title: "Orchestration Landscape: Airflow vs Dagster vs Prefect",
          duration: "45 min",
          description: "Orchestration tool market share, adoption patterns by company size, and where the market is heading.",
          content: [
            "Apache Airflow (self-managed at 22.9% + cloud-managed at 24.4%) remains the dominant orchestration platform with ~47% combined share. Its DAG-based model and vast operator ecosystem make it the safe enterprise choice despite operational complexity.",
            "Dagster's growth story is compelling from the bottom up: 11% adoption in companies under 50 employees vs only 3% in 10,000+ enterprises. This mirrors the pattern of dbt and Airbyte — tools born in startups that eventually force enterprise adoption.",
            "Prefect sits at 1.3% globally — surprisingly low given its Python-native API. It may be undercounted as a component within platform engineering teams who self-report as 'other'.",
            "20.5% of teams report no orchestration or ad-hoc scheduling — a major finding. This segment represents either very small teams using cron jobs or organizations where Databricks Workflows, dbt Cloud runs, or GitHub Actions serve as the implicit orchestrator.",
            "The convergence trend: Dagster and Prefect are converging on asset-centric paradigms (software-defined assets, flows) while Airflow 3.0 introduced its own asset-aware scheduling. By 2027, the distinction between orchestration and transformation scheduling will likely disappear.",
          ],
          tools: ["Airflow", "Dagster", "Prefect", "Databricks Workflows", "dbt Cloud"],
          concepts: ["Market Share", "Company Size Correlation", "Asset-Centric", "Convergence"],
        },
      ],
    },
  ],
};

curriculum.push(marketSection);

export function getSectionBySlug(slug: string): Section | undefined {
  return curriculum.find(s => s.slug === slug);
}

export function getLessonBySlug(
  sectionSlug: string,
  moduleSlug: string,
  lessonSlug: string
): { section: Section; module: Module; lesson: Lesson } | undefined {
  const section = getSectionBySlug(sectionSlug);
  if (!section) return undefined;
  const module = section.modules.find(m => m.slug === moduleSlug);
  if (!module) return undefined;
  const lesson = module.lessons.find(l => l.slug === lessonSlug);
  if (!lesson) return undefined;
  return { section, module, lesson };
}
