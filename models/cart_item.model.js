module.exports = (sequelize, DataTypes) => {
  const CartItem = sequelize.define(
    "CartItem",
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      ticket_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      cart_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
    },
  );


   CartItem.associate = (models) => {
   
    CartItem.belongsTo(models.Cart, {
      foreignKey: "cart_id",
      as: "Cart",
    });

      CartItem.belongsTo(models.Ticket, {
      foreignKey: "ticket_id",
      as: "Ticket",
    }); 
  };
  return CartItem;
};
