# Load ggraph first. Each row of edges gives the start and end of an arrow.
causal_diagram <- function(edges) {
  # Leave room for the labels at both ends of each arrow.
  box <- function(name) label_rect(name, padding = margin(1.6, 1.6, 1.6, 1.6, "mm"))

  ggraph(edges, layout = "sugiyama") +
    geom_edge_link(aes(start_cap = box(node1.name), end_cap = box(node2.name)),
                   arrow = arrow(length = unit(2.5, "mm"), type = "closed"),
                   colour = "#233C49", width = 0.6) +
    geom_node_label(aes(label = name), fill = "#EDF3F5", colour = "#233C49") +
    scale_x_continuous(expand = expansion(mult = 0.16)) +
    scale_y_continuous(expand = expansion(mult = 0.22)) +
    theme_void()
}
