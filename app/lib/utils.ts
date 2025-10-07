// app/lib/utils.ts

// This file is for utility functions.
// For example, a function to format dates, etc.

import type { CrawlSpaceGraph } from "./definitions";

// Validate that node IDs are unique and edges reference existing nodes.
// Intended for dev-only checks; call in development to surface authoring mistakes.
export function validateCrawlSpaceGraph(graph: CrawlSpaceGraph): string[] {
  const errors: string[] = [];
  const idSet = new Set<string>();

  for (const node of graph.nodes) {
    if (!node.id) {
      errors.push("Node with missing id");
      continue;
    }
    if (idSet.has(node.id)) {
      errors.push(`Duplicate node id: ${node.id}`);
    } else {
      idSet.add(node.id);
    }
  }

  for (const edge of graph.edges) {
    if (!edge.from || !edge.to) {
      errors.push("Edge with missing from/to id");
      continue;
    }
    if (!idSet.has(edge.from)) {
      errors.push(`Edge.from references unknown id: ${edge.from}`);
    }
    if (!idSet.has(edge.to)) {
      errors.push(`Edge.to references unknown id: ${edge.to}`);
    }
  }

  return errors;
}
