const { VenueType } = require("../models");
const { validateVenueType } = require("../validation/venueType.validation");

exports.createVenueType = async (req, res) => {
  const { error } = validateVenueType(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venueType = await VenueType.create(req.body);
    res.status(201).json(venueType);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.getVenueTypes = async (req, res) => {
  try {
    const venueTypes = await VenueType.findAll();
    res.status(200).send(venueTypes);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.getVenueTypeById = async (req, res) => {
  try {
    const venueType = await VenueType.findByPk(req.params.id);
    if (!venueType) return res.status(404).send("VenueType not found");

    res.status(200).send(venueType);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.updateVenueType = async (req, res) => {
  const { error } = validateVenueType(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venueType = await VenueType.findByPk(req.params.id);
    if (!venueType) return res.status(404).send("VenueType not found");

    await venueType.update(req.body);
    res.status(200).send(venueType);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.deleteVenueType = async (req, res) => {
  try {
    const venueType = await VenueType.findByPk(req.params.id);
    if (!venueType) return res.status(404).send("VenueType not found");

    await venueType.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).send(err.message);
  }
};
