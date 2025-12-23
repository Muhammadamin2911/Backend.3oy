const Joi = require("joi");

exports.validateVenuePhoto = (data) => {
  const schema = Joi.object({
    venueId: Joi.number().integer().required(),
    url: Joi.string().required(),
  });

  return schema.validate(data);
};
