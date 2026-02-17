import * as Yup from 'yup';
import Category from './../models/Category.js';

class CategoryController {
    async store (request, response) {

    const schema = Yup.object({ // cria um objeto de validacao para que o usuario preencha todos os campos corretamente sem mudar os tipos
        name: Yup.string().required(),
        
    });

    try {
        schema.validateSync(request.body,{abortEarly: false}); //valida o corpo da requisicao
    } catch (err) {
        return response.status(400).json({error: err.errors}); //retorna os erros de validacao
    }

      

       const { name } = request.body; 

       const existsCategory = await Category.findOne({where: {name}}); //verifica se a categoria ja existe no banco de dados

         if(existsCategory){ //se a categoria ja existir, retorna um erro
             return response.status(400).json({error: 'Category already exists'});
         }

       const newCategory = await Category.create({
        name
    });



       
       return response.status(201).json(newCategory);
    }

    async index(_request, response) {
        const categories = await Category.findAll();


        return response.status(200).json(categories);
    }

    
}

export default new CategoryController();