"use client";

import { useState } from "react";
import AIAgentChat from "@/components/order/AIAgentChat";
import AppointmentBooking from "@/components/order/AppointmentBooking";
import EmailOrderForm from "@/components/order/EmailOrderForm";
import OrderHero from "@/components/order/OrderHero";
import OrderTabs, {
  OrderTabPanel,
  type OrderTab,
} from "@/components/order/OrderTabs";

export default function OrderPageContent() {
  const [activeTab, setActiveTab] = useState<OrderTab>("appointment");

  return (
    <>
      <OrderHero />
      <section className="mx-auto max-w-3xl px-4 pb-24 sm:px-6 lg:px-8">
        <OrderTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="mt-8">
          <OrderTabPanel activeTab={activeTab} tabId="appointment">
            <AppointmentBooking />
          </OrderTabPanel>

          <OrderTabPanel activeTab={activeTab} tabId="email">
            <EmailOrderForm />
          </OrderTabPanel>

          <OrderTabPanel activeTab={activeTab} tabId="ai">
            <AIAgentChat />
          </OrderTabPanel>
        </div>
      </section>
    </>
  );
}
