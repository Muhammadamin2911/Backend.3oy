const Joi = require("joi");

exports.validateCustomerCard = (data) => {
  const schema = Joi.object({
    customer_id: Joi.number().required(),
    name: Joi.string().min(2).required(),
    phone: Joi.string().required(),
    number: Joi.string().min(12).required(),
    year: Joi.string().length(4).required(),
    month: Joi.string().length(2).required(),
    is_active: Joi.boolean(),
    is_main: Joi.boolean(),
  });

  return schema.validate(data);
};
