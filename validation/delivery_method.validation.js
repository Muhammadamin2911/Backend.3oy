const Joi = require("joi");

exports.validateDeliveryMethod = (data) => {
  const schema = Joi.object({
    name: Joi.string().min(2).required(),
  });

  return schema.validate(data);
};
