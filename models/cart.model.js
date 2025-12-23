module.exports = (sequelize, DataTypes) => {
  const Cart = sequelize.define("Cart", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    customer_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    finishedAt: {
      type: DataTypes.DATE,
    },
    status_id: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
  });

  Cart.associate = (models) => {
    Cart.hasMany(models.Booking, {
      foreignKey: "cart_id",
      as: "bookings",
    });

    Cart.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "Customer",
    });
  };



  return Cart;
};
