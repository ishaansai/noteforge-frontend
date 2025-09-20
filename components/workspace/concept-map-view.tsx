'use client'

import { useState, useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MiniMap,
  NodeTypes,
  EdgeTypes,
  ReactFlowProvider,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { 
  Plus, 
  Download, 
  Upload, 
  RotateCcw, 
  Save,
  Trash2,
  Edit,
  Link,
  Unlink,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useStore } from '@/store/useStore'
import { cn } from '@/lib/utils'
import type { Project, ConceptMapNode, ConceptMapEdge } from '@/types'

interface ConceptMapViewProps {
  project: Project
}

// Custom Node Component
function ConceptNode({ data, selected }: { data: any; selected: boolean }) {
  return (
    <div className={cn(
      "px-4 py-2 shadow-md rounded-md border-2 border-stone-400 bg-white",
      selected && "border-blue-500"
    )}>
      <div className="font-bold">{data.label}</div>
      {data.content && (
        <div className="text-xs text-gray-500 mt-1">{data.content}</div>
      )}
    </div>
  )
}

const nodeTypes: NodeTypes = {
  concept: ConceptNode,
}

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'concept',
    position: { x: 250, y: 25 },
    data: { label: 'Main Concept', content: 'This is the central idea' },
  },
  {
    id: '2',
    type: 'concept',
    position: { x: 100, y: 125 },
    data: { label: 'Sub-concept 1', content: 'Related idea' },
  },
  {
    id: '3',
    type: 'concept',
    position: { x: 400, y: 125 },
    data: { label: 'Sub-concept 2', content: 'Another related idea' },
  },
]

const initialEdges: Edge[] = [
  {
    id: 'e1-2',
    source: '1',
    target: '2',
    type: 'smoothstep',
    animated: true,
  },
  {
    id: 'e1-3',
    source: '1',
    target: '3',
    type: 'smoothstep',
    animated: true,
  },
]

export function ConceptMapView({ project }: ConceptMapViewProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [showAddNode, setShowAddNode] = useState(false)
  const [newNode, setNewNode] = useState({ label: '', content: '' })
  const [isFullscreen, setIsFullscreen] = useState(false)

  const { updateProject } = useStore()

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const handleAddNode = () => {
    if (!newNode.label.trim()) return

    const node: Node = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'concept',
      position: { 
        x: Math.random() * 400 + 100, 
        y: Math.random() * 300 + 100 
      },
      data: { 
        label: newNode.label, 
        content: newNode.content 
      },
    }

    setNodes((nds) => [...nds, node])
    setNewNode({ label: '', content: '' })
    setShowAddNode(false)
  }

  const handleDeleteNode = (nodeId: string) => {
    setNodes((nds) => nds.filter((node) => node.id !== nodeId))
    setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId))
    setSelectedNode(null)
  }

  const handleUpdateNode = (nodeId: string, updates: Partial<Node['data']>) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, ...updates } } : node
      )
    )
  }

  const handleSyncFromNotes = () => {
    // Generate nodes from note headings
    const headingNodes: Node[] = project.notes
      .filter(note => note.type.startsWith('h'))
      .map((note, index) => ({
        id: `heading-${note.id}`,
        type: 'concept',
        position: { 
          x: (index % 3) * 200 + 100, 
          y: Math.floor(index / 3) * 150 + 100 
        },
        data: { 
          label: note.content.text || 'Untitled',
          content: `From ${note.type}`
        },
      }))

    setNodes((nds) => [...nds, ...headingNodes])
  }

  const handleExportPNG = () => {
    // TODO: Implement PNG export
    console.log('Exporting as PNG...')
  }

  const handleExportSVG = () => {
    // TODO: Implement SVG export
    console.log('Exporting as SVG...')
  }

  const handleImport = () => {
    // TODO: Implement import
    console.log('Importing concept map...')
  }

  const handleSave = () => {
    const conceptMap = {
      nodes: nodes.map(node => ({
        id: node.id,
        type: node.type,
        position: node.position,
        data: node.data
      })),
      edges: edges.map(edge => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: edge.type,
        label: edge.label
      }))
    }

    updateProject(project.id, { conceptMap })
  }

  return (
    <div className={cn(
      "h-full flex flex-col",
      isFullscreen && "fixed inset-0 z-50 bg-background"
    )}>
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold">Concept Map</h2>
            <p className="text-muted-foreground">
              {nodes.length} nodes • {edges.length} connections
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleSyncFromNotes}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Sync from Notes
            </Button>
            <Button variant="outline" onClick={handleImport}>
              <Upload className="h-4 w-4 mr-2" />
              Import
            </Button>
            <Button variant="outline" onClick={handleExportPNG}>
              <Download className="h-4 w-4 mr-2" />
              Export PNG
            </Button>
            <Button variant="outline" onClick={handleExportSVG}>
              <Download className="h-4 w-4 mr-2" />
              Export SVG
            </Button>
            <Button variant="outline" onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button onClick={() => setShowAddNode(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Node
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setIsFullscreen(!isFullscreen)}
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>

      {/* ReactFlow Canvas */}
      <div className="flex-1">
        <ReactFlowProvider>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={(_, node) => setSelectedNode(node)}
            nodeTypes={nodeTypes}
            fitView
            attributionPosition="bottom-left"
          >
            <Controls />
            <MiniMap />
            <Background variant="dots" gap={12} size={1} />
          </ReactFlow>
        </ReactFlowProvider>
      </div>

      {/* Node Properties Panel */}
      {selectedNode && (
        <motion.div
          initial={{ x: 320 }}
          animate={{ x: 0 }}
          className="w-80 border-l border-border bg-background/95 backdrop-blur"
        >
          <div className="p-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Node Properties</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Label</label>
                  <Input
                    value={selectedNode.data.label}
                    onChange={(e) => handleUpdateNode(selectedNode.id, { label: e.target.value })}
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Content</label>
                  <Textarea
                    value={selectedNode.data.content || ''}
                    onChange={(e) => handleUpdateNode(selectedNode.id, { content: e.target.value })}
                    className="mt-1"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteNode(selectedNode.id)}
                  >
                    <Trash2 className="h-3 w-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      )}

      {/* Add Node Dialog */}
      <Dialog open={showAddNode} onOpenChange={setShowAddNode}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Node</DialogTitle>
            <DialogDescription>
              Create a new concept node in your map.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Label</label>
              <Input
                placeholder="Enter node label..."
                value={newNode.label}
                onChange={(e) => setNewNode(prev => ({ ...prev, label: e.target.value }))}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Content (optional)</label>
              <Textarea
                placeholder="Enter additional content..."
                value={newNode.content}
                onChange={(e) => setNewNode(prev => ({ ...prev, content: e.target.value }))}
                className="mt-1"
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowAddNode(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddNode}>
                Add Node
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
