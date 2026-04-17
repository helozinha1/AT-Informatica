const produtoModel = require('../models/infoModel'); 

exports.getProdutos = async (req, res) => { 
  try { 
    const produtos = await produtoModel.findAll(); 
    res.json(produtos);  
  } catch (err) { 
    res.status(500).json({ error: 'Erro ao buscar produtos' }); 
  } 
}; 

exports.searchProdutos = async (req, res) => {
  const { tipo, valor } = req.query;
  try {
    let produtos;
    if (tipo === 'nome') {
      produtos = await produtoModel.findByName(valor);
    } else {
      produtos = await produtoModel.findById(parseInt(valor));
    }
    res.json(produtos);
  } catch (err) {
    res.status(500).json({ error: 'Erro na busca' });
  }
}; 

exports.createProduto = async (req, res) => { 
    const { nomeprod, preco, catprod, modelo, fabricante, estoque, locall } = req.body;  
    if (!nomeprod || !preco) return res.status(400).json({ error: 'Nome e Preço são obrigatórios' }); 

    try { 
        const newProd = await produtoModel.create(nomeprod, preco, catprod, modelo, fabricante, estoque, locall); 
        res.status(201).json(newProd);  
    } catch (err) { 
        res.status(500).json({ error: 'Erro ao criar produto' }); 
    } 
}; 

exports.updateProduto = async (req, res) => { 
    const id = req.params.id;
    const { nomeprod, preco, catprod, modelo, fabricante, estoque, locall } = req.body; 
    try { 
        const updated = await produtoModel.update(id, nomeprod, preco, catprod, modelo, fabricante, estoque, locall); 
        if (!updated) return res.status(404).json({ error: 'Não encontrado' });
        res.json(updated);  
    } catch (err) { 
        res.status(500).json({ error: 'Erro ao atualizar' }); 
    } 
}; 

exports.deleteProduto = async (req, res) => {
    try {
        const deleted = await produtoModel.delete(req.params.id);
        res.json({ message: 'Removido', produto: deleted });
    } catch (err) {
        res.status(500).json({ error: 'Erro ao deletar' });
    }
};