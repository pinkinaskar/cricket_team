const { getAllUsers } = require('../services/user');

exports.getAllUsers = async (req, res) => {
    try {
        const users = await getAllUsers();
        res.status(200).json({ success: true, data: users });
    }
    catch (err) {
        console.log(err);
    }

};