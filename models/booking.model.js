module.exports = (sequelize, DataTypes) => {
  const Booking = sequelize.define("Booking", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    cart_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    finished: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    payment_method_id: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    delivery_method_id: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    discount_coupon_id: {
      type: DataTypes.BIGINT,
      allowNull: true,
    },
    status_id: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
  });

 
  Booking.associate = (models) => {
    Booking.belongsTo(models.PaymentMethod, {
      foreignKey: "payment_method_id",
      as: "paymentMethod",
    });

    Booking.belongsTo(models.DeliveryMethod, {
      foreignKey: "delivery_method_id",
      as: "deliveryMethod",
    });

    Booking.belongsTo(models.Cart, {
      foreignKey: "cart_id",
      as: "Cart",
    });
  };
  return Booking;
};
