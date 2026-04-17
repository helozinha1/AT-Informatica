// ========================================
// VARIÁVEIS GLOBAIS
// ========================================

let produtoEmEdicao = null;

// ========================================
// FUNÇÕES AUXILIARES
// ========================================

// Mostra uma mensagem modal
function mostrarMensagem(mensagem, tipo = 'info') {
    const modal = document.getElementById('modalMessage');
    const modalText = document.getElementById('modalText');
    
    modalText.textContent = mensagem;
    modal.style.display = 'flex';
}

// Fecha o modal de mensagens
function fecharModal() {
    document.getElementById('modalMessage').style.display = 'none';
}

// Limpa o formulário
function limparFormulario() {
    document.getElementById('productForm').reset();
    produtoEmEdicao = null;
    document.getElementById('formTitle').textContent = 'Adicionar ou Editar Produto';
}

// Formata Preço para exibição em Real
function formatarMoeda(valor) {
    return new Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// ========================================
// OPERAÇÕES COM A API
// ========================================

// Busca todos os produtos
async function carregarProdutos() {
    const loadingMessage = document.getElementById('loadingMessage');
    const emptyMessage = document.getElementById('emptyMessage');
    const productsList = document.getElementById('productsList');
    
    loadingMessage.style.display = 'block';
    productsList.innerHTML = '';
    
    try {
        const resposta = await fetch('/produtos'); // Mantendo sua rota padrão do backend
        
        if (!resposta.ok) throw new Error('Erro ao buscar produtos');
        
        const produtos = await resposta.json();
        loadingMessage.style.display = 'none';
        
        if (produtos.length === 0) {
            emptyMessage.style.display = 'block';
            productsList.innerHTML = '';
        } else {
            emptyMessage.style.display = 'none';
            exibirTabela(produtos);
        }
    } catch (erro) {
        loadingMessage.style.display = 'none';
        emptyMessage.style.display = 'block';
        console.error('Erro:', erro);
        mostrarMensagem('Erro ao carregar os produtos.', 'erro');
    }
}

// Cria um novo produto
async function criarProduto(dados) {
    try {
        const resposta = await fetch('/produtos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });
        
        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.error || 'Erro ao criar produto');
        }
        
        mostrarMensagem('Produto cadastrado com sucesso!', 'sucesso');
        limparFormulario();
        carregarProdutos();
        
    } catch (erro) {
        mostrarMensagem('Erro: ' + erro.message, 'erro');
    }
}

// Atualiza um produto
async function atualizarProduto(id, dados) {
    try {
        const resposta = await fetch(`/produtos/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });
        
        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.error || 'Erro ao atualizar produto');
        }
        
        mostrarMensagem('Produto atualizado com sucesso!', 'sucesso');
        limparFormulario();
        carregarProdutos();
        
    } catch (erro) {
        mostrarMensagem('Erro: ' + erro.message, 'erro');
    }
}

// Deleta um produto
async function deletarProduto(id) {
    if (!confirm('Tem certeza que deseja deletar este produto?')) return;
    
    try {
        const resposta = await fetch(`/produtos/${id}`, { method: 'DELETE' });
        
        if (!resposta.ok) throw new Error('Erro ao deletar produto');
        
        mostrarMensagem('Produto removido!', 'sucesso');
        carregarProdutos();
        
    } catch (erro) {
        mostrarMensagem('Erro: ' + erro.message, 'erro');
    }
}

// ========================================
// EXIBIÇÃO DE DADOS
// ========================================

function exibirTabela(produtos) {
    const productsList = document.getElementById('productsList');
    
    let html = `
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Produto</th>
                    <th>Categoria</th>
                    <th>Preço</th>
                    <th>Estoque</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    produtos.forEach(p => {
        html += `
            <tr>
                <td>#${p.idprod}</td>
                <td><strong>${p.nomeprod}</strong><br><small>${p.fabricante || ''} ${p.modelo || ''}</small></td>
                <td>${p.catprod || '-'}</td>
                <td>${formatarMoeda(p.preco)}</td>
                <td>${p.estoque} un.</td>
                <td class="acoes">
                    <button class="btn btn-primary" onclick='prepararEdicao(${JSON.stringify(p)})'>✏️</button>
                    <button class="btn btn-danger" onclick="deletarProduto(${p.idprod})">🗑️</button>
                </td>
            </tr>
        `;
    });
    
    productsList.innerHTML = html + `</tbody></table>`;
}

function prepararEdicao(p) {
    produtoEmEdicao = p.idprod;
    
    document.getElementById('nomeprod').value = p.nomeprod;
    document.getElementById('preco').value = p.preco;
    document.getElementById('catprod').value = p.catprod;
    document.getElementById('modelo').value = p.modelo;
    document.getElementById('fabricante').value = p.fabricante;
    document.getElementById('estoque').value = p.estoque;
    document.getElementById('locall').value = p.locall;
    
    document.getElementById('formTitle').textContent = `Editando Produto #${p.idprod}`;
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

// ========================================
// BUSCA E FILTRO
// ========================================

async function filtrarProdutos() {
    const searchInput = document.getElementById('searchInput');
    const searchType = document.getElementById('searchType');
    const valor = searchInput.value.trim();
    
    if (valor === '') {
        carregarProdutos();
        return;
    }

    try {
        const res = await fetch(`/produtos/buscar?tipo=${searchType.value}&valor=${encodeURIComponent(valor)}`);
        const produtos = await res.json();
        exibirTabela(produtos);
    } catch (err) {
        console.error(err);
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    carregarProdutos();
    
    document.getElementById('productForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const dados = {
            nomeprod: document.getElementById('nomeprod').value,
            preco: document.getElementById('preco').value,
            catprod: document.getElementById('catprod').value,
            modelo: document.getElementById('modelo').value,
            fabricante: document.getElementById('fabricante').value,
            estoque: document.getElementById('estoque').value,
            locall: document.getElementById('locall').value
        };
        
        if (produtoEmEdicao) {
            atualizarProduto(produtoEmEdicao, dados);
        } else {
            criarProduto(dados);
        }
    });
    
    document.getElementById('btnLimpar').addEventListener('click', limparFormulario);
    document.getElementById('btnRecarregar').addEventListener('click', carregarProdutos);
    document.getElementById('btnBuscar').addEventListener('click', filtrarProdutos);
    
    document.getElementById('searchInput').addEventListener('keyup', (e) => {
        if (e.key === 'Enter') filtrarProdutos();
    });
});