module.exports = (sequelize, DataTypes) => {
  const CustomerAddress = sequelize.define(
    "CustomerAddress",
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      customer_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      region_id: {
        type: DataTypes.SMALLINT,
        allowNull: false,
      },
      district_id: {
        type: DataTypes.SMALLINT,
        allowNull: false,
      },
      street: {
        type: DataTypes.STRING,
      },
      house: {
        type: DataTypes.STRING,
      },
      flat: {
        type: DataTypes.SMALLINT,
      },
      location: {
        type: DataTypes.STRING,
      },
      post_index: {
        type: DataTypes.STRING,
      },
      info: {
        type: DataTypes.TEXT,
      },
    },
    {
      tableName: "customer_address",
      timestamps: false,
    }
  );
  CustomerAddress.associate = (models) => {
    CustomerAddress.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "Customer",
    });

  };

  return CustomerAddress;
};
