const Joi = require("joi");

exports.validateVenueType = (data) => {
  const schema = Joi.object({
    venueId: Joi.number().integer().required(),
    typeId: Joi.number().integer().required(),
  });

  return schema.validate(data);
};
