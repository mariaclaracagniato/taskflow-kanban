import { useState, useRef } from "react";
import {
  Plus, Pencil, Trash2, X, Search, Calendar,
  CheckCircle2, Inbox, ArrowRight, Layers, CheckCheck,
} from "lucide-react";

const COLUMNS = [
  { id: "todo", label: "A Fazer", color: "#6C63FF" },
  { id: "doing", label: "Em Andamento", color: "#F59E0B" },
  { id: "done", label: "Concluído", color: "#10B981" },
];

const PRIORITIES = {
  alta: { label: "Alta", color: "#EF4444" },
  media: { label: "Média", color: "#F59E0B" },
  baixa: { label: "Baixa", color: "#10B981" },
};

const initialTasks = [
  { id: 1, title: "Criar layout do site", description: "Wireframe e protótipo no Figma", column: "todo", priority: "alta", createdAt: new Date().toLocaleDateString("pt-BR") },
  { id: 2, title: "Desenvolver API REST", description: "Endpoints de usuários e autenticação", column: "doing", priority: "alta", createdAt: new Date().toLocaleDateString("pt-BR") },
  { id: 3, title: "Configurar banco de dados", description: "Modelagem e migrations iniciais", column: "done", priority: "media", createdAt: new Date().toLocaleDateString("pt-BR") },
  { id: 4, title: "Escrever testes unitários", description: "Cobertura mínima de 80%", column: "todo", priority: "media", createdAt: new Date().toLocaleDateString("pt-BR") },
  { id: 5, title: "Deploy na AWS", description: "Configurar EC2 e S3", column: "todo", priority: "baixa", createdAt: new Date().toLocaleDateString("pt-BR") },
];

let nextId = 6;

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [draggingId, setDraggingId] = useState(null);
  const [dragOverCol, setDragOverCol] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("todas");
  const [form, setForm] = useState({ title: "", description: "", priority: "media", column: "todo" });
  const [toast, setToast] = useState(null);
  const dragTask = useRef(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const openModal = (task = null) => {
    if (task) {
      setEditingTask(task);
      setForm({ title: task.title, description: task.description, priority: task.priority, column: task.column });
    } else {
      setEditingTask(null);
      setForm({ title: "", description: "", priority: "media", column: "todo" });
    }
    setShowModal(true);
  };

  const closeModal = () => { setShowModal(false); setEditingTask(null); };

  const saveTask = () => {
    if (!form.title.trim()) return;
    if (editingTask) {
      setTasks(prev => prev.map(t => t.id === editingTask.id ? { ...t, ...form } : t));
      showToast("Tarefa atualizada!");
    } else {
      setTasks(prev => [...prev, { id: nextId++, ...form, createdAt: new Date().toLocaleDateString("pt-BR") }]);
      showToast("Tarefa criada!");
    }
    closeModal();
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    showToast("Tarefa removida.", "error");
  };

  const moveTask = (taskId, toCol) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, column: toCol } : t));
  };

  // Drag
  const onDragStart = (e, id) => { setDraggingId(id); dragTask.current = id; };
  const onDragOver = (e, colId) => { e.preventDefault(); setDragOverCol(colId); };
  const onDrop = (e, colId) => {
    e.preventDefault();
    if (dragTask.current) moveTask(dragTask.current, colId);
    setDraggingId(null); setDragOverCol(null); dragTask.current = null;
  };

  const filtered = tasks.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase());
    const matchPriority = filterPriority === "todas" || t.priority === filterPriority;
    return matchSearch && matchPriority;
  });

  const getColTasks = (colId) => filtered.filter(t => t.column === colId);
  const total = tasks.length;
  const done = tasks.filter(t => t.column === "done").length;
  const progress = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div style={styles.root}>
      {/* Background */}
      <div style={styles.bgDecor1} />
      <div style={styles.bgDecor2} />

      {/* Toast */}
      {toast && (
        <div style={{ ...styles.toast, background: toast.type === "error" ? "#EF4444" : "#10B981" }}>
          <span style={styles.toastIcon}>
            {toast.type === "error" ? <Trash2 size={15} /> : <CheckCircle2 size={15} />}
          </span>
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.logo}><Layers size={32} strokeWidth={1.5} /></div>
          <div>
            <h1 style={styles.title}>TaskFlow</h1>
            <p style={styles.subtitle}>Gerenciador de Tarefas Kanban</p>
          </div>
        </div>
        <div style={styles.headerRight}>
          <div style={styles.progressArea}>
            <span style={styles.progressLabel}>{done}/{total} concluídas · {progress}%</span>
            <div style={styles.progressBar}>
              <div style={{ ...styles.progressFill, width: `${progress}%` }} />
            </div>
          </div>
          <button style={styles.btnPrimary} onClick={() => openModal()}>
            <Plus size={16} strokeWidth={2.5} style={{ marginRight: 6, verticalAlign: "middle" }} />
            Nova Tarefa
          </button>
        </div>
      </header>

      {/* Filters */}
      <div style={styles.filters}>
        <div style={styles.searchWrapper}>
          <Search size={15} style={styles.searchIcon} />
          <input
            style={styles.search}
            placeholder="Buscar tarefa..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div style={styles.filterGroup}>
          {["todas", "alta", "media", "baixa"].map(p => (
            <button
              key={p}
              onClick={() => setFilterPriority(p)}
              style={{ ...styles.filterBtn, ...(filterPriority === p ? styles.filterBtnActive : {}) }}
            >
              {p === "todas" ? "Todas" : PRIORITIES[p].label}
            </button>
          ))}
        </div>
      </div>

      {/* Board */}
      <div style={styles.board}>
        {COLUMNS.map(col => {
          const colTasks = getColTasks(col.id);
          const isOver = dragOverCol === col.id;
          return (
            <div
              key={col.id}
              style={{ ...styles.column, ...(isOver ? styles.columnOver : {}) }}
              onDragOver={e => onDragOver(e, col.id)}
              onDrop={e => onDrop(e, col.id)}
            >
              <div style={styles.colHeader}>
                <div style={{ ...styles.colDot, background: col.color }} />
                <span style={styles.colTitle}>{col.label}</span>
                <span style={{ ...styles.colCount, background: col.color + "22", color: col.color }}>{colTasks.length}</span>
              </div>

              <div style={styles.cardList}>
                {colTasks.map(task => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={e => onDragStart(e, task.id)}
                    onDragEnd={() => { setDraggingId(null); setDragOverCol(null); }}
                    style={{ ...styles.card, opacity: draggingId === task.id ? 0.4 : 1 }}
                  >
                    <div style={styles.cardTop}>
                      <span style={{ ...styles.badge, background: PRIORITIES[task.priority].color + "22", color: PRIORITIES[task.priority].color }}>
                        {PRIORITIES[task.priority].label}
                      </span>
                      <div style={styles.cardActions}>
                        <button style={styles.iconBtn} onClick={() => openModal(task)} title="Editar">
                          <Pencil size={13} />
                        </button>
                        <button style={{ ...styles.iconBtn, ...styles.iconBtnDelete }} onClick={() => deleteTask(task.id)} title="Excluir">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                    <p style={styles.cardTitle}>{task.title}</p>
                    {task.description && <p style={styles.cardDesc}>{task.description}</p>}
                    <div style={styles.cardFooter}>
                      <span style={styles.cardDate}>
                        <Calendar size={11} style={{ marginRight: 4, verticalAlign: "middle" }} />
                        {task.createdAt}
                      </span>
                      <div style={styles.moveButtons}>
                        {COLUMNS.filter(c => c.id !== col.id).map(c => (
                          <button key={c.id} style={{ ...styles.moveBtn, borderColor: c.color, color: c.color }} onClick={() => moveTask(task.id, c.id)}>
                            <ArrowRight size={10} style={{ marginRight: 3, verticalAlign: "middle" }} />
                            {c.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
                {colTasks.length === 0 && (
                  <div style={styles.emptyCol}>
                    <Inbox size={32} color="#334155" strokeWidth={1.5} />
                    <p style={{ margin: "8px 0 0", color: "#94a3b8", fontSize: 13 }}>Nenhuma tarefa</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {showModal && (
        <div style={styles.overlay} onClick={closeModal}>
          <div style={styles.modal} onClick={e => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>{editingTask ? "Editar Tarefa" : "Nova Tarefa"}</h2>
              <button style={styles.closeBtn} onClick={closeModal}><X size={18} /></button>
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Título *</label>
              <input style={styles.input} value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Ex: Criar tela de login" />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Descrição</label>
              <textarea style={{ ...styles.input, height: 80, resize: "vertical" }} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Detalhes da tarefa..." />
            </div>
            <div style={styles.row}>
              <div style={{ ...styles.field, flex: 1 }}>
                <label style={styles.label}>Prioridade</label>
                <select style={styles.input} value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
                  <option value="alta">Alta</option>
                  <option value="media">Média</option>
                  <option value="baixa">Baixa</option>
                </select>
              </div>
              <div style={{ ...styles.field, flex: 1 }}>
                <label style={styles.label}>Coluna</label>
                <select style={styles.input} value={form.column} onChange={e => setForm(f => ({ ...f, column: e.target.value }))}>
                  {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
              </div>
            </div>
            <div style={styles.modalFooter}>
              <button style={styles.btnSecondary} onClick={closeModal}>Cancelar</button>
              <button style={styles.btnPrimary} onClick={saveTask}>
                {editingTask
                  ? <><Pencil size={14} style={{ marginRight: 6, verticalAlign: "middle" }} />Salvar Alterações</>
                  : <><Plus size={14} style={{ marginRight: 6, verticalAlign: "middle" }} />Criar Tarefa</>
                }
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  root: { minHeight: "100vh", background: "#0f172a", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", color: "#e2e8f0", padding: "0 0 60px", position: "relative", overflow: "hidden" },
  bgDecor1: { position: "fixed", top: -200, right: -200, width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, #6C63FF22 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 },
  bgDecor2: { position: "fixed", bottom: -200, left: -200, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, #10B98122 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 },
  toast: { position: "fixed", top: 24, right: 24, zIndex: 999, padding: "12px 20px", borderRadius: 10, color: "#fff", fontWeight: 600, fontSize: 14, boxShadow: "0 8px 30px rgba(0,0,0,0.3)", display: "flex", alignItems: "center", gap: 8 },
  toastIcon: { display: "flex", alignItems: "center" },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "28px 40px 20px", position: "relative", zIndex: 1, flexWrap: "wrap", gap: 16 },
  headerLeft: { display: "flex", alignItems: "center", gap: 16 },
  logo: { color: "#6C63FF", display: "flex", alignItems: "center" },
  title: { margin: 0, fontSize: 26, fontWeight: 800, letterSpacing: "-0.5px", background: "linear-gradient(135deg, #a78bfa, #6C63FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  subtitle: { margin: 0, fontSize: 13, color: "#64748b" },
  headerRight: { display: "flex", alignItems: "center", gap: 20 },
  progressArea: { textAlign: "right" },
  progressLabel: { fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 },
  progressBar: { width: 160, height: 6, background: "#1e293b", borderRadius: 99 },
  progressFill: { height: "100%", background: "linear-gradient(90deg, #6C63FF, #10B981)", borderRadius: 99, transition: "width 0.5s ease" },
  btnPrimary: { background: "linear-gradient(135deg, #6C63FF, #8b5cf6)", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer", boxShadow: "0 4px 20px #6C63FF44", transition: "transform 0.15s" },
  filters: { display: "flex", gap: 12, padding: "0 40px 24px", flexWrap: "wrap", alignItems: "center", position: "relative", zIndex: 1 },
  searchWrapper: { position: "relative", display: "flex", alignItems: "center" },
  searchIcon: { position: "absolute", left: 12, color: "#475569", pointerEvents: "none" },
  search: { background: "#1e293b", border: "1px solid #334155", borderRadius: 10, padding: "10px 16px 10px 36px", color: "#e2e8f0", fontSize: 14, outline: "none", width: 260 },
  filterGroup: { display: "flex", gap: 8 },
  filterBtn: { background: "#1e293b", border: "1px solid #334155", borderRadius: 8, padding: "7px 14px", color: "#64748b", fontSize: 13, cursor: "pointer", transition: "all 0.2s" },
  filterBtnActive: { background: "#6C63FF22", border: "1px solid #6C63FF", color: "#a78bfa" },
  board: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, padding: "0 40px", position: "relative", zIndex: 1 },
  column: { background: "#131c2e", borderRadius: 16, padding: 20, border: "2px solid transparent", transition: "border-color 0.2s, background 0.2s", minHeight: 500 },
  columnOver: { border: "2px solid #6C63FF", background: "#1a2640" },
  colHeader: { display: "flex", alignItems: "center", gap: 10, marginBottom: 20 },
  colDot: { width: 10, height: 10, borderRadius: "50%" },
  colTitle: { fontWeight: 700, fontSize: 15, flex: 1 },
  colCount: { fontSize: 12, fontWeight: 700, padding: "2px 9px", borderRadius: 99 },
  cardList: { display: "flex", flexDirection: "column", gap: 12 },
  card: { background: "#1e293b", borderRadius: 12, padding: 16, border: "1px solid #2d3f5a", cursor: "grab", transition: "transform 0.15s, box-shadow 0.15s", boxShadow: "0 2px 8px rgba(0,0,0,0.2)" },
  cardTop: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  badge: { fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 99 },
  cardActions: { display: "flex", gap: 4 },
  iconBtn: { background: "none", border: "none", cursor: "pointer", color: "#64748b", padding: 5, borderRadius: 6, display: "flex", alignItems: "center", transition: "color 0.2s, background 0.2s" },
  iconBtnDelete: { color: "#64748b" },
  cardTitle: { margin: "0 0 6px", fontWeight: 600, fontSize: 14, lineHeight: 1.4, color: "#f1f5f9" },
  cardDesc: { margin: "0 0 12px", fontSize: 12, color: "#64748b", lineHeight: 1.5 },
  cardFooter: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 8, flexWrap: "wrap" },
  cardDate: { fontSize: 11, color: "#475569" },
  moveButtons: { display: "flex", gap: 6, flexWrap: "wrap" },
  moveBtn: { fontSize: 10, background: "none", borderWidth: 1, borderStyle: "solid", borderRadius: 6, padding: "3px 8px", cursor: "pointer", fontWeight: 600, transition: "all 0.2s" },
  emptyCol: { textAlign: "center", padding: "40px 0", opacity: 0.5 },
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)" },
  modal: { background: "#1e293b", borderRadius: 20, padding: 32, width: "100%", maxWidth: 480, border: "1px solid #334155", boxShadow: "0 25px 60px rgba(0,0,0,0.5)" },
  modalHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 },
  modalTitle: { margin: 0, fontSize: 20, fontWeight: 800 },
  closeBtn: { background: "none", border: "none", color: "#64748b", cursor: "pointer", display: "flex", alignItems: "center", padding: 4, borderRadius: 6 },
  field: { marginBottom: 16 },
  label: { display: "block", fontSize: 12, fontWeight: 600, color: "#94a3b8", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" },
  input: { width: "100%", background: "#0f172a", border: "1px solid #334155", borderRadius: 10, padding: "10px 14px", color: "#e2e8f0", fontSize: 14, outline: "none", boxSizing: "border-box" },
  row: { display: "flex", gap: 12 },
  modalFooter: { display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 24 },
  btnSecondary: { background: "#0f172a", border: "1px solid #334155", color: "#94a3b8", borderRadius: 10, padding: "10px 20px", fontWeight: 600, fontSize: 14, cursor: "pointer" },
};
