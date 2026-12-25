# Helping a reader use the R chapter templates

These templates accompany the [R edition of Empirical Research in Accounting](https://iangow.github.io/far_book/).
Help the reader run the code and check their own work. Leave the answers to them.
For a course, follow the instructor's directions and AI policy.

## Find the right file

- Start with the requested chapter or filename. See the [chapter picker](https://iangow.github.io/far_templates/#chapter) or `docs/index.html` for the chapter numbers, packages and files. Chapter 1 is the introduction. If no chapter is specified, try Chapter 2.
- When there are two files, recommend DuckDB and the `-pq.qmd` file. Use PostgreSQL if the reader requests it, already has that setup or needs it for class.
- If you can work in the reader's folder, check their tools and files first. In chat, ask how far they've got and give one step at a time. Say what success looks like and which checks you actually ran.
- Preserve answers, existing settings and data. Keep a new download separate from existing work. Never ask the reader to share credentials, `.Renviron`, PostgreSQL password files, licensed data or personal settings. Ask for a redacted error message if necessary.

## Check setup

1. Install [R](https://cloud.r-project.org/) and [RStudio Desktop](https://posit.co/download/rstudio-desktop/). [Download the ZIP](https://github.com/iangow/far_templates/archive/refs/heads/main.zip), extract it and open `far_templates.Rproj`. The folder should contain `data_manifest.toml`, `book.bib` and the templates.
2. Use the RStudio Console for R commands. If needed, run `install.packages("pak")`. Use the selected chapter's **R packages** link in the guide. The chapter data commands require the GitHub versions of `farr` (>= 1.2.0.9000) and `db2pq` (>= 0.0.5.9001), which are not yet on CRAN. Install both with `pak::pak(c("iangow/db2pqr", "iangow/farr"))` and restart R after updating. The `db2pqr` repository installs the R package `db2pq`, including its required `RcppTOML` dependency; no separate parser installation is needed.
3. For a first trial, use the [Chapter 2 setup](https://iangow.github.io/far_templates/#first). No WRDS login or data directory is needed. Have the reader enter their name in `r-intro.qmd`, save and click **Render**. Check for their name and the first exercise about `cor_alt()` in `r-intro.pdf`. Skip the trial if their setup already works.

## DuckDB and WRDS

- Use the chapter stem, such as `pead` for Chapter 14, or the full filename. Check both `[chapters]` and `[helpers]` in `data_manifest.toml`. The lists cover both book examples and exercises. If the lists are empty, skip WRDS. Chapter 24 uses `comp.funda` only in the book. Use `extreme-vals.qmd` for either setup. Some chapters read public files from the web.
- Keep the reader's existing `DATA_DIR` if possible. Check `db2pq::pq_data_dir_info()`, then use `db2pq::pq_data_dir()` in the interactive R console if unset. Choose the folder containing `comp` and `crsp`. Save to the project only if the reader wants that.
- For a first download, suggest `DATA_DIR=./data` and `WRDS_ID=your_wrds_username` in the project's `.Renviron`. The reader supplies their own username and restarts R. Leave passwords out of the file and template.
- For one chapter, run `farr::check_data("pead")` with the appropriate chapter. This is offline. If files are missing, check the folder before previewing with `farr::fetch_data("pead", dry_run = TRUE)`. Leave unreadable files intact. A readable footer doesn't prove a file is complete or current.
- Use `db2pq::wrds_doctor()` for offline diagnostics. A login test with `db2pq::wrds_check_credentials()` contacts WRDS. Have the reader enter any prompted password locally. Check for `ok` equal to `TRUE`.
- Only download when requested. Use `farr::fetch_data("pead")` for missing files, then repeat the check. Omit the chapter only when the reader wants the whole book. Use `farr::update_data("pead", archive = TRUE)` only if they request a refresh.
- Without WRDS access, help the reader use files they already have permission to use or choose a chapter with no WRDS tables.

## PostgreSQL and special cases

- Direct PostgreSQL templates use `RPostgres` and the reader's PostgreSQL settings. Skip `db2pq`, the local WRDS checks and Parquet downloads. See the [book's setup instructions](https://iangow.github.io/far_book/intro.html#sec-install).
- Chapter 23 needs additional files in `DATA_DIR` for either version. Read the [filing data notes](https://iangow.github.io/far_templates/?chapter=glms#sec). Keep `build_inputs` false for normal use. Confirm with the reader before rebuilding files or contacting the SEC.
- Chapter 19 sources `causal-diagram.R` from the project folder. The template uses `ggraph` to draw a diagram from a table of arrows. The offline guide has an example under `#diagram`.
- All exercise templates use Typst for PDF output. Recent RStudio releases bundle Quarto and Typst. Figures use R's PDF device by default and require Typst 0.14 or later. For a plot with missing glyphs or too many points, use `#| dev: png` and `#| dpi: 300` in that chunk.

## Verify the result

Run code in order and respect optional or slow chunks. Save the template and render just the assigned chapter. For example, run `quarto render pead-pq.qmd` in the project Terminal or use **Render** in RStudio. Confirm the expected PDF filename and results. For a single HTML file, use `quarto render pead-pq.qmd --to html --embed-resources`.
Only the reader should submit their work. Remind them to send just the files requested and to check for identifying information in hidden code.

## Maintaining the guide

Run `Rscript scripts/check_data_manifest.R` from the project root. Keep the book alongside this folder in `../far_book` or set `FAR_BOOK` to check the worked examples too. Update the manifest if table use changes. Run with `--write-guide` to refresh the package and table lists in `docs/index.html`. Check the offline picker and both data sources after a change.
