const Joi = require("joi");

const validateCustomer = (customer) => {
  const schema = Joi.object({
    first_name: Joi.string().min(2).required(),
    last_name: Joi.string().min(2).required(),
    phone: Joi.string().required(),
    hashed_password: Joi.string().min(6).required(),
    email: Joi.string().email().optional(),
    birth_date: Joi.date().optional(),
    gender: Joi.number().optional(),
    lang_id: Joi.number().optional(),
    hashed_refresh_token: Joi.string().optional(),
  });

  return schema.validate(customer);
};

module.exports = { validateCustomer };
