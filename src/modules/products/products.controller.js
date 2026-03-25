const express = require('express');
const productService = require('./products.service');

const getProducts = async (req, res, next) => {
    try {
        const data = await productService.getAllProducts();
        res.render('products', { data });
    } catch (err) {
        next(err);
    }
}

module.exports = {
    getProducts,
}