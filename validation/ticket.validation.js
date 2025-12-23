const Joi = require("joi");

exports.validateTicket = (data) => {
  const schema = Joi.object({
    event_id: Joi.number().integer().required(),
    seat_id: Joi.number().integer().required(),
    price: Joi.number().required(),
    service_fee: Joi.number().required(),
    status_id: Joi.number().integer().required(),
    ticket_type: Joi.number().integer().required(),
  });

  return schema.validate(data);
};
