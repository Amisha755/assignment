const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema(
  {
    street: {
      type: String,
      required: [true, 'Street is required'],
      trim: true
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
      trim: true
    }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      trim: true
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required'],
      trim: true
    },
    mobileNo: {
      type: String,
      required: [true, 'Mobile number is required'],
      match: [/^\d{10}$/, 'Mobile number must be exactly 10 digits']
    },
    emailId: {
      type: String,
      required: [true, 'Email ID is required'],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email ID is invalid']
    },
    address: {
      type: addressSchema,
      required: [true, 'Address is required']
    },
    loginId: {
      type: String,
      required: [true, 'Login ID is required'],
      unique: true,
      match: [/^[A-Za-z0-9]{8}$/, 'Login ID must be 8 alphanumeric characters']
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      match: [
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*[^A-Za-z0-9]).{6}$/,
        'Password must be 6 characters with at least 1 uppercase, 1 lowercase, and 1 special character'
      ]
    }
  },
  {
    timestamps: { createdAt: 'creationTime', updatedAt: 'lastUpdatedOn' }
  }
);

module.exports = mongoose.model('User', userSchema);
