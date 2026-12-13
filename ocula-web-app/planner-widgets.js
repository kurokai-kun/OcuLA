// =========================================================================
// OCULA — Planner-Inspired Operator Checklist & Quick Field Log Controller
// =========================================================================

const OCULA_PLANNER = {
    STORAGE_TASKS: 'ocula_operator_tasks_v1',
    STORAGE_NOTE: 'ocula_field_log_note_v1',
    STORAGE_NOTE_TIME: 'ocula_field_log_time_v1',

    defaultTasks: [
        { id: 1, text: 'Verify ESP32 WebSerial 115200 baud packet sync', done: true },
        { id: 2, text: 'Review AI Blind-Spot geotechnical thresholds', done: true },
        { id: 3, text: 'Confirm Sentinel-5P orbital pass telemetry', done: false },
        { id: 4, text: 'Test valley emergency siren relay readiness', done: false }
    ],

    tasks: [],

    init() {
        this.loadTasks();
        this.renderTasks();
        this.loadNote();

        const addBtn = document.getElementById('checklist-add-btn');
        const addInput = document.getElementById('checklist-add-input');
        if (addBtn && addInput) {
            addBtn.addEventListener('click', () => this.addTask());
            addInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.addTask();
                }
            });
        }

        const saveNoteBtn = document.getElementById('field-log-save-btn');
        const noteArea = document.getElementById('field-log-textarea');
        if (saveNoteBtn) {
            saveNoteBtn.addEventListener('click', () => this.saveNote(true));
        }
        if (noteArea) {
            noteArea.addEventListener('input', () => this.saveNote(false));
        }
    },

    loadTasks() {
        try {
            const raw = localStorage.getItem(this.STORAGE_TASKS);
            this.tasks = raw ? JSON.parse(raw) : [...this.defaultTasks];
        } catch (e) {
            this.tasks = [...this.defaultTasks];
        }
    },

    saveTasks() {
        try {
            localStorage.setItem(this.STORAGE_TASKS, JSON.stringify(this.tasks));
        } catch (e) {}
    },

    toggleTask(id) {
        this.tasks = this.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
        this.saveTasks();
        this.renderTasks();
    },

    addTask() {
        const input = document.getElementById('checklist-add-input');
        if (!input) return;
        const text = input.value.trim();
        if (!text) return;
        this.tasks.push({ id: Date.now(), text, done: false });
        input.value = '';
        this.saveTasks();
        this.renderTasks();
    },

    renderTasks() {
        const list = document.getElementById('operator-checklist-list');
        const pill = document.getElementById('checklist-progress-pill');
        if (!list) return;

        const doneCount = this.tasks.filter(t => t.done).length;
        if (pill) pill.textContent = `${doneCount}/${this.tasks.length} DONE`;

        list.innerHTML = this.tasks.map(t => `
            <label class="checklist-row ${t.done ? 'is-done' : ''}">
                <input type="checkbox" ${t.done ? 'checked' : ''} onchange="OCULA_PLANNER.toggleTask(${t.id})">
                <span>${t.text.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</span>
            </label>
        `).join('');
    },

    loadNote() {
        const noteArea = document.getElementById('field-log-textarea');
        const timeEl = document.getElementById('field-log-saved-time');
        if (!noteArea) return;
        try {
            const saved = localStorage.getItem(this.STORAGE_NOTE);
            const savedTime = localStorage.getItem(this.STORAGE_NOTE_TIME);
            if (saved !== null) noteArea.value = saved;
            if (timeEl && savedTime) timeEl.textContent = `Last saved: ${savedTime}`;
        } catch (e) {}
    },

    saveNote(showToastFlag) {
        const noteArea = document.getElementById('field-log-textarea');
        const timeEl = document.getElementById('field-log-saved-time');
        if (!noteArea) return;
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        try {
            localStorage.setItem(this.STORAGE_NOTE, noteArea.value);
            localStorage.setItem(this.STORAGE_NOTE_TIME, now);
        } catch (e) {}
        if (timeEl) timeEl.textContent = `Last saved: ${now}`;
        if (showToastFlag && typeof AURA_APP !== 'undefined' && AURA_APP.showToast) {
            AURA_APP.showToast('Field log saved locally');
        }
    }
};

window.OCULA_PLANNER = OCULA_PLANNER;
document.addEventListener('DOMContentLoaded', () => {
    OCULA_PLANNER.init();
});
