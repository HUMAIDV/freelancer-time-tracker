const users = require('../models/users');

const getAllUsers = async (req,res,next) =>{
  try {
    const allUsers = await users.find()
    res.status(200).json(allUsers)
  } catch (error) {
    next(error);
  }
}


const getUserById = async (req,res,next) =>{
  try {
    const { id } = req.params
    const user = await users.findOne({kindeId:id})
    if(!user){
      return res.status(404).json({message: "user not found"});
    }
    res.status(200).json(user)
  } catch (error) {
      next(error);
  }
}

const syncUser = async (req, res,next) => {
  try {
    const { id, email, given_name, family_name, picture } = req.body;

    const user = await users.findOneAndUpdate(
      { kindeId: id },
      {
        kindeId: id,
        email,
        firstName: given_name,
        lastName: family_name,
        picture
      },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    console.log("User synced successfully")
    res.status(200).json({
      message: 'User synced successfully',
      user
    });

  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res,next) => {
  try {
    const { id, email, given_name, family_name, picture } = req.body;

    const user = await users.create({
        kindeId: id,
        email,
        firstName: given_name,
        lastName: family_name,
        picture
      });

    res.status(200).json({
      message: 'User created successfully',
      user
    });

  } catch (error) {
    next(error);
  }
};

module.exports = { getAllUsers, getUserById, syncUser, createUser };