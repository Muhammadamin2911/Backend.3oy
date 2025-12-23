const { EventType } = require("../models");
const { validateEventType } = require("../validation/eventType.validation");

exports.createEventType = async (req, res) => {
  const { error } = validateEventType(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const eventType = await EventType.create(req.body);
    res.status(201).json(eventType);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.getEventTypes = async (req, res) => {
  try {
    const eventTypes = await EventType.findAll();
    res.status(200).send(eventTypes);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.getEventTypeById = async (req, res) => {
  try {
    const eventType = await EventType.findByPk(req.params.id, {
      include: [{ model: EventType, as: "subEventTypes" }],
    });
    if (!eventType) return res.status(404).send("EventType not found");

    res.status(200).send(eventType);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.updateEventType = async (req, res) => {
  const { error } = validateEventType(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const eventType = await EventType.findByPk(req.params.id);
    if (!eventType) return res.status(404).send("EventType not found");

    await eventType.update(req.body);
    res.status(200).send(eventType);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.deleteEventType = async (req, res) => {
  try {
    const eventType = await EventType.findByPk(req.params.id);
    if (!eventType) return res.status(404).send("EventType not found");

    await eventType.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).send(err.message);
  }
};
