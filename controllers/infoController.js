const infoModel = require('../models/infoModel');

exports.getAllInfo = async (req, res) => {
    try {
        const info = await infoModel.findAll();
        res.json(info);
    } catch (err) {  
        console.error(`Erro ao obter informações: ${err}`);      
        res.status(500).json({ error: 'Erro Interno' });
    }
}

exports.createInfo = async (req, res) => {
    const {nomeProd, preco, catProd, modelo, fabricante, estoque, locall} = req.body;

    if (!nomeProd || !preco || !catProd || !modelo || !fabricante || !estoque || !locall) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }

    try {
        const newInfo = await infoModel.create({nomeProd, preco, catProd, modelo, fabricante, estoque, locall});
        res.status(201).json(newInfo);
    } catch (err) {
        console.error(`Erro ao criar produto: ${err}`);
        res.status(500).json({ error: 'Erro Interno' });
    }
}

exports.updateInfo = async (req, res) => {
    const { id } = req.params;
    const { nomeProd, preco, catProd, modelo, fabricante, estoque, locall } = req.body;

if (!nomeProd || !preco || !catProd || !modelo || !fabricante || !estoque || !locall) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }

    try {
        const updatedInfo = await infoModel.updateInfo(id, { nomeProd, preco, catProd, modelo, fabricante, estoque, locall });
        if (!updatedInfo) {
            return res.status(404).json({ error: 'Produto não encontrado' });
        }
        res.json(updatedInfo);
    } catch (err) {
        console.error(`Erro ao atualizar produto: ${err}`);
        res.status(500).json({ error: 'Erro Interno' });
    }
}

exports.deleteInfo = async (req, res) => {
    const { id } = req.params;
    try {
        const deleted = await infoModel.deleteInfo(id);
        if (!deleted) {
            return res.status(404).json({ error: 'Produto não encontrado' });
        }
        res.json({ message: 'Produto deletado com sucesso' });
    } catch (err) {
        console.error(`Erro ao deletar produto: ${err}`);
        res.status(500).json({ error: 'Erro Interno' });
    }
}

