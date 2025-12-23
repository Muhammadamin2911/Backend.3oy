const { HumanCategory } = require("../models");
const { validateHumanCategory } = require("../validation/humanCategory.validation");

exports.createHumanCategory = async (req, res) => {
  const { error } = validateHumanCategory(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const category = await HumanCategory.create(req.body);
    res.status(201).json(category);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.getHumanCategories = async (req, res) => {
  try {
    const categories = await HumanCategory.findAll();
    res.status(200).send(categories);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.getHumanCategoryById = async (req, res) => {
  try {
    const category = await HumanCategory.findByPk(req.params.id);
    if (!category) return res.status(404).send("Human Category not found");

    res.status(200).send(category);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.updateHumanCategory = async (req, res) => {
  const { error } = validateHumanCategory(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const category = await HumanCategory.findByPk(req.params.id);
    if (!category) return res.status(404).send("Human Category not found");

    await category.update(req.body);
    res.status(200).send(category);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.deleteHumanCategory = async (req, res) => {
  try {
    const category = await HumanCategory.findByPk(req.params.id);
    if (!category) return res.status(404).send("Human Category not found");

    await category.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).send(err.message);
  }
};
