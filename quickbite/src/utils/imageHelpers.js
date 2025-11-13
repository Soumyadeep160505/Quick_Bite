import { FOOD_PLACEHOLDER, RESTAURANT_PLACEHOLDER } from "../constants/placeholders";

export function getFoodImage(url) {
  return url ? url : FOOD_PLACEHOLDER;
}

export function getRestaurantImage(url) {
  return url ? url : RESTAURANT_PLACEHOLDER;
}
