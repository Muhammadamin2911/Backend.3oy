const Joi = require("joi");

exports.validateRegion = (data) => {
  const schema = Joi.object({
    name: Joi.string().required(),
  });

  return schema.validate(data);
};
