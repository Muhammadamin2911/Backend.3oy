module.exports = (sequelize, DataTypes) => {
  const Event = sequelize.define("Event", {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    photo: {
      type: DataTypes.STRING,
    },
    start_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    start_time: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    finish_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    finish_time: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    info: {
      type: DataTypes.TEXT,
    },
    parent_event_type_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    human_category_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    venue_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    lang_id: {
      type: DataTypes.SMALLINT,
    },
    release_date: {
      type: DataTypes.DATEONLY,
    },
  });

   Event.associate = (models) => {
    Event.hasMany(models.Ticket, {
      foreignKey: "event_id",
      as: "Ticket",
    });

     Event.belongsTo(models.EventType, {
      foreignKey: "parent_event_type_id",
      as: "EventType",
    });

      Event.belongsTo(models.HumanCategory, {
      foreignKey: "human_category_id",
      as: "HumanCategory",
    });

      Event.belongsTo(models.Venue, {
      foreignKey: "venue_id",
      as: "Venue",
    });

      Event.belongsTo(models.Lang, {
      foreignKey: "lang_id",
      as: "Lang",
    });
  };

  return Event;
};