module.exports = (sequelize, DataTypes) => {
  const EventType = sequelize.define("EventType", {
    id: {
      type: DataTypes.SMALLINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    parent_event_type_id: {
      type: DataTypes.SMALLINT,
      allowNull: true,
    },
  });

  EventType.associate = (models) => {
    EventType.hasMany(models.EventType, {
      foreignKey: "parent_event_type_id",
      as: "children",
    });

      EventType.hasMany(models.Event, {
      foreignKey: "parent_event_type_id",
      as: "Event",
    });

    EventType.belongsTo(models.EventType, {
      foreignKey: "parent_event_type_id",
      as: "parent",
    });
  };

  return EventType;
};
