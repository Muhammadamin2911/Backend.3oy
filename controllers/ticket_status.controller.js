const { TicketStatus } = require("../models");
const {
  validateTicketStatus,
} = require("../validation/ticket_status.validation");

exports.createTicketStatus = async (req, res) => {
  const { error } = validateTicketStatus(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const status = await TicketStatus.create(req.body);
    res.status(201).json(status);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getTicketStatuses = async (req, res) => {
  try {
    const statuses = await TicketStatus.findAll();
    res.status(200).send(statuses);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getTicketStatusById = async (req, res) => {
  try {
    const status = await TicketStatus.findByPk(req.params.id);
    if (!status) return res.status(404).send("Ticket status not found");

    res.status(200).send(status);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateTicketStatus = async (req, res) => {
  const { error } = validateTicketStatus(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const status = await TicketStatus.findByPk(req.params.id);
    if (!status) return res.status(404).send("Ticket status not found");

    await status.update(req.body);
    res.status(200).send(status);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteTicketStatus = async (req, res) => {
  try {
    const status = await TicketStatus.findByPk(req.params.id);
    if (!status) return res.status(404).send("Ticket status not found");

    const data = status.toJSON();
    await status.destroy();

    res.status(204).send(data);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
