module.exports = (sequelize, DataTypes) => {
  const SeatType = sequelize.define("SeatType", {
    id: {
      type: DataTypes.SMALLINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  SeatType.associate = (models) => {
    SeatType.hasMany(models.SeatType, {
      foreignKey: "seat_type_id",
      as: "SeatType",
    });
  };

  return SeatType;
};
