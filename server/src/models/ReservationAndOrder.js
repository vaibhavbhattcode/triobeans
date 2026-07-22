import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    guests: { type: Number, required: true, default: 2 },
    date: { type: String, required: true },
    time: { type: String, required: true },
    seatingArea: { type: String, enum: ['Main Lounge', 'Work Sanctuary', 'Garden Terrace', 'Private Booth'], default: 'Main Lounge' },
    message: { type: String },
    status: { type: String, enum: ['Pending', 'Approved', 'Cancelled', 'Completed'], default: 'Pending' }
  },
  { timestamps: true }
);

export const Reservation = mongoose.model('Reservation', reservationSchema);

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, unique: true },
    customerName: { type: String, required: true },
    phone: { type: String, required: true },
    tableNumber: { type: String },
    orderType: { type: String, enum: ['Dine-In', 'Takeaway', 'Workstation Delivery'], default: 'Dine-In' },
    items: [
      {
        menuItemId: { type: String },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true, default: 1 },
        notes: { type: String }
      }
    ],
    totalAmount: { type: Number, required: true },
    status: { type: String, enum: ['Pending', 'Preparing', 'Completed', 'Cancelled'], default: 'Pending' },
    paymentStatus: { type: String, enum: ['Unpaid', 'Paid'], default: 'Unpaid' }
  },
  { timestamps: true }
);

export const Order = mongoose.model('Order', orderSchema);
