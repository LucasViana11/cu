document.addEventListener('DOMContentLoaded', () => {

    const token = localStorage.getItem('token');

    const modalOverlay = document.getElementById('modal-overlay');
    const openModal = document.getElementById('open-modal');
    const closeModal = document.getElementById('close-modal');
    const cancelModal = document.getElementById('cancel-modal');

    const disciplinaForm = document.getElementById('disciplina-form');
    const nomeDisciplina = document.getElementById('nome-disciplina');
    const professorSelect = document.getElementById('professor-select');
    const tabelaDisciplinas = document.getElementById('disciplina-tabela');

    function showModal() {
        modalOverlay.classList.add('show');
    }

    function hideModal() {
        modalOverlay.classList.remove('show');
        disciplinaForm.reset();
    }

    openModal.addEventListener('click', showModal);
    closeModal.addEventListener('click', hideModal);
    cancelModal.addEventListener('click', hideModal);

    // Carregar professores
    async function carregarProfessores() {
        const resp = await fetch("http://localhost:3000/professores", {
            headers: { "Authorization": `Bearer ${token}` }
        });

        const data = await resp.json();

        professorSelect.innerHTML = '<option value="">Selecione...</option>';

        data.forEach(p => {
            const opt = document.createElement("option");
            opt.value = p._id;
            opt.textContent = p.nome;
            professorSelect.appendChild(opt);
        });
    }

    // Carregar matérias
    async function carregarMaterias() {
        const resp = await fetch("http://localhost:3000/materias", {
            headers: { "Authorization": `Bearer ${token}` }
        });

        const materias = await resp.json();

        const tableBody = document.getElementById("disciplinas-table-body");
        tableBody.innerHTML = "";

        materias.forEach(m => {
            tableBody.innerHTML += `
                <tr>
                    <td>${m.nome}</td>
                    <td>${m.professor?.nome || "Sem professor"}</td>
                </tr>
            `;
        });
    }

    // Salvar matéria
    disciplinaForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const materia = {
            nome: nomeDisciplina.value,
            professor: professorSelect.value
        };

        const resp = await fetch("http://localhost:3000/materias", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(materia)
        });

        const data = await resp.json();

        if (!resp.ok) {
            alert(data.erro);
            return;
        }

        alert("Matéria cadastrada!");
        hideModal();
        carregarMaterias();
    });

    carregarProfessores();
    carregarMaterias();
});
