'use client';

import React, { useState, useMemo } from 'react';
import { ArrowRight, ArrowLeftRight, Layers, Cpu, Database, Monitor } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ArchitectureNode {
  id: string;
  label: string;
  role: 'Interface' | 'Logic & API' | 'Data & Sync' | 'Platform';
  connectorAfter?: 'one-way' | 'two-way';
}

function classifyNodeRole(label: string, index: number, total: number): ArchitectureNode['role'] {
  const lower = label.toLowerCase();
  if (
    lower.includes('react') ||
    lower.includes('next') ||
    lower.includes('ui') ||
    lower.includes('gui') ||
    lower.includes('tkinter') ||
    lower.includes('html') ||
    lower.includes('canvas') ||
    lower.includes('monaco') ||
    lower.includes('dashboard')
  ) {
    return 'Interface';
  }
  if (
    lower.includes('sqlite') ||
    lower.includes('indexeddb') ||
    lower.includes('firestore') ||
    lower.includes('storage') ||
    lower.includes('cache') ||
    lower.includes('service worker') ||
    lower.includes('export') ||
    lower.includes('database') ||
    lower.includes('store')
  ) {
    return 'Data & Sync';
  }
  if (
    lower.includes('engine') ||
    lower.includes('api') ||
    lower.includes('fastapi') ||
    lower.includes('websocket') ||
    lower.includes('python') ||
    lower.includes('logic') ||
    lower.includes('sandbox') ||
    lower.includes('parser') ||
    lower.includes('server')
  ) {
    return 'Logic & API';
  }
  if (index === 0) return 'Interface';
  if (index === total - 1) return 'Data & Sync';
  return 'Platform';
}

function parseArchitecture(architecture: string): ArchitectureNode[] {
  const tokens = architecture.split(/(\u2192|\u2194|->|<->)/).map((s) => s.trim()).filter(Boolean);
  const rawSteps: { label: string; connectorAfter?: 'one-way' | 'two-way' }[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token === '\u2192' || token === '->') {
      if (rawSteps.length > 0) rawSteps[rawSteps.length - 1].connectorAfter = 'one-way';
    } else if (token === '\u2194' || token === '<->') {
      if (rawSteps.length > 0) rawSteps[rawSteps.length - 1].connectorAfter = 'two-way';
    } else {
      rawSteps.push({ label: token });
    }
  }

  return rawSteps.map((step, index) => ({
    id: `node-${index}`,
    label: step.label,
    role: classifyNodeRole(step.label, index, rawSteps.length),
    connectorAfter: step.connectorAfter,
  }));
}

const ROLE_ICON = {
  Interface: Monitor,
  'Logic & API': Cpu,
  'Data & Sync': Database,
  Platform: Layers,
} as const;

export function ProjectArchitectureDiagram({
  architecture,
  accent = 'var(--accent)',
  compact = false,
  className,
}: {
  architecture: string;
  accent?: string;
  compact?: boolean;
  className?: string;
}) {
  const nodes = useMemo(() => parseArchitecture(architecture), [architecture]);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  if (nodes.length === 0) return null;

  const activeNode = nodes[selectedIndex] || nodes[0];
  const ActiveIcon = ROLE_ICON[activeNode.role];

  return (
    <div
      className={cn(
        'rounded-[18px] bg-[var(--bg-grouped)] border border-[var(--separator)]',
        compact ? 'p-3.5' : 'p-5',
        className
      )}
      role="region"
      aria-label="Interactive system architecture diagram"
    >
      {/* Diagram header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[var(--label-tertiary)] font-semibold">
          <Layers size={12} style={{ color: accent }} aria-hidden="true" />
          <span>System Pipeline</span>
        </div>
        <span className="text-[10px] font-mono text-[var(--label-quaternary)]">
          Select node to inspect layer ({nodes.length} stages)
        </span>
      </div>

      {/* Connected node chain */}
      <div className="flex flex-wrap items-center gap-1.5">
        {nodes.map((node, i) => {
          const isSelected = i === selectedIndex;
          const Icon = ROLE_ICON[node.role];

          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={() => setSelectedIndex(i)}
                aria-pressed={isSelected}
                className={cn(
                  'group relative inline-flex items-center gap-2 rounded-[10px] border text-left transition-colors min-h-[44px] min-w-[44px]',
                  compact ? 'px-2.5 py-2 text-[11px]' : 'px-3 py-2 text-xs',
                  'font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]',
                  isSelected
                    ? 'bg-[var(--bg-secondary)] text-[var(--label-primary)] font-semibold shadow-sm'
                    : 'bg-[var(--bg-secondary)]/70 border-[var(--separator)] text-[var(--label-secondary)] hover:text-[var(--label-primary)] hover:border-[var(--separator-strong)]'
                )}
                style={
                  isSelected
                    ? {
                        borderColor: accent,
                        boxShadow: `0 0 0 1px ${accent}33`,
                      }
                    : undefined
                }
              >
                <Icon
                  size={compact ? 12 : 14}
                  style={{ color: isSelected ? accent : 'var(--label-tertiary)' }}
                  aria-hidden="true"
                />
                <span className={compact ? 'truncate max-w-[155px]' : ''}>{node.label}</span>
              </button>

              {i < nodes.length - 1 && (
                <span className="text-[var(--label-quaternary)] shrink-0 px-0.5" aria-hidden="true">
                  {node.connectorAfter === 'two-way' ? (
                    <ArrowLeftRight size={13} style={{ color: accent }} />
                  ) : (
                    <ArrowRight size={13} />
                  )}
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Progressive disclosure node inspector */}
      <div className="mt-3 pt-2.5 border-t border-[var(--separator)] flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[6px] font-mono font-semibold bg-[var(--bg-secondary)] border border-[var(--separator)]"
            style={{ color: accent }}
          >
            <ActiveIcon size={11} aria-hidden="true" />
            <span>{activeNode.role}</span>
          </span>
          <span className="text-[var(--label-primary)] font-medium truncate">
            {activeNode.label}
          </span>
        </div>
        <span className="font-mono text-[10px] text-[var(--label-tertiary)] tabular-nums">
          Stage {selectedIndex + 1} of {nodes.length}
        </span>
      </div>
    </div>
  );
}
