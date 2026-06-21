import { useContext } from "react";
import { CommonContext } from "./commonContext";

export const useCommon = () => {
  const context = useContext(CommonContext);

  if (!context) {
    throw new Error("useCommon must be used within CommonProvider");
  }

  return context;
};
