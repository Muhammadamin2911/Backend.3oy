module.exports = (sequelize, DataTypes) => {
  const Seat = sequelize.define("Seat", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    sector: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    row_number: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    number: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    venue_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    seat_type_id: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    location_in_schema: {
      type: DataTypes.STRING,
    },

  });

  Seat.associate = (models) => {
    Seat.hasMany(models.Seat, {
      foreignKey: "seat_id",
      as: "Seat",
    });

    Seat.belongsTo(models.SeatType, {
      foreignKey: "seat_type_id",
      as: "SeatType",
    });

     Seat.belongsTo(models.Venue, {
      foreignKey: "venue_id",
      as: "Venue",
    });
  };

  return Seat;
};
