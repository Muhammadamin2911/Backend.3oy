const Joi = require("joi");

exports.validateDistrict = (data) => {
  const schema = Joi.object({
    name: Joi.string().required(),
    regionId: Joi.number().integer().required(),
  });

  return schema.validate(data);
};
