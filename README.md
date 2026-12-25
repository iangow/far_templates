# Chapter templates for Empirical Research in Accounting

**[Start here](https://iangow.github.io/far_templates/)** · [Download all templates (ZIP)](https://github.com/iangow/far_templates/archive/refs/heads/main.zip) · [Read the book](https://iangow.github.io/far_book/)

These Quarto templates accompany the R edition of *Empirical Research in Accounting: Tools and Methods*.
Use the [chapter picker](https://iangow.github.io/far_templates/#chapter) to find your file, the R packages it uses and the data you need.
You can also open `docs/index.html` in your browser after extracting the ZIP.

## Getting started

1. Install [R](https://cloud.r-project.org/) and the current release of [RStudio Desktop](https://posit.co/download/rstudio-desktop/).
2. Download and extract the ZIP. Open `far_templates.Rproj` in RStudio. Keep the templates, bibliography and `data_manifest.toml` together.
   If you've already started on your answers, keep new downloads separate.
3. In the R console, install the packages for Chapter 2.

   ```r
   install.packages("pak")
   pak::pak(c("iangow/farr", "knitr", "rmarkdown",
              "dplyr", "forcats", "ggplot2", "lubridate", "tidyr"))
   ```

4. Open `r-intro.qmd`, replace `Your name here` with your name, save and click **Render**.
   Check for your name and the exercise about `cor_alt()` in `r-intro.pdf`.

Chapters 2–5, 9, 17, 18 and 20 use no WRDS tables.
Chapter 24 uses `comp.funda` for a worked example. Its exercises use the same template with either setup and need no WRDS data.
Chapter 9 reads files from the web.
All exercise templates produce a PDF using [Typst](https://quarto.org/docs/output-formats/typst.html), included with Quarto in recent versions of RStudio.
You do not need to install LaTeX or Typst separately.

## Working with WRDS data

We recommend **DuckDB**. The `-pq.qmd` templates read local Parquet files.
Chapter checks and downloads cover both the book examples and the exercises.
Once you have downloaded a table, you can reuse it across chapters without connecting to WRDS.
For background, see the [book's Parquet appendix](https://iangow.github.io/far_book/parquet-wrds.html).

The chapter data commands require the GitHub versions of `farr` (>= 1.2.0.9000) and `db2pq` (>= 0.0.5.9001).
These updates are not yet on CRAN. In the R console, install both packages and DuckDB:

```r
pak::pak(c("iangow/db2pqr", "iangow/farr", "duckdb"))
```

The GitHub repository for the R package `db2pq` is called `db2pqr`.
It installs the required TOML parser (`RcppTOML`) automatically. Restart R after updating packages.

If you [already have the files](https://iangow.github.io/far_templates/#local), keep your existing `DATA_DIR`.
If it's unset, run `db2pq::pq_data_dir()` in the R console, choose the folder containing `comp` and `crsp` and enter `project` to store the setting.

For a [first download](https://iangow.github.io/far_templates/#download), add these lines to a text file called `.Renviron` in the project folder.
Replace the username and restart R. Leave any existing settings you use in place.

```text
DATA_DIR=./data
WRDS_ID=your_wrds_username
```

For example, check the tables for [Chapter 14](https://iangow.github.io/far_templates/?chapter=pead#chapter) and preview any missing files.
These commands work offline.

```r
farr::check_data("pead")
farr::fetch_data("pead", dry_run = TRUE)
```

If files are missing, check the folder first. Leave unreadable files in place.
For a first download, run `db2pq::wrds_check_credentials()` and enter your WRDS PostgreSQL password locally if prompted.
Look for `TRUE` under `ok`. Then run

```r
farr::fetch_data("pead")
farr::check_data("pead")
```

Omit the chapter to [check or download tables for the whole book](https://iangow.github.io/far_templates/#all-data).
Use `farr::update_data("pead", archive = TRUE)` only if you want to check for newer versions and archive any files you replace.
For Chapter 23, see the [additional filing data](https://iangow.github.io/far_templates/?chapter=glms#sec) needed for both templates.

If you already use **PostgreSQL** or your course requires it, select PostgreSQL in the guide and open the file without `-pq`.
These templates query WRDS tables directly through `RPostgres`. You can skip the downloads and `db2pq` setup.
See the [book's connection instructions](https://iangow.github.io/far_book/intro.html#sec-install).

## Templates

Choose a chapter title for its instructions or use a filename to access the individual source.
For chapters without WRDS tables, the same template works for everyone.

### Part I · Foundations

| Chapter | Recommended template | PostgreSQL alternative |
|---|---|---|
| [2. Describing data](https://iangow.github.io/far_templates/?chapter=r-intro#chapter) | [r-intro.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/r-intro.qmd) | — |
| [3. Regression fundamentals](https://iangow.github.io/far_templates/?chapter=reg-basics#chapter) | [reg-basics.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/reg-basics.qmd) | — |
| [4. Causal inference](https://iangow.github.io/far_templates/?chapter=causal-inf#chapter) | [causal-inf.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/causal-inf.qmd) | — |
| [5. Statistical inference](https://iangow.github.io/far_templates/?chapter=stat-inf#chapter) | [stat-inf.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/stat-inf.qmd) | — |
| [6. Financial statements: A first look](https://iangow.github.io/far_templates/?chapter=fin-state#chapter) | [fin-state-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/fin-state-pq.qmd) | [fin-state.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/fin-state.qmd) |
| [7. Linking databases](https://iangow.github.io/far_templates/?chapter=identifiers#chapter) | [identifiers-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/identifiers-pq.qmd) | [identifiers.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/identifiers.qmd) |
| [8. Financial statements: A second look](https://iangow.github.io/far_templates/?chapter=fin-state-reprise#chapter) | [fin-state-reprise-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/fin-state-reprise-pq.qmd) | [fin-state-reprise.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/fin-state-reprise.qmd) |
| [9. Importing data](https://iangow.github.io/far_templates/?chapter=web-data#chapter) | [web-data.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/web-data.qmd) | — |

### Part II · Capital markets research

| Chapter | Recommended template | PostgreSQL alternative |
|---|---|---|
| [10. FFJR](https://iangow.github.io/far_templates/?chapter=ffjr#chapter) | [ffjr-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/ffjr-pq.qmd) | [ffjr.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/ffjr.qmd) |
| [11. Ball and Brown (1968)](https://iangow.github.io/far_templates/?chapter=bb68#chapter) | [bb68-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/bb68-pq.qmd) | [bb68.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/bb68.qmd) |
| [12. Beaver (1968)](https://iangow.github.io/far_templates/?chapter=beaver68#chapter) | [beaver68-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/beaver68-pq.qmd) | [beaver68.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/beaver68.qmd) |
| [13. Event studies](https://iangow.github.io/far_templates/?chapter=event-studies#chapter) | [event-studies-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/event-studies-pq.qmd) | [event-studies.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/event-studies.qmd) |
| [14. Post-earnings announcement drift](https://iangow.github.io/far_templates/?chapter=pead#chapter) | [pead-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/pead-pq.qmd) | [pead.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/pead.qmd) |
| [15. Accruals](https://iangow.github.io/far_templates/?chapter=accruals#chapter) | [accruals-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/accruals-pq.qmd) | [accruals.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/accruals.qmd) |
| [16. Earnings management](https://iangow.github.io/far_templates/?chapter=earnings-mgt#chapter) | [earnings-mgt-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/earnings-mgt-pq.qmd) | [earnings-mgt.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/earnings-mgt.qmd) |

### Part III · Causal inference

| Chapter | Recommended template | PostgreSQL alternative |
|---|---|---|
| [17. Natural experiments](https://iangow.github.io/far_templates/?chapter=natural#chapter) | [natural.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/natural.qmd) | — |
| [18. Causal mechanisms](https://iangow.github.io/far_templates/?chapter=mechanisms#chapter) | [mechanisms.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/mechanisms.qmd) | — |
| [19. Natural experiments revisited](https://iangow.github.io/far_templates/?chapter=natural-revisited#chapter) | [natural-revisited-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/natural-revisited-pq.qmd) | [natural-revisited.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/natural-revisited.qmd) |
| [20. Instrumental variables](https://iangow.github.io/far_templates/?chapter=iv#chapter) | [iv.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/iv.qmd) | — |
| [21. Panel data](https://iangow.github.io/far_templates/?chapter=panel-data#chapter) | [panel-data-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/panel-data-pq.qmd) | [panel-data.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/panel-data.qmd) |
| [22. Regression discontinuity designs](https://iangow.github.io/far_templates/?chapter=rdd#chapter) | [rdd-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/rdd-pq.qmd) | [rdd.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/rdd.qmd) |

### Part IV · Additional topics

| Chapter | Recommended template | PostgreSQL alternative |
|---|---|---|
| [23. Beyond OLS](https://iangow.github.io/far_templates/?chapter=glms#chapter) | [glms-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/glms-pq.qmd) | [glms.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/glms.qmd) |
| [24. Extreme values and sensitivity analysis](https://iangow.github.io/far_templates/?chapter=extreme-vals#chapter) | [extreme-vals.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/extreme-vals.qmd) | — |
| [25. Matching](https://iangow.github.io/far_templates/?chapter=psm#chapter) | [psm-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/psm-pq.qmd) | [psm.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/psm.qmd) |
| [26. Prediction](https://iangow.github.io/far_templates/?chapter=prediction#chapter) | [prediction-pq.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/prediction-pq.qmd) | [prediction.qmd](https://raw.githubusercontent.com/iangow/far_templates/main/prediction.qmd) |

### Other files

Keep [book.bib](book.bib) and [causal-diagram.R](causal-diagram.R) alongside the templates.
Chapter 19 uses the R file and the `ggraph` package to draw a causal diagram from a table of arrows. You can use them in other chapters too.
See [Drawing a causal diagram](https://iangow.github.io/far_templates/#diagram) for an example.

## Help

If your instructor requires an HTML file, run `quarto render r-intro.qmd --to html --embed-resources` in RStudio's Terminal, substituting your template's filename.

For setup help you can give an AI assistant [these instructions](AGENTS.md) and the filename of your template.
Follow your course's AI policy. Keep your answers, settings, passwords and data private.
[Report an issue](https://github.com/iangow/far_templates/issues/new) or suggest an improvement.
Instructors can [contact Ian Gow](mailto:iandgow@gmail.com) for suggested solutions.

## Maintaining the guide

The static site in `docs/` also works offline. Open `docs/index.html` to preview it.
For example, `?chapter=pead` selects Chapter 14 and `?chapter=pead&source=postgresql` selects its PostgreSQL template.

From the project folder, run `Rscript scripts/check_data_manifest.R` with `farr` and `db2pq` installed (`db2pq` installs `RcppTOML`).
The check reads the templates without executing them. With the book in `../far_book` (or the folder specified by `FAR_BOOK`), it also checks the combined table lists against the chapter sources.
Keep direct WRDS tables from both sources in `[chapters]` and extra tables read inside `farr` functions in `[helpers]` in [data_manifest.toml](data_manifest.toml).
When packages or tables change, run `Rscript scripts/check_data_manifest.R --write-guide` to refresh the chapter picker and rerun the check.
