module.exports = (sequelize, DataTypes) => {
  const Venue = sequelize.define("Venue", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
    },
    site: {
      type: DataTypes.STRING,
    },
    phone: {
      type: DataTypes.STRING,
    },
    schema: {
      type: DataTypes.STRING,
    },
    regionid: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    districtid: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
  });

  Venue.associate = (models) => {
    Venue.hasMany(models.Event, {
      foreignKey: "venue_id",
      as: "Event",
    });

    Venue.hasMany(models.Seat, {
      foreignKey: "venue_id",
      as: "Seat",
    });

    Venue.hasMany(models.VenuePhoto, {
      foreignKey: "venueId",
      as: "VenuePhoto",
    });
    Venue.hasMany(models.VenueType, {
      foreignKey: "venueId",
      as: "VenueTypes",
    });

    Venue.belongsTo(models.District, {
      foreignKey: "districtId",
      as: "District",
    });

    Venue.belongsTo(models.Region, {
      foreignKey: "regionId",
      as: "Region",
    });

  };

  return Venue;
};
