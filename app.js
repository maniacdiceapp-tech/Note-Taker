let notes = []
let editNoteId = null

function loadNotes() {
    const saveNotes = localStorage.getItem('quickNotes')
    return saveNotes ? JSON.parse(saveNotes) : []
}

function saveNote(event) {
    event.preventDefault()

    const title = document.getElementById('noteTitle').value.trim();
    const content = document.getElementById('noteContent').value.trim();
    const color = document.getElementById('noteColor').value;

    if(editNoteId) {
        // Update existing note

        const noteIndex = notes.findIndex(note => note.id === editNoteId)
        notes[noteIndex] = {
            ...notes[noteIndex],
            title: title,
            content: content,
            color: color,
        }

    } else {
    notes.unshift({
        // Add New Note
        id: generateId(),
        title: title,
        content: content,
        color: color,
    })
    }

    closeNoteDialog()
    saveNotes()
    renderNotes()
}

function generateId() {
    return Date.now().toString()
}

function saveNotes() {
    localStorage.setItem('quickNotes', JSON.stringify(notes))
}

function deleteNote(noteId) {
    notes = notes.filter(note => note.id != noteId)
    saveNotes()
    renderNotes()
}

function renderNotes() {
    const notesContainer = document.getElementById('notesContainer');

    if(notes.length === 0) {
        // show some fall back elements
        notesContainer.innerHTML = `
        <div class="empty-state">
            <h2>No notes yet</h2>
            <p>Create your first note to get started!</p>
            <button class="add-note-btn" onclick="openNoteDialog()">+ Add Your First Note</button>
        </div>
        `
        return
    }

    notesContainer.innerHTML = notes.map(note => `
        <div class="note-card ${note.color}">
            <h3>${note.title}</h3>
            <p class="note-content">${note.content}</p>
        <div class="note-actions">
            <button class="edit-btn" onclick="openNoteDialog('${note.id}')" title="Edit Note">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 17.25V21h3.75l11.06-11.06-3.75-3.75Zm13.71-7.96 1.83-1.83a1.003 1.003 0 0 0 0-1.42l-2.54-2.54a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75z"/>
                </svg>
            </button>
            <button class="delete-btn" onclick="deleteNote('${note.id}')" title="Delete Note">
                <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#191b23"><path d="M336.62-184q-24.32 0-40.47-16.15T280-240.62V-696h-48v-32h152v-38.77h192V-728h152v32h-48v454.95Q680-216 663.85-200q-16.15 16-40.47 16H336.62Zm79.69-104h32v-336h-32v336Zm95.38 0h32v-336h-32v336Z"/></svg>
            </button>
        </div>



        </div>
    `).join('')
}

function openNoteDialog(noteId = null) {
    const dialog = document.getElementById('noteDialog');
    const titleInput = document.getElementById('noteTitle');
    const contentInput = document.getElementById('noteContent')
    const colorInput = document.getElementById('noteColor');

    if(noteId) {
        //Edit Mode
        const noteToEdit = notes.find(note => note.id === noteId)
        editNoteId = noteId
        document.getElementById('dialogTitle').textContent = 'Edit Note'
        titleInput.value = noteToEdit.title
        contentInput.value = noteToEdit.content
        colorInput.value = noteToEdit.color;
    }
    else {
        // Add Mode
        editNoteId = null
        document.getElementById('dialogTitle').textContent = 'Add New Note'
        titleInput.value = ''
        contentInput.value = ''
        colorInput.value = 'yellow';
    }

    dialog.showModal()
    titleInput.focus()

}

function closeNoteDialog() {
    document.getElementById('noteDialog').close()
}

function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-theme')
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
    document.getElementById('themeToggleBtn').textContent = isDark ? '☀️' : '🌑'
}

function applyStoredTheme() {
    if(localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-theme')
        document.getElementById('themeToggleBtn').textContent = '☀️'
    } else {
        document.getElementById('themeToggleBtn').textContent = '🌑'
    }
}

function applyStoredFont() {
    const savedFont = localStorage.getItem('fontSelection');
    if(savedFont) {
        document.documentElement.style.setProperty('--font-family', savedFont)
        document.getElementById('fontSelector').value = savedFont
    }
}

function changeFont(event) {
    const newFont = event.target.value;
    document.documentElement.style.setProperty('--font-family', newFont);
    localStorage.setItem('fontSelection', newFont);
}

document.addEventListener('DOMContentLoaded', function() {
    applyStoredTheme()
    applyStoredFont()
    notes = loadNotes()
    renderNotes()

    document.getElementById('noteForm').addEventListener('submit', saveNote)
    document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme)

    document.getElementById('noteDialog').addEventListener('click', function(event) {
        if(event.target === this) {
            closeNoteDialog()
        }
    })
})