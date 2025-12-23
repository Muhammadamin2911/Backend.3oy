module.exports = (sequelize, DataTypes) => {
  const VenueType = sequelize.define("VenueType", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    venueId: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    typeId: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
  });

  VenueType.associate = (models) => {
    VenueType.belongsTo(models.Venue, {
      foreignKey: "venueId",
      as: "Venue",
    });

    VenueType.belongsTo(models.Type, {
      foreignKey: "TypeId",
      as: "Type",
    });

  };
  return VenueType;
};
