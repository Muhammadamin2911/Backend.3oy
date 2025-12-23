const Joi = require("joi");

exports.validateSeat = (data) => {
  const schema = Joi.object({
    sector: Joi.number().integer().required(),
    row_number: Joi.number().integer().required(),
    number: Joi.number().integer().required(),
    venue_id: Joi.number().integer().required(),
    seat_type_id: Joi.number().integer().required(),
    location_in_schema: Joi.string().optional()
  });

  return schema.validate(data);
};
