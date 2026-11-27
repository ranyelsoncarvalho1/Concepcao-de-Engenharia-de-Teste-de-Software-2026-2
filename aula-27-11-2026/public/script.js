const nomeInput = document.getElementById('nome');
const emailInput = document.getElementById('email');
const usuarioIdInput = document.getElementById('usuarioId');

const mensagem = document.getElementById('mensagem');
const tabelaUsuarios = document.getElementById('tabelaUsuarios');

const btnSalvar = document.getElementById('btnSalvar');
const btnCancelar = document.getElementById('btnCancelar');

async function listarUsuarios() {

    const resposta = await fetch('/usuarios');

    const usuarios = await resposta.json();

    tabelaUsuarios.innerHTML = '';

    usuarios.forEach(usuario => {

        const linha = document.createElement('tr');

        linha.innerHTML = `
            <td>${usuario.id}</td>
            <td>${usuario.nome}</td>
            <td>${usuario.email}</td>
            <td>

                <button onclick="prepararEdicao(
                    ${usuario.id},
                    '${usuario.nome}',
                    '${usuario.email}'
                )">
                    Editar
                </button>

                <button onclick="excluirUsuario(${usuario.id})">
                    Excluir
                </button>

            </td>
        `;

        tabelaUsuarios.appendChild(linha);

    });

}

btnSalvar.addEventListener('click', async () => {

    const id = usuarioIdInput.value;

    const usuario = {
        nome: nomeInput.value,
        email: emailInput.value
    };

    let resposta;

    // Atualização
    if (id) {

        const confirmar = confirm(
            'Deseja realmente atualizar este usuário?'
        );

        if (!confirmar) {
            return;
        }

        resposta = await fetch(`/usuarios/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(usuario)
        });

    }

    // Cadastro
    else {

        resposta = await fetch('/usuarios', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(usuario)
        });

    }

    const dados = await resposta.json();

    mensagem.innerText = dados.mensagem;

    limparFormulario();

    listarUsuarios();

});

function prepararEdicao(id, nome, email) {

    const confirmar = confirm(
        `Deseja editar o usuário ${nome}?`
    );

    if (!confirmar) {
        return;
    }

    usuarioIdInput.value = id;

    nomeInput.value = nome;

    emailInput.value = email;

    btnSalvar.innerText = 'Atualizar';

    btnCancelar.style.display = 'inline';

}

async function excluirUsuario(id) {

    const confirmar = confirm(
        'Deseja realmente excluir este usuário?'
    );

    if (!confirmar) {
        return;
    }

    const resposta = await fetch(`/usuarios/${id}`, {
        method: 'DELETE'
    });

    const dados = await resposta.json();

    mensagem.innerText = dados.mensagem;

    listarUsuarios();

}

btnCancelar.addEventListener('click', () => {

    limparFormulario();

});

function limparFormulario() {

    usuarioIdInput.value = '';

    nomeInput.value = '';

    emailInput.value = '';

    btnSalvar.innerText = 'Salvar';

    btnCancelar.style.display = 'none';

}

listarUsuarios();