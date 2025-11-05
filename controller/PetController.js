// controller/PetController.js
import Pet from "../models/Pet.js";

// Create pet
export const createPet = async (req, res) => {
  try {
    const { name, type, age, image } = req.body;
    if (!name || !type) return res.status(400).json({ detail: "Missing required fields" });

    const pet = await Pet.create({
      user_id: req.user._id,
      name,
      type,
      age: age ?? null,
      image: image ?? null,
    });

    res.status(201).json({ message: "Pet created", pet });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// Get all pets for user
export const getPets = async (req, res) => {
  try {
    const pets = await Pet.find({ user_id: req.user._id }).sort({ createdAt: -1 });
    res.json(pets);
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// Get single pet
export const getPet = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) return res.status(404).json({ detail: "Pet not found" });
    if (pet.user_id.toString() !== req.user._id.toString())
      return res.status(403).json({ detail: "Not authorized" });

    res.json(pet);
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// Update pet
export const updatePet = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) return res.status(404).json({ detail: "Pet not found" });
    if (pet.user_id.toString() !== req.user._id.toString())
      return res.status(403).json({ detail: "Not authorized" });

    const { name, type, age, image } = req.body;
    pet.name = name ?? pet.name;
    pet.type = type ?? pet.type;
    pet.age = age ?? pet.age;
    pet.image = image ?? pet.image;

    await pet.save();
    res.json({ message: "Pet updated", pet });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// Delete pet
export const deletePet = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) return res.status(404).json({ detail: "Pet not found" });
    if (pet.user_id.toString() !== req.user._id.toString())
      return res.status(403).json({ detail: "Not authorized" });

    await pet.deleteOne();
    res.json({ message: "Pet deleted" });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};
