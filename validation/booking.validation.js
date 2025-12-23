const Joi = require("joi");

const validateBooking = (booking) => {
  const schema = Joi.object({
    cart_id: Joi.number().required(),
    finished: Joi.date().optional(),
    payment_method_id: Joi.number().required(),
    delivery_method_id: Joi.number().required(),
    discount_coupon_id: Joi.number().optional(),
    status_id: Joi.number().required(),
  });

  return schema.validate(booking);
};

module.exports = { validateBooking };
