import mongooose from 'mongoose';

const productSchema = new mongooose.Schema(
  {
    description: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    productImage: {
      type: String,
    },
    price: {
      type: Number,
      default: 0,
    },
    stock: {
      type: Number,
      default: 0,
    },
    category: {
      type: mongooose.Schema.Types.ObjectId,
      ref: 'Category',
      requred: true,
    },
    owner: {
      type: mongooose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

export const Product = mongooose.model('Product', productSchema);
