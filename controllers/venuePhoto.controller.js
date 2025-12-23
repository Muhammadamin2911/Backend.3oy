const { VenuePhoto } = require("../models");
const { validateVenuePhoto } = require("../validation/venuePhoto.validation");

exports.createVenuePhoto = async (req, res) => {
  const { error } = validateVenuePhoto(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venuePhoto = await VenuePhoto.create(req.body);
    res.status(201).json(venuePhoto);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.getVenuePhotos = async (req, res) => {
  try {
    const photos = await VenuePhoto.findAll();
    res.status(200).send(photos);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.getVenuePhotoById = async (req, res) => {
  try {
    const photo = await VenuePhoto.findByPk(req.params.id);
    if (!photo) return res.status(404).send("VenuePhoto not found");

    res.status(200).send(photo);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.updateVenuePhoto = async (req, res) => {
  const { error } = validateVenuePhoto(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const photo = await VenuePhoto.findByPk(req.params.id);
    if (!photo) return res.status(404).send("VenuePhoto not found");

    await photo.update(req.body);
    res.status(200).send(photo);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.deleteVenuePhoto = async (req, res) => {
  try {
    const photo = await VenuePhoto.findByPk(req.params.id);
    if (!photo) return res.status(404).send("VenuePhoto not found");

    await photo.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).send(err.message);
  }
};
