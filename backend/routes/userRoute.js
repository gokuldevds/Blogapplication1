const express = require('express');
const router = express.Router();
const userModel = require('../model/userData');
const jwt = require('jsonwebtoken');

router.post('/login', async (req, res) => {
        const user = await userModel.findOne({ email: req.body.email });
        if (!user) {
            return res.status(404).send({ message: "User not found" })
        }
        //jwt token generation
        //if user is found, check password
        try {
            if (user.password == req.body.password) {
                const payload = { email: req.body.email, password: req.body.password };
                const token = jwt.sign(payload, "secert");
                res.status(200).send({ message: "Login Successfull", token: token });
            }
        }
        catch (error) {
            console.error(error)
            res.status(500).send({ message: "error" });
        }
    })

router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Validate input
        if (!username || !email || !password) {
            return res.status(400).send({ message: "All fields are required" });
        }

        // Check if user already exists
        const existingUser = await userModel.findOne({ email: email });
        if (existingUser) {
            return res.status(400).send({ message: "User already exists" });
        }

        // Create new user
        const newUser = new userModel({
            name: username,
            email: email,
            password: password
        });

        await newUser.save();
        res.status(201).send({ message: "User registered successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).send({ message: "Registration failed" });
    }
});

module.exports = router;