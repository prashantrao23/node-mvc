const user = require('../models/user');

async function getUsers(req, res){
    const users = await user.find({});
    res.render('index.ejs', {users:users});
}

async function createUser(req, res) {
    try {
        const { name, email, age } = req.body;

        await user.create({
            name,
            email,
            age
        });

        res.redirect('/api/users');

    } catch (err) {
        console.error(err);
        res.status(500).send("Error creating user");
    }
}

async function deleteUser(req, res) {
    try {
        const { id } = req.params;

        const deletedUser = await user.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}

async function editUser(req, res) {
    try {
        const { id } = req.params;
        const { name, email, age } = req.body;

        const updatedUser = await user.findByIdAndUpdate(
            id,
            { name, email, age },
            { returnDocument: 'after', runValidators: true }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User updated successfully",
            data: updatedUser
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}

module.exports = {getUsers, createUser, deleteUser, editUser};