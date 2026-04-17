const pool = require('../db'); 

// 1. GET (Listar todos os produtos)
exports.findAll = async () => { 
    const text = 'SELECT idprod, nomeprod, preco, catprod, modelo, fabricante, estoque, locall FROM produtosInfo ORDER BY idprod'; 
    const result = await pool.query(text); 
    return result.rows;  
};

// 1.1 GET (Buscar produto por nome)
exports.findByName = async (nome) => {
    const text = 'SELECT idprod, nomeprod, preco, catprod, modelo, fabricante, estoque, locall FROM produtosInfo WHERE LOWER(nomeprod) LIKE LOWER($1) ORDER BY idprod';
    const values = [`%${nome}%`];
    const result = await pool.query(text, values);
    return result.rows;
};

// 1.2 GET (Buscar produto por id)
exports.findById = async (id) => {
    const text = 'SELECT idprod, nomeprod, preco, catprod, modelo, fabricante, estoque, locall FROM produtosInfo WHERE idprod = $1';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows;
};

// 2. POST (Criar novo produto)
exports.create = async (nomeprod, preco, catprod, modelo, fabricante, estoque, locall) => { 
    const text = `
        INSERT INTO produtosInfo(nomeprod, preco, catprod, modelo, fabricante, estoque, locall) 
        VALUES($1, $2, $3, $4, $5, $6, $7) 
        RETURNING *`; 
    const values = [nomeprod, preco, catprod, modelo, fabricante, estoque, locall];  
    const result = await pool.query(text, values); 
    return result.rows[0]; 
};

// 3. PUT (Atualizar produto)
exports.update = async (id, nomeprod, preco, catprod, modelo, fabricante, estoque, locall) => {
    const text = `
        UPDATE produtosInfo 
        SET nomeprod = $1, preco = $2, catprod = $3, modelo = $4, fabricante = $5, estoque = $6, locall = $7 
        WHERE idprod = $8 
        RETURNING *`;
    const values = [nomeprod, preco, catprod, modelo, fabricante, estoque, locall, id];
    const result = await pool.query(text, values);
    return result.rows[0];
};

// 4. DELETE (Remover produto)
exports.delete = async (id) => {
    const text = 'DELETE FROM produtosInfo WHERE idprod = $1 RETURNING *';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0];
};