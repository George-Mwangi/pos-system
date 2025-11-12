import React from "react";
import { POSProvider } from "../context/POSContext";
import POSDashboard from "../components/POS/POSDashboard";

export default function Dashboard() {
  return (
    <POSProvider>
      <POSDashboard />
    </POSProvider>
  );
}
