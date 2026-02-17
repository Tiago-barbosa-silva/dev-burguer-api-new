import * as Yup from 'yup';
import Product from './../models/Product.js';

class ProductController {
    async store (request, response) {

    const schema = Yup.object({ // cria um objeto de validacao para que o usuario preencha todos os campos corretamente sem mudar os tipos
        name: Yup.string().required(),
        // description: Yup.string().required(),
        price: Yup.number().required(),
        category: Yup.string().required(),
    });

    try {
        schema.validateSync(request.body,{abortEarly: false}); //valida o corpo da requisicao
    } catch (err) {
        return response.status(400).json({error: err.errors}); //retorna os erros de validacao
    }

      

       const { name, price, category } = request.body; 

       const { filename} = request.file;

       const newProduct = await Product.create({name, price, category, path: filename});



       
       return response.status(201).json(newProduct);
    }

    async index(_request, response) {
        const products = await Product.findAll();


        return response.status(200).json(products);
    }

    
}

export default new ProductController();