const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const PaymentMethod = require('./payment_method.model')(sequelize, Sequelize);
const Booking = require("./booking.model")(sequelize, Sequelize);
const Cart = require("./cart.model")(sequelize, Sequelize);
const Customer = require("./customer.model")(sequelize, Sequelize);
const DeliveryMethod = require("./delivery_method.model")(sequelize, Sequelize);
const CustomerCard = require("./customer_card.model")(sequelize, Sequelize);
const CustomerAddress = require("./customer_address.model")(sequelize, Sequelize);
const CartItem = require("./cart_item.model")(sequelize, Sequelize);
const TicketStatus = require("./ticket_status.model")(sequelize, Sequelize);
const Event = require("./event.model")(sequelize, Sequelize);
const Seat = require("./seat.model")(sequelize, Sequelize);
const Ticket = require("./ticket.model")(sequelize, Sequelize);
const SeatType = require("./seat_type.model")(sequelize, Sequelize);
const Venue = require("./venue.model")(sequelize, Sequelize);
const HumanCategory = require("./humanCategory.model")(sequelize, Sequelize);
const EventType = require("./eventType.model")(sequelize, Sequelize);
const District = require("./district.model")(sequelize, Sequelize);
const Lang = require("./lang.model")(sequelize, Sequelize);
const VenuePhoto = require("./venuePhoto.model")(sequelize, Sequelize);
const VenueType = require("./venueType.model")(sequelize, Sequelize);
const Region = require("./region.model")(sequelize, Sequelize);
const Type = require("./type.model")(sequelize, Sequelize);

const db = {
  PaymentMethod,
  Booking,
  Cart,
  Customer,
  DeliveryMethod,
  CustomerCard,
  CustomerAddress,
  CartItem,
  TicketStatus,
  Event,
  Seat,
  Ticket,
  SeatType,
  Venue,
  HumanCategory,
  EventType,
  District,
  Lang,
  VenuePhoto,
  VenueType,
  Region,
  Type,
  sequelize,
};

Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

module.exports = db;
