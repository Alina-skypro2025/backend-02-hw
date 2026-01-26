import mongoose from "mongoose";
import User from "../models/users.js";

export async function getUsers(req, res, next) {
  try {
    const users = await User.find().lean();
    return res.status(200).json(users);
  } catch (e) {
    next(e);
  }
}

export async function getUserById(req, res, next) {
  try {
    const { user_id } = req.params;

    if (!mongoose.isValidObjectId(user_id)) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = await User.findById(user_id).lean();

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(user);
  } catch (e) {
    next(e);
  }
}

export async function patchUserById(req, res, next) {
  try {
    const { user_id } = req.params;

    if (!mongoose.isValidObjectId(user_id)) {
      return res.status(404).json({ message: "User not found" });
    }

    const updated = await User.findByIdAndUpdate(user_id, req.body, {
      new: true,
      runValidators: true,
    }).lean();

    if (!updated) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(updated);
  } catch (e) {
    next(e);
  }
}

export async function deleteUserById(req, res, next) {
  try {
    const { user_id } = req.params;

    if (!mongoose.isValidObjectId(user_id)) {
      return res.status(404).json({ message: "User not found" });
    }

    const deleted = await User.findByIdAndDelete(user_id).lean();

    if (!deleted) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(deleted);
  } catch (e) {
    next(e);
  }
}
