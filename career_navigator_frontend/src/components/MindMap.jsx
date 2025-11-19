import React from 'react';
import CytoscapeComponent from 'react-cytoscapejs';

/** PUBLIC_INTERFACE
 * MindMap renders a Cytoscape graph of the roadmap.
 */
export default function MindMap({ elements }) {
  const layout = { name: 'breadthfirst', directed: true, padding: 20, spacingFactor: 1.2 };
  const stylesheet = [
    {
      selector: 'node',
      style: {
        'background-color': '#374151',
        'label': 'data(label)',
        'color': '#111827',
        'text-wrap': 'wrap',
        'text-max-width': 140,
        'text-valign': 'center',
        'text-halign': 'center',
        'font-size': 12,
        'width': 'label',
        'height': 'label',
        'padding': '8px',
        'border-width': 1,
        'border-color': '#E5E7EB',
        'shape': 'round-rectangle'
      }
    },
    {
      selector: 'node.branch',
      style: {
        'background-color': '#9CA3AF',
        'color': '#111827',
        'font-weight': 600
      }
    },
    {
      selector: 'edge',
      style: {
        'width': 2,
        'line-color': '#E5E7EB',
        'target-arrow-color': '#E5E7EB',
        'target-arrow-shape': 'triangle'
      }
    }
  ];

  return (
    <div className="card" style={{height: '520px'}}>
      <div className="section-title">Career Roadmap</div>
      <div style={{height:'460px'}}>
        <CytoscapeComponent
          elements={elements}
          style={{ width: '100%', height: '100%' }}
          layout={layout}
          stylesheet={stylesheet}
          cy={(cy) => {
            cy.on('tap', 'node', (evt) => {
              const n = evt.target;
              if (n.id() !== 'you' && n.id() !== 'target') {
                // basic focus animation
                cy.nodes().removeClass('focused');
                n.addClass('focused');
              }
            });
          }}
        />
      </div>
    </div>
  );
}
