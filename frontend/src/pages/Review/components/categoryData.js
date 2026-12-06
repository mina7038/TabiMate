import savedaily from "../assets/categories/savedaily.svg";
import savefood from "../assets/categories/savefood.svg";
import savehotel from "../assets/categories/savehotel.svg";
import saveshopping from "../assets/categories/saveshopping.svg";
import savetrain from "../assets/categories/savetrain.svg";

export const categories = [
  {
    value: "ALL",
    label: "전체",
    icon: null,
  },
  {
    value: "TRAIN",
    label: "교통",
    icon: savetrain,
  },
  {
    value: "RESTAURANT",
    label: "식당",
    icon: savefood,
  },
  {
    value: "SHOPPING",
    label: "쇼핑",
    icon: saveshopping,
  },
  {
    value: "HOTEL",
    label: "숙소",
    icon: savehotel,
  },
  {
    value: "DAILY",
    label: "일상",
    icon: savedaily,
  },
];

export const categoryMap = {
  TRAIN: {
    label: "교통",
    icon: savetrain,
  },

  RESTAURANT: {
    label: "식당",
    icon: savefood,
  },

  SHOPPING: {
    label: "쇼핑",
    icon: saveshopping,
  },

  HOTEL: {
    label: "숙소",
    icon: savehotel,
  },

  DAILY: {
    label: "일상",
    icon: savedaily,
  },
};
