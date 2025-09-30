const { produtoModel } = require("../models/produtoModel");

const produtoController = {
  //-------------------------
  // listar todos os produtos
  // get/produtos
  //-------------------------

  listarProdutos: async (req, res) => {
    try {
      const produtos = await produtoModel.burscarTodos();
      res.status(200).json(produtos);
    } catch (error) {
      console.error("Erro ao listar produtos", error);
      res.status(500).json({ Message: "Erro ao buscar o produto" });
    }
  },
};

module.exports = { produtoController };
