import { NavigatorScreenParams } from '@react-navigation/native';

export type ScannerStackParamList = {
  BarCode: undefined;
  ProductDetail: { productUrl: string };
};

export type RootTabParamList = {
  ScannerStack: NavigatorScreenParams<ScannerStackParamList>;
  Favorites: undefined;
};

export type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  url: string;
};
