# main.py

import json
from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

def is_directed_acyclic_graph(nodes, edges):
    # Build adjacency list
    adj = {}
    for node in nodes:
        adj[node['id']] = []
    
    for edge in edges:
        source = edge['source']
        target = edge['target']
        if source not in adj:
            adj[source] = []
        if target not in adj:
            adj[target] = []
        adj[source].append(target)
        
    # State map: 0 = unvisited, 1 = visiting, 2 = visited
    visited = {}
    
    def dfs(u):
        visited[u] = 1  # visiting
        for v in adj[u]:
            state = visited.get(v, 0)
            if state == 1:
                return False  # cycle detected
            elif state == 0:
                if not dfs(v):
                    return False
        visited[u] = 2  # visited
        return True

    for u in adj:
        if visited.get(u, 0) == 0:
            if not dfs(u):
                return False
                
    return True

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: str = Form(...)):
    try:
        data = json.loads(pipeline)
    except Exception as e:
        return {"error": f"Invalid JSON: {str(e)}"}
        
    nodes = data.get('nodes', [])
    edges = data.get('edges', [])
    
    num_nodes = len(nodes)
    num_edges = len(edges)
    is_dag = is_directed_acyclic_graph(nodes, edges)
    
    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag
    }
