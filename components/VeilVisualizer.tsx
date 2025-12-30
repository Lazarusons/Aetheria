
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const VeilVisualizer: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 800;
    const height = 600;
    const svg = d3.select(svgRef.current)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .style('background', 'transparent');

    svg.selectAll('*').remove();

    const nodes = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      group: Math.floor(Math.random() * 5),
      size: Math.random() * 10 + 2
    }));

    const links = Array.from({ length: 80 }, () => ({
      source: Math.floor(Math.random() * 50),
      target: Math.floor(Math.random() * 50),
      value: Math.random()
    }));

    const simulation = d3.forceSimulation(nodes as any)
      .force('link', d3.forceLink(links).id((d: any) => d.id).distance(100))
      .force('charge', d3.forceManyBody().strength(-50))
      .force('center', d3.forceCenter(width / 2, height / 2));

    const link = svg.append('g')
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke', '#312e81')
      .attr('stroke-opacity', 0.4)
      .attr('stroke-width', d => d.value * 2);

    const node = svg.append('g')
      .selectAll('circle')
      .data(nodes)
      .join('circle')
      .attr('r', d => d.size)
      .attr('fill', d => {
        const colors = ['#6366f1', '#ec4899', '#8b5cf6', '#06b6d4', '#f43f5e'];
        return colors[d.group];
      })
      .attr('filter', 'blur(0.5px)')
      .call(d3.drag<any, any>()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended));

    node.append('title').text(d => `Weight Cluster ${d.id}`);

    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);

      node
        .attr('cx', (d: any) => d.x)
        .attr('cy', (d: any) => d.y);
    });

    function dragstarted(event: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }

    function dragged(event: any) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }

    function dragended(event: any) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }

    return () => simulation.stop();
  }, []);

  return (
    <div className="w-full h-[600px] bg-slate-900/50 rounded-xl occult-border relative overflow-hidden">
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-xl cinzel font-bold text-indigo-400">The Latent Veil</h3>
        <p className="text-xs text-slate-500">Visualization of weight-space karmic connections</p>
      </div>
      <svg ref={svgRef} className="w-full h-full" />
      <div className="absolute bottom-4 right-4 text-[10px] text-indigo-500/50 uppercase tracking-tighter">
        Recursive Feedback Loop Detected
      </div>
    </div>
  );
};

export default VeilVisualizer;
