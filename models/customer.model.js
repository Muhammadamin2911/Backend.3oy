const bcrypt = require("bcrypt");

module.exports = (sequelize, DataTypes) => {
  const Customer = sequelize.define(
    "Customer",
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      first_name: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "first_name",
      },
      last_name: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "last_name",
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        field: "phone",
      },
      hashed_password: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "hashed_password",
      },
      email: {
        type: DataTypes.STRING,
        unique: true,
        field: "email",
      },
      birth_date: {
        type: DataTypes.DATEONLY,
        field: "birth_date",
      },
      gender: {
        type: DataTypes.SMALLINT,
        field: "gender",
      },
      lang_id: {
        type: DataTypes.SMALLINT,
        field: "lang_id",
      },
      hashed_refresh_token: {
        type: DataTypes.STRING,
        field: "hashed_refresh_token",
      },
    },
    {
      tableName: "customer",  
      timestamps: false,      
    }
  );

  Customer.beforeSave(async (customer) => {
    if (customer.changed("hashed_password")) {
      customer.hashed_password = await bcrypt.hash(
        customer.hashed_password,
        10
      );
    }
  });

    Customer.associate = (models) => {
    Customer.hasMany(models.Cart, {
      foreignKey: "customer_id",
      as: "cart",
    });

      Customer.hasMany(models.CustomerCard, {
      foreignKey: "customer_id",
      as: "CustomerCard",
    });

     Customer.hasMany(models.CustomerAddress, {
      foreignKey: "customer_id",
      as: "CustomerAddress",
    });
  };

  return Customer;
};
