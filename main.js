let pedido = null;
let pacientes = [];

// DOM Elements
const pedidoForm = document.getElementById('pedidoForm');
const pacienteForm = document.getElementById('pacienteForm');
const pacientesList = document.getElementById('pacientesList');
const dadosPedidoHeader = document.getElementById('dadosPedidoHeader');

// Salva pedido no localStorage
function salvarPedido() {
  localStorage.setItem('pedido', JSON.stringify(pedido));
}

// Carrega pedido do localStorage
function carregarPedido() {
  const dados = localStorage.getItem('pedido');
  if (dados) {
    pedido = JSON.parse(dados);
  }
}

// Salva pacientes no localStorage
function salvarPacientes() {
  localStorage.setItem('pacientes', JSON.stringify(pacientes));
}

// Carrega pacientes do localStorage
function carregarPacientes() {
  const dados = localStorage.getItem('pacientes');
  if (dados) {
    pacientes = JSON.parse(dados);
  }
}

// Atualiza a lista e o cabeçalho do pedido
function renderPacientes() {
  pacientesList.innerHTML = '';

  if (pedido) {
    dadosPedidoHeader.innerHTML = `
      <strong>Solicitante:</strong> ${pedido.solicitante} | 
      <strong>Unidade:</strong> ${pedido.unidade} | 
      <strong>Setor:</strong> ${pedido.setor} | 
      <strong>Data do Pedido:</strong> ${pedido.dataPedido}
    `;
  } else {
    dadosPedidoHeader.innerHTML = '';
  }

  pacientes.forEach(paciente => {
    const li = document.createElement('li');
    li.textContent = `${paciente.nome} | Nasc.: ${paciente.dataNascimento} | Dieta: ${paciente.dieta} | Refeição: ${paciente.refeicao}`;

    const btnDelete = document.createElement('button');
    btnDelete.textContent = 'Excluir';
    btnDelete.classList.add('btn-delete');
    btnDelete.onclick = () => {
      pacientes = pacientes.filter(p => p.id !== paciente.id);
      salvarPacientes();
      renderPacientes();
    };

    li.appendChild(btnDelete);
    pacientesList.appendChild(li);
  });
}

// Evento para salvar pedido
pedidoForm.addEventListener('submit', (e) => {
  e.preventDefault();

  pedido = {
    solicitante: pedidoForm.solicitante.value.trim(),
    unidade: pedidoForm.unidade.value.trim(),
    setor: pedidoForm.setor.value.trim(),
    dataPedido: pedidoForm.dataPedido.value,
  };

  salvarPedido();
  alert('Dados do pedido salvos!');
  renderPacientes();
});

// Evento para adicionar paciente
pacienteForm.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!pedido) {
    alert('Por favor, preencha e salve os dados do pedido antes de cadastrar pacientes.');
    return;
  }

  const novoPaciente = {
    id: Date.now(),
    nome: pacienteForm.nomePaciente.value.trim(),
    dataNascimento: pacienteForm.dataNascimentoPaciente.value,
    dieta: pacienteForm.dietaPaciente.value,
    refeicao: pacienteForm.refeicaoPaciente.value,
  };

  pacientes.push(novoPaciente);
  salvarPacientes();
  renderPacientes();
  pacienteForm.reset();
});

// Inicializa os dados ao carregar a página
carregarPedido();
carregarPacientes();
renderPacientes();
