const {sql, getConnection} = require("../config/db");

const produtoModel = {
    burscarTodos: async ()=> {
        try {
            const pool = await getConnection();
            let sql ="SELECT * FROM Produtos;";
            const result = await pool.request().query(sql);
            return result.recordset;
        
        } catch (error) {
            console.error('Erro ao buscar produtos', error);
            throw error; // passa o erro para controller tratar
        }
    }
}

// async function teste() {
//     const produtos = await produtosModel1.burscarTodos();

//     console.log(produtos);
// }
 
// teste();
module.exports = {produtoModel}