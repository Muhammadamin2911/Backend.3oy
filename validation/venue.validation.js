const Joi = require("joi");

exports.validateVenue = (data) => {
  const schema = Joi.object({
    name: Joi.string().required(),
    address: Joi.string().required(),
    location: Joi.string().optional(),
    site: Joi.string().optional(),
    phone: Joi.string().optional(),
    schema: Joi.string().optional(),
    regionid: Joi.number().integer().required(),
    districtid: Joi.number().integer().required(),
  });

  return schema.validate(data);
};
