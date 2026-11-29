// No auth needed in local mode — hook kept as no-op for compatibility
import { useContext } from "react";
import { UserContext } from "../context/userContext";

export const useUserAuth = () => {
  const { user } = useContext(UserContext);
  return { user };
};
