import type { Metadata } from "next"

import PSOrdersAdmin from "@/components/plate-sale/ps-orders-admin"

export const metadata: Metadata = {
  title: "Order Book",
  // Customer names and phone numbers live behind this. It is password
  // guarded, but it should not be in an index either.
  robots: { index: false, follow: false },
}

/** Every order placed through the plate sale page. dubcee.com/sbb/orders */
export default function OrdersPage() {
  return (
    <div
      data-concept="platesale"
      className="min-h-dvh bg-background font-grotesk text-[16px] leading-[1.7] text-foreground"
    >
      <PSOrdersAdmin />
    </div>
  )
}
