import { Request, Response } from 'express';
import { Product } from '../models/productModel';

export const getAllProducts = async (req: Request, res: Response) => {
  const { search } = req.query;
  const query: any = {};
  
  if (search && typeof search === 'string') {
    query.title = { $regex: search, $options: 'i' };
  }
  
  const products = await Product.find(query);
  res.json(products);
};

export const getProductById = async (req: Request, res: Response) => {
  const product = await Product.findOne({id: req.params.id});
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
};
