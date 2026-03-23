// Importar a conexão com o banco de dados
const db = require('../config/database');
function listarTodos() {
  // Retornamos uma Promise porque a operação é assíncrona
  return new Promise((resolve, reject) => {
    // SQL: SELECT busca todos os registros
    const sql = 'SELECT * FROM coisas';
    
    // db.all() busca múltiplas linhas
    // [] são os parâmetros (vazio neste caso)
    db.all(sql, [], (erro, linhas) => {
      if (erro) {
        reject(erro);    // Se der erro, rejeita a Promise
      } else {
        resolve(linhas); // Se sucesso, resolve com os dados
      }
    });
  });
}

function buscarPorId(id) {
  return new Promise((resolve, reject) => {
    // O '?' é um placeholder seguro
    // Isso previne SQL Injection!
    const sql = 'SELECT * FROM coisas WHERE id = ?';
    
    // db.get() busca uma única linha
    db.get(sql, [id], (erro, linha) => {
      if (erro) {
        reject(erro);
      } else {
        resolve(linha);  // undefined se não encontrar
      }
    });
  });
}

function criar(dados) {
  return new Promise((resolve, reject) => {
    // Desestruturar os dados
    const { Nome, Tipo, Valor, Dtcoisa, Qtdc } = dados;
    
    const sql = `
      INSERT INTO coisas (Nome, Tipo, Valor, Dtcoisa, Qtdc)
      VALUES (?, ?, ?, ?, ?)
    `;
    
    db.run(sql, [Nome, Tipo, Valor, Dtcoisa, Qtdc], function(erro) {
      if (erro) {
        reject(erro);
      } else {
        resolve({
          id: this.lastID,
          Nome,
          Tipo,
          Valor,
          Dtcoisa,
          Qtdc
        });
      }
    });
  });
}

function atualizar(id, dados) {
  return new Promise((resolve, reject) => {
    const { Nome, Tipo, Valor, Dtcoisa, Qtdc } = dados;
    
    // SQL: UPDATE modifica um registro existente
    const sql = `
      UPDATE coisas
      SET Nome = ?, Tipo = ?, Valor = ?, Dtcoisa = ?, Qtdc = ?
      WHERE id = ?
    `;
    
    // Passar os parâmetros na ordem dos placeholders
    db.run(sql, [Nome, Tipo, Valor, Dtcoisa, Qtdc, id], function(erro) {
      if (erro) {
        reject(erro);
      } else if (this.changes === 0) {
        // this.changes = quantidade de linhas afetadas
        // Se for 0, o coisas não foi encontrado
        resolve(null);
      } else {
        // coisas atualizado com sucesso
        resolve({ id, Nome, Tipo, Valor, Dtcoisa, Qtdc });
      }
    });
  });
}


function deletar(id) {
  return new Promise((resolve, reject) => {
    // SQL: DELETE remove um registro
    const sql = 'DELETE FROM coisas WHERE id = ?';
    
    db.run(sql, [id], function(erro) {
      if (erro) {
        reject(erro);
      } else {
        // Retorna true se deletou alguma linha
        resolve(this.changes > 0);
      }
    });
  });
}

function buscarPortipo(tipo) {
  return new Promise((resolve, reject) => {
    // LIKE permite busca com padrão
    // O % significa "qualquer texto antes/depois"
    const sql = 'SELECT * FROM coisas WHERE tipo LIKE ?';
    
    db.all(sql, [`%${tipo}%`], (erro, linhas) => {
      if (erro) {
        reject(erro);
      } else {
        resolve(linhas);
      }
    });
  });
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPortipo
};