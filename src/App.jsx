import React, { useState, useEffect } from 'react';
import { 
  Search, FileText, CheckCircle, Folder, Terminal, 
  ArrowRight, ChevronRight, ChevronDown, Copy, Check, 
  Zap, Brain, Code, FolderTree, Layers, Clock, Target, RefreshCw 
} from 'lucide-react';

// ============================================
// Subcomponents
// ============================================

const ContextMeter = ({ level = 35 }) => {
  const getColor = () => {
    if (level < 40) return '#10b981';
    if (level < 60) return '#f59e0b';
    return '#ef4444';
  };
  
  const getMessage = () => {
    if (level < 40) return 'Safe zone - continue working';
    if (level < 60) return 'Consider clearing soon';
    return 'Stop! Save state & new session';
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={{ fontSize: 13, color: '#94a3b8' }}>Context Usage</span>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 600, color: getColor() }}>{level}%</span>
      </div>
      <div style={{ height: 8, background: 'rgba(255,255,255,0.05)', borderRadius: 4, overflow: 'visible', position: 'relative' }}>
        <div style={{ 
          height: '100%', borderRadius: 4, transition: 'width 0.5s ease',
          width: `${level}%`,
          background: `linear-gradient(90deg, ${getColor()}dd, ${getColor()})`
        }} />
        <div style={{ position: 'absolute', top: -4, left: '40%', width: 2, height: 16, background: 'rgba(255,255,255,0.2)', borderRadius: 1 }} />
        <div style={{ position: 'absolute', top: -4, left: '60%', width: 2, height: 16, background: 'rgba(255,255,255,0.2)', borderRadius: 1 }} />
      </div>
      <div style={{ fontSize: 12, marginTop: 8, fontWeight: 500, color: getColor() }}>
        {getMessage()}
      </div>
    </div>
  );
};

const CodeBlock = ({ code, language = 'bash' }) => {
  const [copied, setCopied] = useState(false);
  
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div style={{ background: '#0d1117', borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <span style={{ fontSize: 11, color: '#64748b', textTransform: 'uppercase', letterSpacing: 0.5 }}>{language}</span>
        <button onClick={handleCopy} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 8px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4, color: copied ? '#10b981' : '#64748b', fontFamily: 'inherit', fontSize: 11, cursor: 'pointer', transition: 'all 0.2s' }}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre style={{ padding: 16, margin: 0, overflowX: 'auto' }}>
        <code style={{ fontFamily: 'JetBrains Mono, Consolas, monospace', fontSize: 12, color: '#e2e8f0', lineHeight: 1.6 }}>{code}</code>
      </pre>
    </div>
  );
};

const PhaseCard = ({ phase, icon: Icon, title, color, description, inputs, outputs, actions, isActive, onClick }) => {
  return (
    <div 
      onClick={onClick}
      style={{ 
        background: isActive ? `linear-gradient(135deg, ${color}14, transparent)` : 'rgba(255,255,255,0.02)',
        border: `1px solid ${isActive ? color : 'rgba(255,255,255,0.06)'}`,
        borderRadius: 12, padding: 20, cursor: 'pointer', transition: 'all 0.3s', marginBottom: 12
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ width: 44, height: 44, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: color, color: 'white', flexShrink: 0 }}>
          <Icon size={24} />
        </div>
        <div style={{ flex: 1 }}>
          <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 1.5, color: '#64748b' }}>Phase {phase}</span>
          <h3 style={{ fontSize: 18, fontWeight: 600, color: '#fff', margin: 0 }}>{title}</h3>
        </div>
        <ChevronRight size={20} style={{ color: '#475569', transition: 'transform 0.3s', transform: isActive ? 'rotate(90deg)' : 'none' }} />
      </div>
      
      {isActive && (
        <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.06)', animation: 'fadeIn 0.3s ease' }}>
          <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>{description}</p>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 200, padding: '12px 16px', background: 'rgba(0,0,0,0.2)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.04)' }}>
              <span style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', letterSpacing: 1, color: '#64748b', marginBottom: 4 }}>Input</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#e2e8f0' }}>{inputs}</span>
            </div>
            <ArrowRight size={16} style={{ color: '#475569', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 200, padding: '12px 16px', background: 'rgba(0,0,0,0.2)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.04)' }}>
              <span style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', letterSpacing: 1, color: '#64748b', marginBottom: 4 }}>Output</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#e2e8f0' }}>{outputs}</span>
            </div>
          </div>
          
          <div style={{ background: 'rgba(0,0,0,0.15)', borderRadius: 8, padding: 16 }}>
            <span style={{ display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1, color: '#64748b', marginBottom: 12 }}>Actions</span>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {actions.map((action, i) => (
                <li key={i} style={{ fontSize: 13, color: '#94a3b8', padding: '4px 0 4px 20px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color }}>→</span>
                  {action}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

const CommandCard = ({ command, description, example }) => {
  const [expanded, setExpanded] = useState(false);
  
  return (
    <div onClick={() => setExpanded(!expanded)} style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 8, marginBottom: 8, cursor: 'pointer', overflow: 'hidden', transition: 'all 0.2s' }}>
      <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <code style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: '#10b981', background: 'rgba(16, 185, 129, 0.1)', padding: '4px 10px', borderRadius: 4, whiteSpace: 'nowrap' }}>{command}</code>
        <span style={{ flex: 1, fontSize: 13, color: '#94a3b8' }}>{description}</span>
        <ChevronDown size={16} style={{ color: '#475569', transition: 'transform 0.2s', transform: expanded ? 'rotate(180deg)' : 'none' }} />
      </div>
      {expanded && (
        <div style={{ padding: '0 16px 16px' }} onClick={(e) => e.stopPropagation()}>
          <CodeBlock code={example} language="bash" />
        </div>
      )}
    </div>
  );
};

const DirectoryTree = () => {
  const [expanded, setExpanded] = useState({ project: true, thoughts: true, shared: true });
  const toggle = (key) => setExpanded(prev => ({ ...prev, [key]: !prev[key] }));
  
  const TreeItem = ({ children, indent = 0, isFolder, color, comment, onClick, isExpanded }) => (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', paddingLeft: 12 + indent * 24, borderRadius: 6, cursor: onClick ? 'pointer' : 'default', fontFamily: 'JetBrains Mono, monospace', fontSize: 13, transition: 'background 0.2s' }}>
      {isFolder && (isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />)}
      {isFolder ? <Folder size={16} style={{ color: color || '#f59e0b' }} /> : <FileText size={16} style={{ color: color || '#3b82f6' }} />}
      <span style={{ color: '#e2e8f0' }}>{children}</span>
      {comment && <span style={{ marginLeft: 'auto', color: '#475569', fontSize: 11 }}>{comment}</span>}
    </div>
  );

  return (
    <div>
      <TreeItem isFolder color="#e2e8f0" onClick={() => toggle('project')} isExpanded={expanded.project}>project/</TreeItem>
      {expanded.project && (
        <>
          <TreeItem indent={1} color="#3b82f6" comment="# Project onboarding">CLAUDE.md</TreeItem>
          <TreeItem indent={1} isFolder color="#8b5cf6" onClick={() => toggle('thoughts')} isExpanded={expanded.thoughts}>thoughts/</TreeItem>
          {expanded.thoughts && (
            <>
              <TreeItem indent={2} isFolder color="#10b981" onClick={() => toggle('shared')} isExpanded={expanded.shared} comment="# Committed">shared/</TreeItem>
              {expanded.shared && (
                <>
                  <TreeItem indent={3} isFolder comment="# Codebase research">research/</TreeItem>
                  <TreeItem indent={3} isFolder comment="# Implementation plans">plans/</TreeItem>
                </>
              )}
              <TreeItem indent={2} isFolder color="#64748b" comment="# Gitignored">local/</TreeItem>
            </>
          )}
        </>
      )}
    </div>
  );
};

const WorkflowViz = ({ activePhase, setActivePhase }) => {
  const phases = [
    { id: 1, name: 'Research', icon: Search, color: '#8b5cf6' },
    { id: 2, name: 'Plan', icon: FileText, color: '#3b82f6' },
    { id: 3, name: 'Implement', icon: Code, color: '#10b981' },
    { id: 4, name: 'Validate', icon: CheckCircle, color: '#f59e0b' },
  ];

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, padding: '40px 20px', background: 'rgba(255,255,255,0.02)', borderRadius: 16, border: '1px solid rgba(255,255,255,0.06)', marginBottom: 32, overflowX: 'auto' }}>
      {phases.map((phase, index) => (
        <React.Fragment key={phase.id}>
          <div onClick={() => setActivePhase(phase.id)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, cursor: 'pointer', transition: 'transform 0.2s' }}>
            <div style={{ 
              width: 56, height: 56, borderRadius: '50%', 
              background: activePhase === phase.id ? phase.color : 'rgba(255,255,255,0.05)',
              border: `2px solid ${phase.color}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: activePhase === phase.id ? 'white' : phase.color,
              boxShadow: activePhase === phase.id ? `0 0 30px ${phase.color}50` : 'none',
              transition: 'all 0.3s'
            }}>
              <phase.icon size={20} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 500, color: activePhase === phase.id ? phase.color : '#94a3b8' }}>{phase.name}</span>
          </div>
          {index < phases.length - 1 && (
            <div style={{ color: '#334155', margin: '0 20px' }}><ArrowRight size={16} /></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

const NavTab = ({ id, icon: Icon, label, activeTab, setActiveTab }) => (
  <button onClick={() => setActiveTab(id)} style={{
    padding: '12px 20px', border: activeTab === id ? '1px solid rgba(139, 92, 246, 0.3)' : '1px solid transparent',
    background: activeTab === id ? 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2))' : 'transparent',
    color: activeTab === id ? '#fff' : '#64748b', fontFamily: 'inherit', fontSize: 14, fontWeight: 500,
    cursor: 'pointer', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 8, transition: 'all 0.2s'
  }}>
    <Icon size={16} />{label}
  </button>
);

const DecisionCard = ({ icon: Icon, title, desc, phasesUsed, gradient }) => (
  <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 12, padding: 20, textAlign: 'center' }}>
    <div style={{ width: 48, height: 48, margin: '0 auto 12px', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: gradient }}>
      <Icon size={24} color="white" />
    </div>
    <div style={{ fontSize: 14, fontWeight: 600, color: '#e2e8f0', marginBottom: 8 }}>{title}</div>
    <div style={{ fontSize: 12, color: '#64748b', lineHeight: 1.5, minHeight: 36 }}>{desc}</div>
    <div style={{ marginTop: 12, display: 'flex', justifyContent: 'center', gap: 4 }}>
      {phasesUsed.map(p => (
        <span key={p.label} style={{ padding: '4px 8px', borderRadius: 4, fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, background: p.skip ? 'rgba(100, 116, 139, 0.2)' : p.bg, color: p.skip ? '#94a3b8' : p.color, textDecoration: p.skip ? 'line-through' : 'none' }}>{p.label}</span>
      ))}
    </div>
  </div>
);

// ============================================
// Main App Component
// ============================================

export default function App() {
  const [activeTab, setActiveTab] = useState('workflow');
  const [activePhase, setActivePhase] = useState(1);
  const [contextLevel, setContextLevel] = useState(35);
  const [animateContext, setAnimateContext] = useState(false);

  useEffect(() => {
    if (animateContext) {
      const interval = setInterval(() => {
        setContextLevel(prev => {
          if (prev >= 75) { setAnimateContext(false); return 35; }
          return prev + 5;
        });
      }, 500);
      return () => clearInterval(interval);
    }
  }, [animateContext]);

  const phases = [
    { phase: 1, icon: Search, title: 'Research', color: '#8b5cf6',
      description: 'Understand the problem and codebase before writing any code. Explore, document, and identify patterns.',
      inputs: 'Problem description or feature request', outputs: 'thoughts/shared/research/YYYY-MM-DD-topic.md',
      actions: ['Explore relevant code paths', 'Document architecture and patterns found', 'Note file locations with line numbers', 'Identify dependencies and constraints', 'Record open questions'] },
    { phase: 2, icon: FileText, title: 'Plan', color: '#3b82f6',
      description: 'Create an actionable implementation plan with phases, success criteria, and verification steps.',
      inputs: 'Research document + requirements', outputs: 'thoughts/shared/plans/YYYY-MM-DD-feature.md',
      actions: ['Define phases with specific deliverables', 'List files to create/modify', 'Specify testable success criteria', 'Identify risks and edge cases', 'Include verification commands'] },
    { phase: 3, icon: Code, title: 'Implement', color: '#10b981',
      description: 'Execute the plan systematically, clearing context between major phases to maintain quality.',
      inputs: 'Plan document', outputs: 'Working code + tests',
      actions: ['Work through plan phases sequentially', 'Run tests/linters after each change', 'Update plan with actual file paths', 'Clear context if approaching 60%', 'Reference plan document to resume'] },
    { phase: 4, icon: CheckCircle, title: 'Validate', color: '#f59e0b',
      description: "Verify the implementation against the plan's success criteria and document any deviations.",
      inputs: 'Plan document + implementation', outputs: 'Validation report or issues list',
      actions: ['Run all specified verification commands', 'Check each success criterion', 'Test edge cases from plan', 'Document any deviations', 'Create follow-up tasks if needed'] }
  ];

  const commands = [
    { command: '/research_codebase', description: 'Deep-dive into codebase architecture', example: '/research_codebase "How does authentication work in this codebase?"' },
    { command: '/create_plan', description: 'Generate implementation plan from research', example: '/create_plan thoughts/shared/research/2025-12-12-auth.md' },
    { command: '/implement_plan', description: 'Execute a plan file step by step', example: '/implement_plan thoughts/shared/plans/2025-12-12-oauth.md' },
    { command: '/validate_plan', description: 'Verify implementation against success criteria', example: '/validate_plan thoughts/shared/plans/2025-12-12-oauth.md' },
    { command: '/commit', description: 'Generate semantic commit message', example: '/commit' },
    { command: '/describe_pr', description: 'Generate pull request description', example: '/describe_pr' },
  ];

  const agents = [
    { name: 'codebase-analyzer', desc: 'Understand how current implementation works' },
    { name: 'codebase-locator', desc: 'Find all files related to a task' },
    { name: 'codebase-pattern-finder', desc: 'Discover patterns and conventions' },
    { name: 'thoughts-analyzer', desc: 'Extract insights from thought documents' },
    { name: 'thoughts-locator', desc: 'Find relevant existing research' },
    { name: 'web-search-researcher', desc: 'Research external documentation' },
  ];

  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)', minHeight: '100vh', color: '#e2e8f0' }}>
      
      {/* Header */}
      <header style={{ padding: '24px 32px', borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(0,0,0,0.2)', WebkitAppRegion: 'drag' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 44, height: 44, background: 'linear-gradient(135deg, #8b5cf6, #3b82f6, #10b981)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)' }}>
              <Layers size={22} color="white" />
            </div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0, background: 'linear-gradient(135deg, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>RPIV Dashboard</h1>
              <span style={{ fontSize: 11, color: '#64748b', textTransform: 'uppercase', letterSpacing: 2 }}>Context Engineering Framework</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', background: 'rgba(139, 92, 246, 0.15)', border: '1px solid rgba(139, 92, 246, 0.3)', borderRadius: 20, fontSize: 12, color: '#a78bfa', WebkitAppRegion: 'no-drag' }}>
            <Zap size={12} />by HumanLayer
          </div>
        </div>
      </header>
      
      {/* Navigation */}
      <nav style={{ display: 'flex', gap: 4, padding: '12px 32px', background: 'rgba(0,0,0,0.1)', borderBottom: '1px solid rgba(255,255,255,0.04)', maxWidth: 1464, margin: '0 auto' }}>
        <NavTab id="workflow" icon={RefreshCw} label="Workflow" activeTab={activeTab} setActiveTab={setActiveTab} />
        <NavTab id="tools" icon={Terminal} label="Commands & Agents" activeTab={activeTab} setActiveTab={setActiveTab} />
        <NavTab id="structure" icon={FolderTree} label="Project Structure" activeTab={activeTab} setActiveTab={setActiveTab} />
      </nav>
      
      {/* Content */}
      <main style={{ maxWidth: 1400, margin: '0 auto', padding: '24px 32px', minHeight: 'calc(100vh - 140px)', overflowY: 'auto' }}>
        {activeTab === 'workflow' && (
          <>
            <section style={{ marginBottom: 40 }}>
              <div style={{ marginBottom: 20 }}>
                <h2 style={{ fontSize: 18, fontWeight: 600, color: '#fff', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 10 }}><Brain size={18} />The Four Phases</h2>
                <p style={{ color: '#64748b', fontSize: 13 }}>Click any phase to explore its details. Clear context between phases to maintain quality.</p>
              </div>
              <WorkflowViz activePhase={activePhase} setActivePhase={setActivePhase} />
              {phases.map((phase) => (
                <PhaseCard key={phase.phase} {...phase} isActive={activePhase === phase.phase} onClick={() => setActivePhase(activePhase === phase.phase ? null : phase.phase)} />
              ))}
            </section>
            
            <section style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24 }}>
              <div style={{ marginBottom: 20 }}>
                <h2 style={{ fontSize: 18, fontWeight: 600, color: '#fff', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 10 }}><Clock size={18} />Context Management</h2>
                <p style={{ color: '#64748b', fontSize: 13 }}>Monitor context usage and know when to start a fresh session.</p>
              </div>
              <ContextMeter level={contextLevel} />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                {[{ t: '< 40%', c: '#10b981', l: 'Continue working' }, { t: '40-60%', c: '#f59e0b', l: 'Consider clearing soon' }, { t: '> 60%', c: '#ef4444', l: 'Stop, save state, new session' }].map(a => (
                  <div key={a.t} style={{ padding: 14, background: 'rgba(0,0,0,0.2)', borderRadius: 8, textAlign: 'center' }}>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 600, marginBottom: 4, color: a.c }}>{a.t}</div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>{a.l}</div>
                  </div>
                ))}
              </div>
              <button onClick={() => setAnimateContext(true)} disabled={animateContext} style={{ marginTop: 16, width: '100%', padding: 12, background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2))', border: '1px solid rgba(139, 92, 246, 0.3)', borderRadius: 8, color: '#a78bfa', fontFamily: 'inherit', fontSize: 13, fontWeight: 500, cursor: animateContext ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: animateContext ? 0.7 : 1 }}>
                <RefreshCw size={14} className={animateContext ? 'animate-spin' : ''} />{animateContext ? 'Simulating...' : 'Simulate Context Growth'}
              </button>
            </section>
          </>
        )}
        
        {activeTab === 'tools' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
            <section style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24 }}>
              <div style={{ marginBottom: 20 }}>
                <h2 style={{ fontSize: 18, fontWeight: 600, color: '#fff', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 10 }}><Terminal size={18} />Slash Commands</h2>
                <p style={{ color: '#64748b', fontSize: 13 }}>Core commands for the RPIV workflow. Click to expand.</p>
              </div>
              {commands.map((cmd) => <CommandCard key={cmd.command} {...cmd} />)}
            </section>
            <section style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24 }}>
              <div style={{ marginBottom: 20 }}>
                <h2 style={{ fontSize: 18, fontWeight: 600, color: '#fff', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 10 }}><Brain size={18} />Specialized Agents</h2>
                <p style={{ color: '#64748b', fontSize: 13 }}>Sub-agents spawned during research and planning.</p>
              </div>
              {agents.map((agent) => (
                <div key={agent.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'rgba(0,0,0,0.2)', borderRadius: 8, marginBottom: 8 }}>
                  <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Zap size={16} color="white" /></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#e2e8f0', marginBottom: 2 }}>{agent.name}</div>
                    <div style={{ fontSize: 12, color: '#64748b' }}>{agent.desc}</div>
                  </div>
                </div>
              ))}
            </section>
          </div>
        )}
        
        {activeTab === 'structure' && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              <section style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24 }}>
                <div style={{ marginBottom: 20 }}>
                  <h2 style={{ fontSize: 18, fontWeight: 600, color: '#fff', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 10 }}><FolderTree size={18} />Directory Structure</h2>
                  <p style={{ color: '#64748b', fontSize: 13 }}>How to organize your project for RPIV workflow.</p>
                </div>
                <DirectoryTree />
                <div style={{ marginTop: 20 }}>
                  <h4 style={{ fontSize: 12, color: '#94a3b8', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 }}>Initialize with:</h4>
                  <CodeBlock code={`mkdir -p thoughts/shared/{plans,research} thoughts/local\necho "thoughts/local/" >> .gitignore`} language="bash" />
                </div>
              </section>
              <section style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24 }}>
                <div style={{ marginBottom: 20 }}>
                  <h2 style={{ fontSize: 18, fontWeight: 600, color: '#fff', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 10 }}><FileText size={18} />CLAUDE.md Template</h2>
                  <p style={{ color: '#64748b', fontSize: 13 }}>Add to your project's CLAUDE.md.</p>
                </div>
                <CodeBlock code={`# Project Name

## Why
[Brief context on project purpose]

## What
- Tech stack and structure
- Key directories and their purpose

## How
- Run tests: \`npm test\`
- Type check: \`npm run typecheck\`

## Workflow
- Use RPIV for complex tasks
- Save research to thoughts/shared/research/
- Save plans to thoughts/shared/plans/
- Clear context between phases`} language="markdown" />
              </section>
            </div>
            
            <section style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24, marginTop: 24 }}>
              <div style={{ marginBottom: 20 }}>
                <h2 style={{ fontSize: 18, fontWeight: 600, color: '#fff', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 10 }}><Target size={18} />When to Use Each Variant</h2>
                <p style={{ color: '#64748b', fontSize: 13 }}>Not every task needs the full RPIV workflow.</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                <DecisionCard icon={Layers} title="Full RPIV" desc="New features, complex bugs, architectural changes" gradient="linear-gradient(135deg, #8b5cf6, #3b82f6)" phasesUsed={[{ label: 'R', bg: 'rgba(139, 92, 246, 0.2)', color: '#a78bfa' }, { label: 'P', bg: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa' }, { label: 'I', bg: 'rgba(16, 185, 129, 0.2)', color: '#34d399' }, { label: 'V', bg: 'rgba(245, 158, 11, 0.2)', color: '#fbbf24' }]} />
                <DecisionCard icon={FileText} title="PIV Only" desc="Well-understood changes, existing research" gradient="linear-gradient(135deg, #3b82f6, #10b981)" phasesUsed={[{ label: 'R', skip: true }, { label: 'P', bg: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa' }, { label: 'I', bg: 'rgba(16, 185, 129, 0.2)', color: '#34d399' }, { label: 'V', bg: 'rgba(245, 158, 11, 0.2)', color: '#fbbf24' }]} />
                <DecisionCard icon={Code} title="RIV Only" desc="Single-file changes, isolated fixes" gradient="linear-gradient(135deg, #10b981, #f59e0b)" phasesUsed={[{ label: 'R', bg: 'rgba(139, 92, 246, 0.2)', color: '#a78bfa' }, { label: 'P', skip: true }, { label: 'I', bg: 'rgba(16, 185, 129, 0.2)', color: '#34d399' }, { label: 'V', bg: 'rgba(245, 158, 11, 0.2)', color: '#fbbf24' }]} />
                <DecisionCard icon={Zap} title="Direct" desc="Trivial changes, typos, under 20 lines" gradient="linear-gradient(135deg, #64748b, #475569)" phasesUsed={[{ label: 'R', skip: true }, { label: 'P', skip: true }, { label: 'I', bg: 'rgba(16, 185, 129, 0.2)', color: '#34d399' }, { label: 'V', skip: true }]} />
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
