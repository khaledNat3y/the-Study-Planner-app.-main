export interface About {
  data: AboutData[];
}

export interface AboutData {
  links: {
    googleDrive: string;
    googlePlay: string;
  };

  logo: {
    url: string;
    public_id: string;
  };

  socialMedia: {
    facebook: string;
    instagram: string;
    whatsapp: string;
  };

  _id: string;
  storeName: string;
  about: string;
  heroText: string;

  brands: Brand[];

  phones: string[];
  address: string;
  email: string;
  workingHours: string;

  walletNumber: string[];

  createdAt: string;
  updatedAt: string;
  __v: number;

  allowedDistance: number;
  shippingAddress: string[];
  pricePerKm: number;
}

export interface Brand {
  id: number;
  name: string;
  desc: string;
  _id: string;
}