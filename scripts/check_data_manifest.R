# Run from the templates folder. Add --write-guide to refresh the picker.
# Parse the R chunks without evaluating them or connecting to a database.
manifest <- RcppTOML::parseTOML("data_manifest.toml")
chapters <- manifest$chapters
helpers <- manifest$helpers
page <- "docs/index.html"
html <- readLines(page, encoding = "UTF-8")
rows <- grep("<option value=", html, fixed = TRUE)
ids <- sub('.*value="([^"]+)".*', "\\1", html[rows])
# RcppTOML sorts keys, so check the order in the source as well.
toml <- readLines("data_manifest.toml")
section <- tail(toml, -match("[chapters]", toml))
ordered <- sub(" *=.*", "", grep("^[a-z]", section, value = TRUE))
if (!identical(ids, ordered) || !setequal(ids, names(chapters)) ||
    !all(names(helpers) %in% ids)) stop("Check chapter names and order.")

# cap-mkts predates the current chapter structure.
files <- setdiff(list.files(pattern = "[.]qmd$"), c("cap-mkts.qmd", "cap-mkts-pq.qmd"))
if (!setequal(sub("(-pq)?[.]qmd$", "", files), ids)) stop("Check the template list.")
downloads <- unlist(lapply(manifest$wrds, `[[`, "tables"), use.names = FALSE)
if (anyDuplicated(downloads) || !setequal(downloads, unlist(c(chapters, helpers)))) {
    stop("Check the [[wrds]] download groups.")
}

# WRDS tables read inside farr functions used by the book or templates.
returns <- c("crsp.dsi", "crsp.dsf", "crsp.dsedelist", "crsp.erdport1")
indirect <- list(get_event_rets = returns, get_event_cum_rets = returns,
                 get_event_dates = "crsp.dsi", get_trading_dates = "crsp.dsi")

inspect <- function(path) {
    lines <- readLines(path, warn = FALSE, encoding = "UTF-8")
    starts <- grep("^```\\{r\\}", lines)
    ends <- grep("^```\\s*$", lines)
    chunks <- lapply(starts, function(i) {
        lines[seq.int(i + 1L, min(ends[ends > i]) - 1L)]
    })
    code <- as.character(unlist(chunks))
    # Some exercises contain deliberately incomplete snippets. Only parse
    # chunks that can read tables, including optional preparation steps.
    pattern <- paste(c("load_parquet", names(indirect)), collapse = "|")
    reads <- Filter(function(x) any(grepl(pattern, x)), chunks)
    expr <- parse(text = as.character(unlist(reads)))
    direct <- character()
    visit <- function(x) {
        if (!is.call(x)) return()
        if (identical(x[[1]], quote(load_parquet)) ||
            identical(x[[1]], quote(farr::load_parquet))) {
            args <- match.call(farr::load_parquet, x)
            if (!is.character(args$schema) || !is.character(args$table)) {
                stop("Check nonliteral load_parquet() in ", path)
            }
            if (!args$schema %in% c("glms", "edgar")) {
                direct <<- c(direct, paste(args$schema, args$table, sep = "."))
            }
        }
        lapply(as.list(x), visit)
        invisible(NULL)
    }
    lapply(expr, visit)
    extra <- unlist(indirect[intersect(names(indirect), all.names(expr))])
    # Include package-qualified calls in chunk options such as cache.extra.
    pattern <- "(?<=library\\()[[:alnum:].]+|[[:alnum:].]+(?=::)"
    pkgs <- unlist(regmatches(code, gregexpr(pattern, code, perl = TRUE)))
    pkgs <- setdiff(pkgs, c("stats", "knitr", "rmarkdown", "farr"))
    list(tables = unique(direct), helpers = setdiff(extra, direct),
         packages = paste(sort(as.character(pkgs), method = "radix"), collapse = " "))
}

# In a checkout alongside the book, check the full list against both sources.
# A standalone download can still check the templates and the offline picker.
book <- Sys.getenv("FAR_BOOK", "../far_book")
check_book <- file.exists(file.path(book, "_quarto.yml"))
if (!check_book && nzchar(Sys.getenv("FAR_BOOK"))) stop("Check the FAR_BOOK path.")
if (!check_book) message("Skipping book sources. Set FAR_BOOK to check them too.")
updated <- sub("check all [0-9]+ tables", paste("check all", length(downloads), "tables"), html)
for (i in seq_along(ids)) {
    id <- ids[i]
    tables <- sort(unique(c(character(), chapters[[id]], helpers[[id]])), method = "radix")
    base <- inspect(paste0(id, ".qmd"))
    pq <- paste0(id, "-pq.qmd")
    variant <- file.exists(pq)
    local <- if (variant) inspect(pq) else base
    direct <- local$tables
    indirect_reads <- local$helpers
    book_only <- setdiff(tables, c(direct, indirect_reads))
    if (check_book) {
        chapter <- inspect(file.path(book, paste0(id, ".qmd")))
        direct <- union(direct, chapter$tables)
        indirect_reads <- setdiff(union(indirect_reads, chapter$helpers), direct)
        if (!setequal(direct, chapters[[id]]) || !setequal(indirect_reads, helpers[[id]])) {
            stop("Check [chapters] and [helpers] for ", id, " in data_manifest.toml.")
        }
    } else if (!all(direct %in% chapters[[id]]) || !all(indirect_reads %in% tables)) {
        stop("Missing template tables for ", id, " in data_manifest.toml.")
    }
    if (variant != (length(c(local$tables, local$helpers)) > 0) ||
        (variant && (!grepl("RPostgres", base$packages) || grepl("RPostgres", local$packages)))) {
        stop("Check the database connections for ", id, ".")
    }
    attrs <- sprintf('value="%s" data-packages="%s"', id, local$packages)
    if (length(tables)) {
        attrs <- paste0(attrs, ' data-pg-packages="', base$packages,
                        '" data-tables="', paste(tables, collapse = " "), '"')
        if (length(book_only)) {
            attrs <- paste0(attrs, ' data-book-only="', paste(book_only, collapse = " "), '"')
        }
        if (!variant) attrs <- paste0(attrs, ' data-shared="true"')
    }
    updated[rows[i]] <- sub('value="[^>]*', attrs, html[rows[i]])
}
if (!identical(html, updated)) {
    if (!"--write-guide" %in% commandArgs(TRUE)) {
        stop("Refresh the picker with Rscript scripts/check_data_manifest.R --write-guide")
    }
    writeLines(updated, page, useBytes = TRUE)
}
cat(length(ids), "chapters and", length(downloads), "WRDS tables match the guide.\n")
