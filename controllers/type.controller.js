const { Type } = require("../models");
const { validateType } = require("../validation/type.validation");

exports.createType = async (req, res) => {
  const { error } = validateType(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const type = await Type.create(req.body);
    res.status(201).json(type);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.getTypes = async (req, res) => {
  try {
    const types = await Type.findAll();
    res.status(200).send(types);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.getTypeById = async (req, res) => {
  try {
    const type = await Type.findByPk(req.params.id);
    if (!type) return res.status(404).send("Type not found");

    res.status(200).send(type);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.updateType = async (req, res) => {
  const { error } = validateType(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const type = await Type.findByPk(req.params.id);
    if (!type) return res.status(404).send("Type not found");

    await type.update(req.body);
    res.status(200).send(type);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.deleteType = async (req, res) => {
  try {
    const type = await Type.findByPk(req.params.id);
    if (!type) return res.status(404).send("Type not found");

    await type.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).send(err.message);
  }
};
