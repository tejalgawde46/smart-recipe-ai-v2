//controllers/userController.js

const User = require("../models/User");

exports.addFavorite = async (req, res) => {

  try {

    const user = await User.findById(req.user._id);

    const recipeId = req.body.recipeId;

    if (!user.favorites.includes(recipeId)) {
      user.favorites.push(recipeId);
    }

    await user.save();

    res.json({ message: "Recipe added to favorites" });

  } catch (error) {

    res.status(500).json({ message: "Server error" });

  }

};