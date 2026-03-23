// Importar as funções do Model
const coisasModel = require('../Model/coisasModel');
async function listarTodos(req, res) {
  try {
    // 'await' pausa a execução até a Promise do Model resolver
    // É como "esperar" o banco de dados responder
    const coisas = await coisasModel.listarTodos();
    
    // Depois que os dados chegam, enviar a resposta
    res.status(200).json(coisas);
  } catch (erro) {
    // Se der qualquer erro, cai aqui
    res.status(500).json({ 
      mensagem: 'Erro ao listar coisas', 
      erro: erro.message 
    });
  }
}

async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);
    
    // Validar o ID antes de consultar o banco
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    // Aguardar a busca no banco
    const coisas = await coisasModel.buscarPorId(id);
    
    if (coisas) {
      res.status(200).json(coisas);
    } else {
      res.status(404).json({ 
        mensagem: `coisas ${id} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar coisas',
      erro: erro.message 
    });
  }
}

async function criar(req, res) {
  try {
    const { Nome, Tipo, Valor, Dtcoisa, Qtdc } = req.body;
    
    // Validações ANTES de tentar inserir no banco
    if (!Nome || !Tipo || !Valor || !Dtcoisa || !Qtdc) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    if (parseFloat(Valor) <= 0) {
      return res.status(400).json({ 
        mensagem: 'O preço deve ser maior que zero' 
      });
    }
    
    if (parseInt(Dtcoisa) < 0) {
      return res.status(400).json({ 
        mensagem: 'O dtcoisa não pode ser negativo' 
      });
    }
    
    // Aguardar a inserção no banco
    const novaCoisa = await coisasModel.criar({ 
      Nome,
      Tipo,
      Valor,
      Dtcoisa,
      Qtdc
    });
    
    // Retornar o coisas criado com status 201
    res.status(201).json(novaCoisa);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao criar coisas',
      erro: erro.message 
    });
  }
}

async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { Nome, Tipo, Valor, Dtcoisa, Qtdc } = req.body;
    
    // Validações
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    if (!Nome || !Tipo || !Valor || !Dtcoisa || !Qtdc ) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    // Aguardar a atualização no banco
    const coisasAtualizado = await coisasModel.atualizar(id, { 
      Nome,
      Tipo,
      Valor,
      Dtcoisa,
      Qtdc
    });
    
    if (coisasAtualizado) {
      res.status(200).json(coisasAtualizado);
    } else {
      res.status(404).json({ 
        mensagem: `Coisas ${id} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao atualizar coisas',
      erro: erro.message 
    });
  }
}
async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    // Aguardar a deleção no banco
    const deletado = await coisasModel.deletar(id);
    
    if (deletado) {
      res.status(200).json({ 
        mensagem: `Coisas ${id} removido com sucesso` 
      });
    } else {
      res.status(404).json({ 
        mensagem: `Coisas ${id} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao deletar ',
      erro: erro.message 
    });
  }
}

async function buscarPortipo(req, res) {
  try {
    const { tipo } = req.params;
    
    // Aguardar a busca no banco
    const coisas = await coisassModel.buscarPortipo(tipo);
    
    res.status(200).json(coisa);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar coisas por tipo',
      erro: erro.message 
    });
  }
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPortipo
};
