const express = require('express');
const dotenv = require('dotenv');
const { sequelize } = require('./models');

const setupSwagger = require('./swagger/swagger');
const cors = require("cors")
dotenv.config();

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "*",
  })
);

app.get("/", (req,res)=>{
  res.send("Server ishlayapti")
})

setupSwagger(app);

const PaymentMethodRoute =require("./routes/payment_method.route")
const BookingRoute =require("./routes/booking.routes")
const CartRoute =require("./routes/cart.route")
const CustomerRoute =require("./routes/customer.route")
const DeliveryMethodRoute =require("./routes/delivery_method.routes")
const CustomerCardRoute =require("./routes/customer_card.routes")
const CustomerAddressRoute =require("./routes/customer_address.routes")
const CartItemRoute =require("./routes/cart_item.routes")
const TicketStatusRoute =require("./routes/ticket_status.routes")
const EventRoute =require("./routes/event.routes")
const SeatRoute =require("./routes/seat.routes")
const TicketRoute =require("./routes/ticket.routes")
const SeatTypeRoute =require("./routes/seat_type.routes")
const VenueRoute =require("./routes/venue.routes")
const HumanCategoryRoute =require("./routes/humanCategory.routes")
const EventTypeRoute =require("./routes/eventType.routes")
const DistrictRoute =require("./routes/district.routes")
const LangRoute =require("./routes/lang.routes")
const VenuePhotoRoute =require("./routes/venuePhoto.routes")
const VenueTypeRoute =require("./routes/venueType.routes")
const RegionRoute =require("./routes/region.routes")
const TypeRoute =require("./routes/type.routes")

app.use("/api", PaymentMethodRoute);
app.use("/api", BookingRoute);
app.use("/api", CartRoute);
app.use("/api", CustomerRoute);
app.use("/api", DeliveryMethodRoute);
app.use("/api", CustomerCardRoute);
app.use("/api", CustomerAddressRoute);
app.use("/api", CartItemRoute);
app.use("/api", TicketStatusRoute);
app.use("/api", EventRoute);
app.use("/api", SeatRoute);
app.use("/api", TicketRoute);
app.use("/api", SeatTypeRoute);
app.use("/api", VenueRoute);
app.use("/api", HumanCategoryRoute);
app.use("/api", EventTypeRoute);
app.use("/api", DistrictRoute);
app.use("/api", LangRoute);
app.use("/api", VenuePhotoRoute);
app.use("/api", VenueTypeRoute);
app.use("/api", RegionRoute);
app.use("/api", TypeRoute);

setupSwagger(app);

const PORT = process.env.PORT || 5555

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
  });
});
