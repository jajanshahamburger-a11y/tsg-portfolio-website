// app/lib/graphPhysicsUtils.ts

import type { CrawlSpaceGraph, CrawlNode, CrawlEdge } from "./definitions";

export type PositionMap = Record<string, { x: number; y: number }>;

export type ClusterInfo = {
  id: string;
  headwaterId: string;
  nodeIds: string[];
  centerX: number;
  centerY: number;
};

/**
 * Generate grid-based initial positions with random jitter
 */
export function generateGridLayout(
  nodeCount: number,
  spacing: number = 180,
  jitter: number = 50
): PositionMap {
  const positions: PositionMap = {};
  
  // Calculate grid dimensions (roughly square)
  const cols = Math.ceil(Math.sqrt(nodeCount));
  const rows = Math.ceil(nodeCount / cols);
  
  // Center the grid around origin
  const offsetX = -((cols - 1) * spacing) / 2;
  const offsetY = -((rows - 1) * spacing) / 2;
  
  let nodeIndex = 0;
  for (let row = 0; row < rows && nodeIndex < nodeCount; row++) {
    for (let col = 0; col < cols && nodeIndex < nodeCount; col++) {
      const baseX = offsetX + col * spacing;
      const baseY = offsetY + row * spacing;
      
      // Add random jitter for natural appearance
      const jitterX = (Math.random() - 0.5) * jitter * 2;
      const jitterY = (Math.random() - 0.5) * jitter * 2;
      
      positions[`node-${nodeIndex}`] = {
        x: baseX + jitterX,
        y: baseY + jitterY,
      };
      nodeIndex++;
    }
  }
  
  return positions;
}

/**
 * Assign clusters based on graph connectivity and headwaters nodes
 */
export function assignClusters(
  nodes: CrawlNode[],
  edges: CrawlEdge[]
): Map<string, string> {
  const clusterMap = new Map<string, string>(); // nodeId -> clusterId
  const headwaters = nodes.filter((n) => n.headwaters);
  
  // If no headwaters, create single cluster
  if (headwaters.length === 0) {
    nodes.forEach((n) => clusterMap.set(n.id, "default"));
    return clusterMap;
  }
  
  // Build adjacency list
  const adjacency = new Map<string, Set<string>>();
  nodes.forEach((n) => adjacency.set(n.id, new Set()));
  
  edges.forEach((e) => {
    adjacency.get(e.from)?.add(e.to);
    adjacency.get(e.to)?.add(e.from); // Treat as undirected for clustering
  });
  
  // BFS from each headwaters to assign clusters
  headwaters.forEach((hw) => {
    const clusterId = hw.id;
    const queue = [hw.id];
    const visited = new Set<string>([hw.id]);
    
    clusterMap.set(hw.id, clusterId);
    
    while (queue.length > 0) {
      const current = queue.shift()!;
      const neighbors = adjacency.get(current) || new Set();
      
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          // Only assign if not already in a cluster (first headwaters wins)
          if (!clusterMap.has(neighbor)) {
            clusterMap.set(neighbor, clusterId);
            queue.push(neighbor);
          }
        }
      }
    }
  });
  
  // Assign any orphaned nodes to nearest cluster or default
  nodes.forEach((n) => {
    if (!clusterMap.has(n.id)) {
      clusterMap.set(n.id, headwaters[0]?.id || "default");
    }
  });
  
  return clusterMap;
}

/**
 * Create cluster-based layout with headwaters separated
 */
export function layoutClusters(
  nodes: CrawlNode[],
  edges: CrawlEdge[],
  clusterMap: Map<string, string>,
  clusterSeparation: number = 400,
  nodeSpacing: number = 180
): { positions: PositionMap; clusterInfo: Map<string, ClusterInfo> } {
  const positions: PositionMap = {};
  const clusterInfo = new Map<string, ClusterInfo>();
  
  // Group nodes by cluster
  const clusters = new Map<string, string[]>();
  clusterMap.forEach((clusterId, nodeId) => {
    if (!clusters.has(clusterId)) {
      clusters.set(clusterId, []);
    }
    clusters.get(clusterId)!.push(nodeId);
  });
  
  const clusterIds = Array.from(clusters.keys());
  const clusterCount = clusterIds.length;
  
  // Position cluster centers in a circle
  clusterIds.forEach((clusterId, index) => {
    const angle = (index / clusterCount) * Math.PI * 2;
    const centerX = Math.cos(angle) * clusterSeparation;
    const centerY = Math.sin(angle) * clusterSeparation;
    
    const nodeIds = clusters.get(clusterId) || [];
    const headwaterId = nodeIds.find((id) => 
      nodes.find((n) => n.id === id)?.headwaters
    ) || nodeIds[0];
    
    clusterInfo.set(clusterId, {
      id: clusterId,
      headwaterId,
      nodeIds,
      centerX,
      centerY,
    });
    
    // Position nodes within cluster
    nodeIds.forEach((nodeId, nodeIndex) => {
      const node = nodes.find((n) => n.id === nodeId);
      
      if (node?.headwaters) {
        // Headwaters at cluster center
        positions[nodeId] = { x: centerX, y: centerY };
      } else {
        // Other nodes in radial pattern around headwaters
        const radius = nodeSpacing * (1 + Math.floor(nodeIndex / 6));
        const angleOffset = (nodeIndex % 6) * (Math.PI / 3);
        const jitterAngle = (Math.random() - 0.5) * 0.3;
        const jitterRadius = (Math.random() - 0.5) * 40;
        
        const finalAngle = angleOffset + jitterAngle;
        const finalRadius = radius + jitterRadius;
        
        positions[nodeId] = {
          x: centerX + Math.cos(finalAngle) * finalRadius,
          y: centerY + Math.sin(finalAngle) * finalRadius,
        };
      }
    });
  });
  
  return { positions, clusterInfo };
}

/**
 * Validate if saved positions are of good quality (not clustered)
 */
export function validatePositionQuality(
  positions: PositionMap,
  nodeIds: string[],
  edges: CrawlEdge[],
  minDistance: number = 100
): boolean {
  if (!positions || Object.keys(positions).length === 0) {
    return false;
  }
  
  // Check if all nodes have positions
  const hasAllPositions = nodeIds.every((id) => positions[id]);
  if (!hasAllPositions) {
    return false;
  }
  
  // Calculate distances between connected nodes
  const distances: number[] = [];
  edges.forEach((edge) => {
    const fromPos = positions[edge.from];
    const toPos = positions[edge.to];
    
    if (fromPos && toPos) {
      const dx = fromPos.x - toPos.x;
      const dy = fromPos.y - toPos.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      distances.push(distance);
    }
  });
  
  if (distances.length === 0) {
    return false;
  }
  
  // Check if too many connections are too close (indicates clustering)
  const tooCloseCount = distances.filter((d) => d < minDistance).length;
  const tooCloseRatio = tooCloseCount / distances.length;
  
  // Flag as bad quality if more than 50% are too close
  if (tooCloseRatio > 0.5) {
    return false;
  }
  
  // Check for nodes all at origin (0,0) or very close to it
  const atOriginCount = Object.values(positions).filter(
    (pos) => Math.abs(pos.x) < 10 && Math.abs(pos.y) < 10
  ).length;
  
  if (atOriginCount > nodeIds.length * 0.3) {
    return false;
  }
  
  return true;
}

/**
 * Calculate optimal initial positions for the graph
 */
export function calculateInitialPositions(
  graph: CrawlSpaceGraph,
  savedPositions: PositionMap | null,
  config: {
    clusterSeparation: number;
    gridSpacing: number;
    gridJitter: number;
    minNodeDistance: number;
  }
): {
  positions: PositionMap;
  clusterMap: Map<string, string>;
  clusterInfo: Map<string, ClusterInfo>;
} {
  const nodeIds = graph.nodes.map((n) => n.id);
  
  // Validate saved positions
  const savedValid =
    savedPositions &&
    validatePositionQuality(
      savedPositions,
      nodeIds,
      graph.edges,
      config.minNodeDistance
    );
  
  if (savedValid) {
    // Use saved positions but still compute cluster info
    const clusterMap = assignClusters(graph.nodes, graph.edges);
    const clusterInfo = new Map<string, ClusterInfo>();
    
    // Build cluster info from saved positions
    const clusters = new Map<string, string[]>();
    clusterMap.forEach((clusterId, nodeId) => {
      if (!clusters.has(clusterId)) {
        clusters.set(clusterId, []);
      }
      clusters.get(clusterId)!.push(nodeId);
    });
    
    clusters.forEach((nodeIds, clusterId) => {
      const headwaterId = nodeIds.find((id) =>
        graph.nodes.find((n) => n.id === id)?.headwaters
      ) || nodeIds[0];
      
      // Calculate center from existing positions
      const positions = nodeIds
        .map((id) => savedPositions![id])
        .filter(Boolean);
      const centerX =
        positions.reduce((sum, p) => sum + p.x, 0) / positions.length;
      const centerY =
        positions.reduce((sum, p) => sum + p.y, 0) / positions.length;
      
      clusterInfo.set(clusterId, {
        id: clusterId,
        headwaterId,
        nodeIds,
        centerX,
        centerY,
      });
    });
    
    return {
      positions: savedPositions!,
      clusterMap,
      clusterInfo,
    };
  }
  
  // Generate new layout
  const clusterMap = assignClusters(graph.nodes, graph.edges);
  const { positions, clusterInfo } = layoutClusters(
    graph.nodes,
    graph.edges,
    clusterMap,
    config.clusterSeparation,
    config.gridSpacing
  );
  
  return { positions, clusterMap, clusterInfo };
}

