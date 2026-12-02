import { isFetchableDevEnvironment } from "vite";
import { tdeeRules } from "./rules";

export function getTDEE(bmr, activity_id) {

    if(bmr==undefined || activity_id== undefined) throw new Error('Hiányos paraméterlista!')
    if (isNaN(bmr) || isNaN(activity_id) || bmr==0 || activity_id==0) throw new Error('Hibás paraméter')

  const aktualis = tdeeRules.find((rule) => rule.id === activity_id);

  if (!aktualis) {
    throw new Error('Hibás értékek')
  }

  return aktualis.factor * bmr;
}