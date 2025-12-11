const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
    async index(req, res) {
        try {
            const products = await prisma.product.findMany();
            return res.json(products);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    },

    async store(req, res) {
        try {
            const { name, price, quantity, description } = req.body;
            const product = await prisma.product.create({
                data: {
                    name,
                    price: parseFloat(price),
                    quantity: parseInt(quantity),
                    description,
                },
            });
            return res.json(product);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    },

    async show(req, res) {
        try {
            const { id } = req.params;
            const product = await prisma.product.findUnique({
                where: { id: parseInt(id) },
            });
            if (!product) return res.status(404).json({ error: 'Product not found' });
            return res.json(product);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    },

    async update(req, res) {
        try {
            const { id } = req.params;
            const { name, price, quantity, description } = req.body;
            const product = await prisma.product.update({
                where: { id: parseInt(id) },
                data: {
                    name,
                    price: parseFloat(price),
                    quantity: parseInt(quantity),
                    description,
                },
            });
            return res.json(product);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    },

    async destroy(req, res) {
        try {
            const { id } = req.params;
            await prisma.product.delete({
                where: { id: parseInt(id) },
            });
            return res.send();
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    },
};
