export interface IBrand_Category {
  _id: string
  name: string
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}
export interface IProduct {
  sold: number
  images: string[]
  subcategory: IBrand_Category[]
  ratingsQuantity: number
  _id: string
  title: string
  slug: string
  description: string
  quantity: number
  price: number
  priceAfterDiscount?: number
  imageCover: string
  category: IBrand_Category
  brand: IBrand_Category
  ratingsAverage: number
  createdAt: string
  updatedAt: string
  id: string
  reviews?: IReview[]
}
export interface ICart {
  _id: string,
  cartOwner: string,
  products: {
    count: number
     _id: string
    product: IProduct
    price: number
  }[]
  totalCartPrice: number
}

export interface IReviewUser {
  _id: string;
  name: string;
}

export interface IReview {
  _id: string;
  review?: string;
  rating: number;
  product: string;
  user: IReviewUser;
  createdAt: string;
  updatedAt: string;
  __v: number;
}
export interface IProductFilter {
  brand?: string;
  subcategory?: string;
  limit?: number;
  sort?: string;
  page?: number;
  keyword?: string;
  category?: string;
}