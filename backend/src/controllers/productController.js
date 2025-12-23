import { pool } from "../config/db.js";

export const getProducts = async (req, res) => {
  try {
    const products = await pool.query("SELECT * FROM products");
    res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      data: products.rows,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: err.message,
    });
  }
};

export const createProduct = async (req, res) => {
  const { name, price, image } = req.body;
  console.log(req.body);

  if (!name || !price || !image) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }
  try {
    const newProduct = await pool.query(
      `INSERT INTO products (name, price, image) VALUES ($1, $2, $3) RETURNING *`,
      [name, price, image]
    );
    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: newProduct.rows[0],
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: err.message,
    });
  }
};
export const getSingleProduct = async (req, res) => {
  try {
    const product = await pool.query("SELECT * FROM products WHERE id = $1", [
      req.params.id,
    ]);
    res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      data: product.rows[0],
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: err.message,
    });
  }
};
export const updateProduct = async (req, res) => {
  try {
    const product = await pool.query(
      "UPDATE products SET name = $1, price = $2, image = $3 WHERE id = $4 RETURNING *",
      [req.body.name, req.body.price, req.body.image, req.params.id]
    );
    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product.rows[0],
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: err.message,
    });
  }
};
export const deleteProduct = async (req, res) => {
    try{
    await pool.query("DELETE FROM products WHERE id = $1", [req.params.id]);
    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: err.message,
    });
    }
};
