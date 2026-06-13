import type { Metadata } from "next";
import OrderPageContent from "@/components/order/OrderPageContent";

export const metadata: Metadata = {
  title: "Order",
  description:
    "Book a consultation, submit your project via email, or chat with our AI agent for an instant estimate.",
};

export default function OrderPage() {
  return <OrderPageContent />;
}
