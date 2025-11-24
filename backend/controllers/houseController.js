// controllers/houseController.js
import House from "../models/House.js";

// @desc Get house by house number
export const getHouse = async (req, res) => {
  try {
    const number = Number(req.query.number);

    const house = await House.findOne({ houseNumber: number });

    if (!house) {
      return res.status(404).json({ message: "No house found" });
    }

    res.json(house);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get all houses (Admin dashboard)
export const getAllHouses = async (req, res) => {
  try {
    const houses = await House.find().sort({ houseNumber: 1 });
    res.json(houses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Add a new house
export const addHouse = async (req, res) => {
  try {
    const newHouse = await House.create(req.body);
    res.json({ message: "House added successfully", newHouse });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update house details
export const updateHouse = async (req, res) => {
  try {
    const updatedHouse = await House.findOneAndUpdate(
      { houseNumber: req.params.number },
      req.body,
      { new: true }
    );

    res.json({ message: "House updated", updatedHouse });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete a house
export const deleteHouse = async (req, res) => {
  try {
    await House.findOneAndDelete({ houseNumber: req.params.number });
    res.json({ message: "House deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
