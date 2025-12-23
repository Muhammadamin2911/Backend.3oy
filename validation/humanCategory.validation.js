const Joi = require("joi");

exports.validateHumanCategory = (data) => {
  const schema = Joi.object({
    name: Joi.string().required(),
    start_age: Joi.number().integer().min(0).required(),
    finish_age: Joi.number().integer().min(0).required(),
    gender: Joi.string().valid("male", "female", "other").required(),
  });

  return schema.validate(data);
};
