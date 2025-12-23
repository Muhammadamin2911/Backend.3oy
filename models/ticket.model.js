module.exports = (sequelize, DataTypes) => {
  const Ticket = sequelize.define("Ticket", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    event_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    seat_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    service_fee: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    status_id: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    ticket_type: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
  });

  Ticket.associate = (models) => {
    Ticket.hasMany(models.Ticket, {
      foreignKey: "ticket_id",
      as: "Ticket",
    });

    Ticket.belongsTo(models.Event, {
      foreignKey: "event_id",
      as: "Event",
    });

    Ticket.belongsTo(models.TicketStatus, {
      foreignKey: "status_id",
      as: "TicketStatus",
    });

    Ticket.belongsTo(models.Seat, {
      foreignKey: "seat_id",
      as: "Seat",
    });
  };

  return Ticket;
};
