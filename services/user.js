//  const User = require('../model/users');

exports.getAllUsers = async (req, res) => {
  try {
    //const users = await User.findAll();
    // console.log('users==>', users);
    const users = {email : 'pinki'};
    return users;
  } catch (error) {
    console.log(error);
    //res.status(500).json({ error: 'error' });
  }
};