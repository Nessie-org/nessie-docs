# GitHub Repository Descriptions

Short descriptions (≤ 350 chars) for the GitHub "About" field of each repository.

---

## nessie-api
> Shared models and contracts for the Nessie Graph Explorer ecosystem — Graph, Node, Edge, Attribute, Plugin, Action, FilterExpression, and the Context protocol.

---

## Nessie (nessie-platform)
> Plugin manager, workspace manager, and Context implementation for Nessie Graph Explorer. Orchestrates plugin discovery, action dispatch, and multi-workspace state management.

---

## @nessie-org/cli (nessie-cli-npm)
> 🐉 npm CLI for the Nessie Graph Explorer platform. Scaffold projects, manage plugins, start web servers — everything you need to build and extend a Nessie project from the terminal.

---

## nessie-web
> The official web UI plugin for Nessie Graph Explorer. Renders the full browser interface — D3 force graph, multi-workspace tabs, filter panel, bird-view minimap, and console — as a single inlined HTML page.

---

## flask-web-nessie
> Flask HTTP server for Nessie Graph Explorer. Serves the web UI and exposes the `/perform-action` and `/plugins` REST API endpoints used by the browser frontend.

---

## django-web-nessie
> Django HTTP server for Nessie Graph Explorer. Serves the web UI and exposes the REST API endpoints used by the browser frontend. Drop-in alternative to flask-web-nessie.

---

## nessie-graph-manipulation-plugin
> Nessie plugin that handles the `filter_graph` action — applies attribute-based FilterExpression rules and free-text search to return a matching subgraph from any loaded graph.

---

## nessie-relationaldb-datasource-plugin
> Nessie datasource plugin that converts any SQLite database into a graph: one node per row with all column values as attributes, one edge per foreign-key reference.

---

## nessie-npm-dependencies-plugin
> Nessie datasource plugin that crawls the npm registry and builds a full transitive dependency graph for any npm package. Uses async workers for fast concurrent fetching.

---

## nessie-python-datasource-plugin
> Nessie datasource plugin that parses Python source files using the AST and builds a directed graph of modules, classes, functions, and call-site relationships.

---

## nessie-simple-visualizer-plugin
> Nessie visualizer plugin that renders graph nodes as labeled SVG circles. Minimal, fast, and compatible with the D3 physics simulation in the Nessie web UI.

---

## neisse-graph-visualiser-block
> Nessie visualizer plugin that renders graph nodes as attribute blocks (card layout) — each node shows its ID as a header and all key-value attributes as rows inside the block.

---

## nessie-cli (Python plugin)
> Nessie plugin providing an in-browser graph editing CLI backed by a textX grammar. Supports create/edit/delete for nodes and edges, filter expressions, search, and graph reset.

---

## nessie-docs
> Official documentation for the Nessie Graph Explorer ecosystem — quick start, architecture, plugin development guides, actions reference, and CLI reference. Static HTML, no build step required.
